import './globals.css';
import './app.css';
import Script from 'next/script';
import ClientLayout from './ClientLayout';

export const metadata = {
  title: 'Brand Identity Design Agency for Startups | Studio Blindfold',
  description:
    'Studio Blindfold is a brand identity design agency for startups, SaaS companies, and digital businesses. We create logos, visual identity systems, websites, app design, motion, and launch assets.',
  metadataBase: new URL('https://studioblindfold.com'),
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Studio Blindfold', url: 'https://studioblindfold.com' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'Studio Blindfold',
    locale: 'en_US',
    url: 'https://studioblindfold.com/',
    title: 'Brand Identity Design Agency for Startups | Studio Blindfold',
    description:
      'Brand identity design, logo systems, websites, app design, motion, and launch assets for startups, SaaS companies, and digital businesses.',
    images: [
      {
        url: 'https://studioblindfold.com/assets/real/logo.svg',
        width: 1200,
        height: 630,
        alt: 'Studio Blindfold — Creative Branding & Development Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@studioblindfold',
    creator: '@studioblindfold',
    title: 'Brand Identity Design Agency for Startups | Studio Blindfold',
    description:
      'Brand identity design, logo systems, websites, app design, motion, and launch assets for startups, SaaS companies, and digital businesses.',
    images: ['https://studioblindfold.com/assets/real/logo.svg'],
  },
  other: {
    'geo.region': 'US-CA',
    'geo.placename': 'San Francisco, California',
    'geo.position': '37.7749;-122.4194',
    ICBM: '37.7749, -122.4194',
    'theme-color': '#0a0a0a',
  },
  icons: {
    icon: [
      { rel: 'icon', url: '/assets/favicon/favicon.ico', sizes: 'any' },
      { rel: 'icon', type: 'image/svg+xml', url: '/assets/favicon/favicon.svg' },
      { rel: 'icon', type: 'image/png', sizes: '96x96', url: '/assets/favicon/favicon-96x96.png' },
    ],
    apple: '/assets/favicon/apple-touch-icon.png',
    manifest: '/assets/favicon/site.webmanifest',
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://studioblindfold.com/#website',
  name: 'Studio Blindfold',
  alternateName: ['Studio Blindfold Agency', 'Blindfold Studio'],
  url: 'https://studioblindfold.com/',
  description:
    'Brand identity design agency offering visual identity systems, logo design, web design, app design, motion, and launch assets for startups and digital businesses.',
  inLanguage: 'en-US',
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://studioblindfold.com/#organization',
  name: 'Studio Blindfold',
  alternateName: 'Blindfold Studio',
  url: 'https://studioblindfold.com/',
  logo: {
    '@type': 'ImageObject',
    url: 'https://studioblindfold.com/assets/real/logo.svg',
    width: 200,
    height: 60,
    caption: 'Studio Blindfold Logo',
  },
  image: 'https://studioblindfold.com/assets/real/logo.svg',
  description:
    'Studio Blindfold is a brand identity design agency for startups, SaaS companies, tech teams, and digital businesses.',
  foundingDate: '2022',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '500 Terry Francine Street, 6th Floor',
    addressLocality: 'San Francisco',
    addressRegion: 'CA',
    postalCode: '94158',
    addressCountry: 'US',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      email: 'blindfold.studioz@gmail.com',
      contactType: 'customer service',
      areaServed: ['US', 'CA'],
      availableLanguage: 'English',
    },
  ],
  sameAs: [
    'https://www.instagram.com/studioblindfold',
    'https://www.behance.net/studioblindfold',
    'https://www.linkedin.com/company/studio-blindfold',
    'https://twitter.com/studioblindfold',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <ClientLayout>{children}</ClientLayout>

        <Script
          id="json-ld-website"
          strategy="afterInteractive"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Script
          id="json-ld-org"
          strategy="afterInteractive"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        <Script
          id="google-analytics"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-1LKB6LP6S4"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-1LKB6LP6S4');
            `,
          }}
        />
        <Script
          id="bf-chat"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
(function () {
  const SERVER = 'https://blindfoldchat.bonto.run';
  const s = document.createElement('script');
  s.src = SERVER + '/socket.io/socket.io.js';
  s.onload = initWidget;
  document.head.appendChild(s);

  function initWidget() {
    const style = document.createElement('style');
    style.textContent = \`
#_bf_bubble{position:fixed;bottom:28px;right:28px;width:56px;height:56px;background:#fff;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 24px rgba(0,0,0,.45);transition:transform .2s,box-shadow .2s;z-index:99998;}
#_bf_bubble:hover{transform:scale(1.08);}
#_bf_badge{position:absolute;top:-2px;right:-2px;min-width:18px;height:18px;background:#e74c3c;border-radius:9px;font-size:10px;font-weight:700;color:#fff;display:none;align-items:center;justify-content:center;padding:0 4px;font-family:sans-serif;}
#_bf_panel{position:fixed;bottom:96px;right:28px;width:340px;height:500px;background:#111;border:1px solid #1e1e1e;border-radius:16px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 16px 64px rgba(0,0,0,.8);z-index:99999;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;}
#_bf_panel.on{display:flex;animation:_bfIn .25s cubic-bezier(.34,1.56,.64,1);}
@keyframes _bfIn{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
._bf_hdr{padding:15px 17px;background:#0a0a0a;border-bottom:1px solid #1e1e1e;display:flex;align-items:center;gap:10px;flex-shrink:0;}
._bf_av{width:33px;height:33px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
._bf_hi h4{font-size:12px;font-weight:700;color:#fff;letter-spacing:.06em;}
._bf_hi p{font-size:11px;color:#555;margin-top:2px;}
._bf_sdot{width:6px;height:6px;background:#2ecc71;border-radius:50%;display:inline-block;margin-right:4px;}
._bf_sdot.off{background:#555;}
#_bf_ns{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:26px 20px;gap:13px;}
#_bf_ns p{font-size:13px;color:#777;text-align:center;line-height:1.6;}
#_bf_ni{width:100%;background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;padding:11px 12px;color:#fff;font-size:13px;outline:none;}
#_bf_ni::placeholder{color:#444;}
#_bf_go{width:100%;background:#fff;color:#0a0a0a;border:none;border-radius:8px;padding:11px;font-size:12px;font-weight:700;letter-spacing:.08em;cursor:pointer;}
#_bf_msgs{flex:1;overflow-y:auto;padding:13px;display:none;flex-direction:column;gap:8px;}
#_bf_msgs::-webkit-scrollbar{width:3px;}
#_bf_msgs::-webkit-scrollbar-thumb{background:#222;}
._bf_m{max-width:78%;padding:9px 12px;border-radius:10px;font-size:13px;line-height:1.5;animation:_bfM .18s ease;}
@keyframes _bfM{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
._bf_m.v{background:#1e1e1e;color:#e8e8e8;align-self:flex-end;border-bottom-right-radius:3px;}
._bf_m.o{background:#fff;color:#0a0a0a;align-self:flex-start;border-bottom-left-radius:3px;}
._bf_m.s{background:transparent;color:#444;align-self:center;font-size:11px;font-style:italic;max-width:90%;text-align:center;padding:2px 0;}
._bf_mt{font-size:10px;color:#555;margin-top:3px;}
._bf_m.o ._bf_mt{color:#aaa;}
#_bf_typing{display:none;align-self:flex-start;padding:9px 12px;background:#1e1e1e;border-radius:10px;border-bottom-left-radius:3px;gap:4px;align-items:center;}
#_bf_typing span{width:5px;height:5px;background:#555;border-radius:50%;animation:_bfD 1.2s infinite;}
#_bf_typing span:nth-child(2){animation-delay:.2s;}
#_bf_typing span:nth-child(3){animation-delay:.4s;}
@keyframes _bfD{0%,60%,100%{transform:none;background:#555}30%{transform:translateY(-4px);background:#888}}
#_bf_inp{padding:10px 12px;border-top:1px solid #1e1e1e;display:none;gap:8px;align-items:flex-end;background:#0d0d0d;flex-shrink:0;}
#_bf_ti{flex:1;background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;padding:9px 11px;color:#fff;font-size:13px;resize:none;outline:none;max-height:90px;line-height:1.4;font-family:inherit;}
#_bf_ti::placeholder{color:#444;}
#_bf_sb{width:33px;height:33px;background:#fff;border:none;border-radius:8px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
#_bf_closed{flex:1;display:none;align-items:center;justify-content:center;flex-direction:column;gap:8px;padding:26px;text-align:center;}
#_bf_closed p{font-size:13px;color:#555;line-height:1.7;}
\`;
    document.head.appendChild(style);
    const wrap = document.createElement('div');
    wrap.innerHTML = \`<div id="_bf_bubble"><svg id="_bf_ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><svg id="_bf_x" style="display:none" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg><div id="_bf_badge"></div></div><div id="_bf_panel"><div class="_bf_hdr"><div class="_bf_av"><svg width="16" height="16" viewBox="0 0 24 24" fill="#0a0a0a"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg></div><div class="_bf_hi"><h4>STUDIO BLINDFOLD</h4><p><span class="_bf_sdot" id="_bf_sdot"></span><span id="_bf_stxt">Online — we reply fast</span></p></div></div><div id="_bf_ns"><p>Hey there 👋<br>What's your name before we start?</p><input id="_bf_ni" type="text" placeholder="Your name..." maxlength="40"/><button id="_bf_go">START CHAT</button></div><div id="_bf_msgs"><div id="_bf_typing"><span></span><span></span><span></span></div></div><div id="_bf_closed"><p>This conversation has been closed.<br>Feel free to reach out anytime.</p></div><div id="_bf_inp"><textarea id="_bf_ti" rows="1" placeholder="Type a message..."></textarea><button id="_bf_sb"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></button></div></div>\`;
    document.body.appendChild(wrap);
    const bubble=document.getElementById('_bf_bubble');const panel=document.getElementById('_bf_panel');const badge=document.getElementById('_bf_badge');const ni=document.getElementById('_bf_ni');const go=document.getElementById('_bf_go');const msgs=document.getElementById('_bf_msgs');const inp=document.getElementById('_bf_inp');const ti=document.getElementById('_bf_ti');const sb=document.getElementById('_bf_sb');const ns=document.getElementById('_bf_ns');const closed=document.getElementById('_bf_closed');const sdot=document.getElementById('_bf_sdot');const stxt=document.getElementById('_bf_stxt');
    let socket,open=false,unread=0;
    const STORAGE_KEY='bf_session';
    function saveSession(sessionId,name){try{localStorage.setItem(STORAGE_KEY,JSON.stringify({sessionId,name,savedAt:Date.now()}));}catch(e){}}
    function loadSession(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY));}catch(e){return null;}}
    function clearSession(){try{localStorage.removeItem(STORAGE_KEY);}catch(e){}}
    bubble.onclick=()=>{open=!open;panel.classList.toggle('on',open);document.getElementById('_bf_ico').style.display=open?'none':'';document.getElementById('_bf_x').style.display=open?'':'none';if(open){unread=0;badge.style.display='none';}};
    const saved=loadSession();
    if(saved&&saved.sessionId){ns.querySelector('p').textContent='Welcome back, '+saved.name+'! 👋';ni.value=saved.name;connectSocket(()=>{socket.emit('visitor:reconnect',{sessionId:saved.sessionId});});}
    go.onclick=startNew;ni.onkeydown=e=>{if(e.key==='Enter')startNew();};
    function startNew(){const name=ni.value.trim()||'Visitor';clearSession();connectSocket(()=>{socket.emit('visitor:join',{name});});}
    function connectSocket(onReady){if(socket&&socket.connected){onReady();return;}socket=io(SERVER);socket.on('connect',()=>{sdot.classList.remove('off');stxt.textContent='Online — we reply fast';onReady();});socket.on('disconnect',()=>{sdot.classList.add('off');stxt.textContent='Reconnecting...';});socket.on('session:created',({sessionId,name})=>{saveSession(sessionId,name);showChat();});socket.on('session:restored',({sessionId,name,messages})=>{saveSession(sessionId,name);msgs.innerHTML='';const tEl=document.createElement('div');tEl.id='_bf_typing';tEl.innerHTML='<span></span><span></span><span></span>';msgs.appendChild(tEl);messages.forEach(m=>addMsg(m,true));showChat();});socket.on('session:not_found',()=>{clearSession();ns.querySelector('p').textContent="Hey there 👋\\nWhat's your name before we start?";});socket.on('operator:message',({msg})=>{addMsg(msg);if(!open){unread++;badge.style.display='flex';badge.textContent=unread;}});socket.on('session:closed',()=>{msgs.style.display='none';inp.style.display='none';closed.style.display='flex';sdot.classList.add('off');stxt.textContent='Conversation closed';clearSession();});}
    function showChat(){ns.style.display='none';msgs.style.display='flex';inp.style.display='flex';ti.focus();}
    sb.onclick=send;ti.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}};ti.oninput=()=>{ti.style.height='auto';ti.style.height=Math.min(ti.scrollHeight,90)+'px';};
    function send(){const text=ti.value.trim();if(!text||!socket)return;const saved=loadSession();if(!saved)return;socket.emit('visitor:message',{text});addMsg({from:'visitor',text,time:new Date().toISOString()});ti.value='';ti.style.height='auto';}
    function addMsg(msg,silent){const tEl=document.getElementById('_bf_typing');if(tEl)tEl.style.display='none';const d=document.createElement('div');const t=new Date(msg.time).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});const cls=msg.from==='system'?'s':msg.from==='visitor'?'v':'o';if(msg.from==='system'){d.className='_bf_m s';d.textContent=msg.text;}else{d.className='_bf_m '+cls;d.innerHTML=esc(msg.text)+'<div class="_bf_mt">'+t+'</div>';}const container=document.getElementById('_bf_msgs');const tEl2=document.getElementById('_bf_typing');container.insertBefore(d,tEl2||null);container.scrollTop=9999;}
    function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\\n/g,'<br>');}
  }
})();
            `,
          }}
        />
      </body>
    </html>
  );
}
