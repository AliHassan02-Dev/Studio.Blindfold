'use client';

import React, { useEffect, useRef, useState } from 'react';

const LOGO = '/assets/real/logo.svg';
const RATIO = 2471.979 / 519.795;
// The glow needs room around the letters, as a share of the logo's own width and height
const PAD_X = 0.08;
const PAD_Y = 0.8;
const GRID = 144; // the heat left by the pointer is kept in a small grid this many cells wide

const VERTEX = `
attribute vec2 p;
varying vec2 v;
void main() { v = vec2(p.x, -p.y) * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAGMENT = `
precision highp float;
varying vec2 v;
uniform sampler2D mask, soft, heat;
uniform float time, cool, aspect;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float flow(vec2 p) { return noise(p) * 0.6 + noise(p * 2.1 + 7.3) * 0.28 + noise(p * 4.3 + 2.1) * 0.12; }

// Cold to hot, in the brand's violet
vec3 ramp(float t) {
  t = clamp(t, 0.0, 1.0);
  vec3 c = mix(vec3(0.0), vec3(0.075, 0.0, 0.33), smoothstep(0.0, 0.2, t));
  c = mix(c, vec3(0.286, 0.004, 1.0), smoothstep(0.16, 0.44, t));
  c = mix(c, vec3(0.63, 0.47, 1.0), smoothstep(0.5, 0.72, t));
  return mix(c, vec3(1.0), smoothstep(0.7, 0.94, t));
}

void main() {
  vec2 p = vec2(v.x * aspect, v.y);
  vec2 bend = vec2(noise(p * 5.0 + time * 0.3), noise(p * 5.0 - time * 0.3 + 9.0)) - 0.5;
  float inside = texture2D(mask, v).r;
  vec4 s = texture2D(soft, v);
  float warm = texture2D(heat, v + bend * vec2(0.02, 0.05)).r;

  // Slow currents of heat run through the letters by themselves
  float run = flow(vec2(p.x * 1.7 - time * 0.2, p.y * 1.1 + time * 0.09));
  float core = 0.12 + smoothstep(0.37, 0.68, run) * 0.92;
  // The middle of each stroke is the coldest or the hottest part, the edge always glows
  float depth = smoothstep(0.5, 1.0, s.r * 0.55 + s.g * 0.55);
  float body = mix(0.46, core, depth) + warm * 0.85;
  float rim = smoothstep(0.86, 0.5, s.r);
  body = max(body, rim * 0.68);
  // It starts as the plain white logo and cools down from left to right
  float cooled = smoothstep(0.0, 0.3, cool * 1.6 - v.x - bend.x * 0.25);
  body = mix(1.0, body, cooled);

  float near = s.r * 0.62 + s.g * 0.2;
  float glow = near * (0.66 + run * 0.5 + warm * 0.5) + s.b * (0.14 + run * 0.2 + warm * 0.24);
  vec3 c = mix(ramp(glow) * cooled, ramp(body), inside);
  c += (hash(gl_FragCoord.xy + fract(time)) - 0.5) * 0.028 * step(0.004, glow); // grain, so the glow has no stripes
  c = clamp(c, 0.0, 1.0);
  gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)));
}`;

// Three quick passes of averaging neighbours are close enough to a real blur
const blur = (source, w, h, radius) => {
  let from = Float32Array.from(source);
  let to = new Float32Array(from.length);
  const pass = (length, lines, step, jump) => {
    const size = radius * 2 + 1;
    for (let line = 0; line < lines; line += 1) {
      const start = line * jump;
      let sum = 0;
      for (let i = -radius; i <= radius; i += 1) sum += i < 0 || i >= length ? 0 : from[start + i * step];
      for (let i = 0; i < length; i += 1) {
        to[start + i * step] = sum / size;
        const gone = i - radius;
        const next = i + radius + 1;
        sum += (next < length ? from[start + next * step] : 0) - (gone >= 0 ? from[start + gone * step] : 0);
      }
    }
    [from, to] = [to, from];
  };
  for (let i = 0; i < 3; i += 1) { pass(w, h, 1, w); pass(h, w, w, 1); }
  return from;
};

const draw = (image, w, h) => {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  const logoWidth = w / (1 + PAD_X * 2);
  const logoHeight = h / (1 + PAD_Y * 2);
  context.drawImage(image, logoWidth * PAD_X, logoHeight * PAD_Y, logoWidth, logoHeight);
  const { data } = context.getImageData(0, 0, w, h);
  const alpha = new Uint8Array(w * h);
  for (let i = 0; i < alpha.length; i += 1) alpha[i] = data[i * 4 + 3];
  return alpha;
};

const light = (root, canvas, image, still, onLit) => {
  const gl = canvas.getContext('webgl', { antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return () => {};
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const uniform = Object.fromEntries(['mask', 'soft', 'heat', 'time', 'cool', 'aspect'].map((name) => [name, gl.getUniformLocation(program, name)]));
  const textures = ['mask', 'soft', 'heat'].map((name, unit) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.uniform1i(uniform[name], unit);
    return texture;
  });
  const fill = (unit, w, h, format, data) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.texImage2D(gl.TEXTURE_2D, 0, format, w, h, 0, format, gl.UNSIGNED_BYTE, data);
  };

  const aspect = (RATIO * (1 + PAD_X * 2)) / (1 + PAD_Y * 2);
  const rows = Math.round(GRID / aspect);
  let heat = new Float32Array(GRID * rows);
  let spare = new Float32Array(GRID * rows);
  const bytes = new Uint8Array(GRID * rows);
  let quality = 1;
  let width = 0;

  const size = () => {
    width = root.clientWidth;
    if (!width) return;
    const wide = width * (1 + PAD_X * 2);
    const scale = Math.min(window.devicePixelRatio || 1, 2, 2400 / wide) * quality;
    canvas.width = Math.round(wide * scale);
    canvas.height = Math.round(canvas.width / aspect);
    gl.viewport(0, 0, canvas.width, canvas.height);
    fill(0, canvas.width, canvas.height, gl.LUMINANCE, draw(image, canvas.width, canvas.height));

    const w = 640;
    const h = Math.round(w / aspect);
    const small = draw(image, w, h);
    const layers = [3, 10, 34].map((radius) => blur(small, w, h, radius));
    const soft = new Uint8Array(w * h * 4);
    for (let i = 0; i < w * h; i += 1) {
      soft[i * 4] = layers[0][i];
      soft[i * 4 + 1] = layers[1][i];
      soft[i * 4 + 2] = Math.min(255, layers[2][i] * 1.6);
      soft[i * 4 + 3] = 255;
    }
    fill(1, w, h, gl.RGBA, soft);
  };

  const paint = (time, cool) => {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.min(255, heat[i] * 255);
    fill(2, GRID, rows, gl.LUMINANCE, bytes);
    gl.uniform1f(uniform.time, time);
    gl.uniform1f(uniform.cool, cool);
    gl.uniform1f(uniform.aspect, aspect);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // Warms every cell near the line between two points
  const warm = (from, to, amount, reach) => {
    const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / (reach * 0.6)));
    for (let n = 1; n <= steps; n += 1) {
      const cx = from.x + ((to.x - from.x) * n) / steps;
      const cy = from.y + ((to.y - from.y) * n) / steps;
      for (let y = Math.max(0, Math.floor(cy - reach * 2)); y <= Math.min(rows - 1, cy + reach * 2); y += 1) {
        for (let x = Math.max(0, Math.floor(cx - reach * 2)); x <= Math.min(GRID - 1, cx + reach * 2); x += 1) {
          const near = ((x - cx) ** 2 + (y - cy) ** 2) / (reach * reach);
          const i = y * GRID + x;
          heat[i] = Math.min(1.15, heat[i] + amount * Math.exp(-near * 1.4));
        }
      }
    }
  };

  // Heat spreads, runs down a little like wet paint, and fades
  const spread = () => {
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < GRID; x += 1) {
        const i = y * GRID + x;
        const here = heat[i];
        const above = y ? heat[i - GRID] : 0;
        const below = y < rows - 1 ? heat[i + GRID] : 0;
        const left = x ? heat[i - 1] : 0;
        const right = x < GRID - 1 ? heat[i + 1] : 0;
        spare[i] = (here + (above * 1.5 + below * 0.5 + left + right - here * 4) * 0.13) * 0.984;
      }
    }
    [heat, spare] = [spare, heat];
  };

  let frame = 0;
  let last = 0;
  let owed = 0;
  let time = 4;
  let cool = 0;
  let pointer = null;
  let before = null;
  let moved = 0;
  let slow = 0;

  const cell = (event) => {
    const box = root.getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width + PAD_X) / (1 + PAD_X * 2) * GRID,
      y: ((event.clientY - box.top) / box.height + PAD_Y) / (1 + PAD_Y * 2) * rows,
    };
  };

  const step = (now) => {
    const passed = Math.min(now - (last || now - 16), 100);
    last = now;
    owed = Math.min(owed + passed, 50);
    time += passed / 1000;
    cool = Math.min(1.6, cool + passed / 1500);
    while (owed >= 16) {
      owed -= 16.67;
      if (pointer) {
        warm(before ?? pointer, pointer, 0.16, GRID * 0.032);
        before = pointer;
        if (now - moved > 900) pointer = null;
      } else {
        before = null;
        // Nobody pointing: a spark wanders along the letters
        const x = GRID * (0.5 + Math.sin(time * 0.43) * 0.4);
        const y = rows * (0.5 + Math.sin(time * 1.13) * 0.12);
        warm({ x, y }, { x, y }, 0.035, GRID * 0.04);
      }
      spread();
    }
    paint(time, cool);

    // Slower computers get a coarser glow instead of a jerky one
    slow = passed > 30 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 24 && quality > 0.4) { quality *= 0.62; slow = 0; size(); }
    frame = requestAnimationFrame(step);
  };

  const undo = [];
  const resizer = new ResizeObserver(() => {
    if (Math.abs(root.clientWidth - width) < 2) return;
    size();
    if (still) paint(time, 1.6);
  });
  size();
  resizer.observe(root);
  undo.push(() => resizer.disconnect());

  if (still) {
    paint(time, 1.6);
  } else {
    const area = root.closest('.heroSection') ?? root;
    const move = (event) => { pointer = cell(event); moved = performance.now(); };
    const press = (event) => { move(event); warm(pointer, pointer, 1.1, GRID * 0.075); };
    const leave = () => { pointer = null; };
    area.addEventListener('pointermove', move, { passive: true });
    area.addEventListener('pointerdown', press, { passive: true });
    area.addEventListener('pointerleave', leave);
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    watcher.observe(root);
    undo.push(() => {
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerdown', press);
      area.removeEventListener('pointerleave', leave);
      watcher.disconnect();
      cancelAnimationFrame(frame);
    });
  }
  onLit(true);
  const lost = () => { cancelAnimationFrame(frame); onLit(false); };
  canvas.addEventListener('webglcontextlost', lost);

  return () => {
    undo.forEach((fn) => fn());
    canvas.removeEventListener('webglcontextlost', lost);
    textures.forEach((texture) => gl.deleteTexture(texture));
    gl.deleteProgram(program);
  };
};

// The wordmark as a sheet of hot metal: heat runs through the letters and flares up where the pointer passes.
// The plain white logo is there first, and stays if the browser can't draw the glow.
const HeatLogo = () => {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    let undo = () => {};
    let gone = false;
    const image = new Image();
    const start = () => {
      if (gone) return;
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      undo = light(rootRef.current, canvasRef.current, image, still, setLit);
    };
    // The rest of the page goes first
    const begin = () => {
      image.onload = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 900 }) : setTimeout(start, 200));
      image.src = LOGO;
    };
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });
    return () => { gone = true; window.removeEventListener('load', begin); undo(); };
  }, []);

  return (
    <div className={`heatLogo ${lit ? 'is-lit' : ''}`} ref={rootRef}>
      <img className="heroLogoBase" src={LOGO} alt="Studio Blindfold logo" width="2472" height="520" />
      <canvas ref={canvasRef} aria-hidden="true" style={{ left: `${-PAD_X * 100}%`, top: `${-PAD_Y * 100}%`, width: `${100 + PAD_X * 200}%`, height: `${100 + PAD_Y * 200}%` }} />
    </div>
  );
};

export default HeatLogo;
