'use client';

import React, { useEffect, useRef } from 'react';
import './DotGrid.css';

const TILE = 256;

const VERTEX = `
attribute vec2 p;
varying vec2 v;
void main() { v = vec2(p.x, -p.y) * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

// First a small picture of the light: red is how bright it is, green and blue are how far it bends the texture
const SHAPE = `
precision highp float;
varying vec2 v;
uniform vec2 size, near, late, last;
uniform float time, power, reach, scroll;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float flow(vec2 p) { return noise(p) * 0.6 + noise(p * 2.1 + 7.3) * 0.28 + noise(p * 4.3 + 2.1) * 0.12; }
float blob(vec2 d, float tight) { return exp(-dot(d, d) * tight); }

void main() {
  vec2 q = v * size / reach;
  vec2 s = q + vec2(0.0, scroll / reach * 0.35);
  // Currents that bend currents: this is what makes it curl like smoke
  vec2 w = vec2(flow(s * 1.4 + vec2(time * 0.13, 3.1)), flow(s * 1.4 + vec2(7.7, -time * 0.11))) - 0.5;
  vec2 k = vec2(flow(s * 1.9 + w * 3.4 + vec2(1.7, time * 0.09)), flow(s * 1.9 + w * 3.4 + vec2(-time * 0.08, 9.2))) - 0.5;
  vec2 at = q + k * 1.7 + w * 0.7;

  // Three lights follow the pointer, each later than the one before, and melt together
  vec2 d = at - near / reach;
  float light = blob(d, 1.5) + blob(at - late / reach, 2.0) * 0.7 + blob(at - last / reach, 2.4) * 0.55;
  light = 1.0 - exp(-light * 1.5);

  // Arms that wind around the pointer
  float turn = 2.8 * exp(-length(d) * 1.2) + time * 0.05;
  vec2 r = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * d;
  float arms = smoothstep(0.24, 0.72, flow(r * vec2(1.3, 3.1) + w * 2.0 + 4.0));
  light *= mix(0.1, 1.0, arms);
  light += blob(q - near / reach, 7.0) * 0.16;

  gl_FragColor = vec4(max(0.0, light - 0.02) * power, k + 0.5, 1.0);
}`;

// Then the texture: pin-sharp specks on the screen's own pixels, over fibres that the light has bent
const TEXTURE = `
precision highp float;
varying vec2 v;
uniform vec2 size;
uniform sampler2D shape, grain;
uniform float scale, pitch, reach;

void main() {
  vec4 s = texture2D(shape, vec2(v.x, 1.0 - v.y));
  float light = s.r;
  if (light < 0.004) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  vec2 bent = v * size + (s.gb - 0.5) * reach * 0.62;
  float fibre = texture2D(grain, bent / ${TILE}.0).a;
  float worn = smoothstep(0.22, 0.8, fibre);

  vec2 pixel = floor(gl_FragCoord.xy);
  vec2 cell = floor(pixel / pitch);
  vec2 inside = pixel - cell * pitch;
  float speck = step(max(inside.x, inside.y), max(0.0, floor(scale + 0.25) - 1.0));
  float random = texture2D(grain, (cell + 0.5) / ${TILE}.0).r;
  float dust = texture2D(grain, (pixel + 0.5) / ${TILE}.0).r;

  float lit = light * light;
  float bright = 0.26 * lit * (0.18 + worn * 0.62) * (0.55 + dust * 0.9);
  bright += mix(0.28, 0.72, lit) * speck * light * (0.2 + worn * 0.8) * (0.25 + random);
  vec3 violet = vec3(0.286, 0.004, 1.0);
  gl_FragColor = vec4(max(violet * bright + (dust - 0.5) / 255.0, 0.0), 1.0);
}`;

// One tile of random grain, and of the same grain smeared into fibres
const grain = () => {
  const speck = Float32Array.from({ length: TILE * TILE }, Math.random);
  const smear = (from, reach, step) => from.map((_, i) => {
    let sum = 0;
    for (let n = -reach; n <= reach; n += 1) {
      const x = ((i % TILE) + (step === 1 ? n : 0) + TILE) % TILE;
      const y = (Math.floor(i / TILE) + (step === 1 ? 0 : n) + TILE) % TILE;
      sum += from[y * TILE + x];
    }
    return sum / (reach * 2 + 1);
  });
  const fibre = smear(smear(speck, 11, 1), 1, TILE);
  const bytes = new Uint8Array(TILE * TILE * 2);
  speck.forEach((value, i) => {
    bytes[i * 2] = value * 255;
    bytes[i * 2 + 1] = Math.min(Math.max((fibre[i] - 0.5) * 4.4 + 0.5, 0), 1) * 255;
  });
  return bytes;
};

const build = (gl, fragment, names) => {
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.bindAttribLocation(program, 0, 'p');
  gl.linkProgram(program);
  return { program, uniform: Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)])) };
};

const start = (canvas, still) => {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return () => {};
  const shape = build(gl, SHAPE, ['size', 'near', 'late', 'last', 'time', 'power', 'reach', 'scroll']);
  const skin = build(gl, TEXTURE, ['size', 'shape', 'grain', 'scale', 'pitch', 'reach']);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const texture = (unit, wrap) => {
    const made = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, made);
    [[gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([name, value]) => gl.texParameteri(gl.TEXTURE_2D, name, value));
    return made;
  };
  const tile = texture(1, gl.REPEAT);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE_ALPHA, TILE, TILE, 0, gl.LUMINANCE_ALPHA, gl.UNSIGNED_BYTE, grain());
  const picture = texture(0, gl.CLAMP_TO_EDGE);
  const buffer = gl.createFramebuffer();
  gl.useProgram(skin.program);
  gl.uniform1i(skin.uniform.shape, 0);
  gl.uniform1i(skin.uniform.grain, 1);

  let width = 1;
  let height = 1;
  let scale = 1;
  let small = [1, 1];
  let reach = 1; // how far the light goes
  // As many pixels as the screen has, so the specks stay sharp. Very large screens get exactly half or a third.
  const size = (entry) => {
    const exact = entry?.devicePixelContentBoxSize?.[0];
    const ratio = window.devicePixelRatio || 1;
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    const across = exact?.inlineSize ?? Math.round(width * ratio);
    const down = exact?.blockSize ?? Math.round(height * ratio);
    const share = Math.ceil(Math.sqrt((across * down) / 5000000));
    canvas.width = Math.ceil(across / share);
    canvas.height = Math.ceil(down / share);
    scale = ratio / share;
    reach = Math.min(Math.max(Math.min(width, height) * 0.35, 165), 340);
    small = [Math.ceil(width / 4), Math.ceil(height / 4)];
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, small[0], small[1], 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, picture, 0);
  };

  let frame = 0;
  let last = 0;
  let time = Math.random() * 100; // a different shape on every visit
  let power = 0;
  let goal = 0;
  let slow = 0;
  let rest = 0; // frames left out between two drawings
  let count = 0;
  let target = null;
  const trail = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }];

  const paint = () => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
    gl.viewport(0, 0, small[0], small[1]);
    gl.useProgram(shape.program);
    gl.uniform2f(shape.uniform.size, width, height);
    ['near', 'late', 'last'].forEach((name, i) => gl.uniform2f(shape.uniform[name], trail[i].x, trail[i].y));
    gl.uniform1f(shape.uniform.time, time);
    gl.uniform1f(shape.uniform.power, power);
    gl.uniform1f(shape.uniform.reach, reach);
    gl.uniform1f(shape.uniform.scroll, window.scrollY);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(skin.program);
    gl.uniform2f(skin.uniform.size, width, height);
    gl.uniform1f(skin.uniform.scale, scale);
    gl.uniform1f(skin.uniform.reach, reach);
    gl.uniform1f(skin.uniform.pitch, Math.max(2, Math.round(scale * 3)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const step = (now) => {
    const passed = Math.min(now - (last || now - 16), 100);
    last = now;
    if (!still) time += passed / 1000;
    const ease = (speed) => 1 - Math.exp(-passed / speed);
    [90, 260, 620].forEach((speed, i) => {
      const by = still ? 1 : ease(speed);
      trail[i].x += (target.x - trail[i].x) * by;
      trail[i].y += (target.y - trail[i].y) * by;
    });
    power += (goal - power) * ease(goal ? 320 : 480);
    if (!goal && power < 0.01) power = 0;
    count += 1;
    if (!power || count % (rest + 1) === 0) paint();

    // Slower computers get fewer drawings, never a coarser one
    slow = passed > 30 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 24 && rest < 2) { rest += 1; slow = 0; }
    frame = power || goal ? requestAnimationFrame(step) : 0;
  };

  // Nothing is drawn, and the page is plain black, until somebody points at it
  const follow = (point) => {
    target = { x: point.clientX, y: point.clientY };
    goal = 1;
    if (power) return;
    trail.forEach((light) => Object.assign(light, target));
    if (!frame) { last = 0; slow = 0; frame = requestAnimationFrame(step); }
  };
  const mouse = (event) => { if (event.pointerType !== 'touch') follow(event); };
  const finger = (event) => follow(event.touches[0]);
  const off = () => { goal = 0; };
  const sizer = new ResizeObserver(([entry]) => { size(entry); if (frame) paint(); });
  try { sizer.observe(canvas, { box: 'device-pixel-content-box' }); } catch { sizer.observe(canvas); }

  const page = document.documentElement;
  const passive = { passive: true };
  const listeners = [[window, 'pointermove', mouse], [window, 'touchstart', finger], [window, 'touchmove', finger], [window, 'touchend', off], [window, 'touchcancel', off], [page, 'pointerleave', off]];
  listeners.forEach(([on, name, run]) => on.addEventListener(name, run, passive));
  return () => {
    cancelAnimationFrame(frame);
    listeners.forEach(([on, name, run]) => on.removeEventListener(name, run));
    sizer.disconnect();
    [picture, tile].forEach((made) => gl.deleteTexture(made));
    gl.deleteFramebuffer(buffer);
    [shape, skin].forEach(({ program }) => gl.deleteProgram(program));
  };
};

// A dark violet light behind every page that curls like smoke around the pointer, or a finger, with a texture of very fine specks.
// Everywhere else the page is black.
const DotGrid = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    let undo = () => {};
    let gone = false;
    const run = () => { if (!gone) undo = start(canvasRef.current, window.matchMedia('(prefers-reduced-motion: reduce)').matches); };
    // The page itself goes first
    const begin = () => (window.requestIdleCallback ? requestIdleCallback(run, { timeout: 1500 }) : setTimeout(run, 400));
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });
    return () => { gone = true; window.removeEventListener('load', begin); undo(); };
  }, []);

  return <canvas ref={canvasRef} className="dots" aria-hidden="true" />;
};

export default DotGrid;
