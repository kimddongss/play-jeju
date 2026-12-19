// A real, responsive mobile viewport inside the high-resolution hand mockup.
(() => {
  // Inside the handset, run the app itself. A touch screen alone doesn't identify a phone.
  if (window !== window.top && new URLSearchParams(location.search).has('pjScreen')) return;
  const mobile = navigator.userAgentData?.mobile ||
    /Android|iPhone|iPad|iPod|Mobile|Silk\//i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (mobile) return;
  const wide = matchMedia('(min-width: 701px)');
  const tall = matchMedia('(min-height: 600px)');
  const room = matchMedia('(min-width: 701px) and (min-height: 600px)');
  if (!wide.matches || (!tall.matches && matchMedia('(pointer: coarse)').matches)) {
    // A small desktop window may later be maximized.
    room.addEventListener('change', e => { if (e.matches) location.reload(); }, {once:true});
    return;
  }
  window.pjDevice = true;
  const base = new URL('.', document.currentScript.src);
  // Older cached documents can request this script before gaining data-release.
  const release = document.documentElement.dataset.release || '93-journeys.3';
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('device.css?v='+release+'&rev=handset2', base);
  document.head.append(style);

  const scene = document.createElement('main');
  scene.id = 'pj-device';
  scene.innerHTML = `<nav class="pj-out"><a data-to="start.html"></a><a data-to="brand/"></a></nav><div class="pj-desk" hidden>
    <nav class="pj-apps"><a data-app="index.html"></a><a data-app="shop.html"></a></nav>
    <aside class="pj-notice" aria-labelledby="pj-notice-title">
      <strong id="pj-notice-title"><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 9.2v4.5M10 6.2v.1"/></svg><span></span></strong>
      <p></p><p class="pj-partner" lang="ko" hidden>표시된 매장과의 제휴를 의미하지 않아요.</p>
    </aside>
  </div><details class="pj-demo"><summary></summary><div></div></details><div class="pj-handset">
    <img class="pj-hand" alt="" draggable="false" width="1024" height="1536" fetchpriority="high">
    <div class="pj-glass"><div class="pj-camera" aria-hidden="true"></div>
      <div class="pj-display"><div class="pj-home" hidden><time></time><button type="button"><img src="./assets/identity/ticket-180.png" alt=""><span>PLAY JEJU</span></button></div><iframe title="PLAY JEJU" allow="web-share; clipboard-write; geolocation; microphone; autoplay"></iframe></div>
    </div>
  </div>`;
  const frame = scene.querySelector('iframe');
  const display = scene.querySelector('.pj-display');
  const desk = scene.querySelector('.pj-desk');
  const notice = desk.querySelector('.pj-notice');
  const languages = ['ko','en','th','ja','zh-Hans','zh-Hant','vi','es','fr'];
  const hand = scene.querySelector('.pj-hand');
  hand.src = new URL('assets/identity/hand-hd.webp', base);
  scene.hidden = true;
  document.body.replaceChildren(scene);

  // Keep the text at a phone's layout width on both laptops and tall monitors.
  function fit() {
    const {width, height} = display.getBoundingClientRect();
    if (!width || !height) return;
    const scale = !wide.matches ? 1 : tall.matches
      ? width / Math.min(438, Math.max(350, width))
      : Math.min(1, width / 350, height / 680);
    frame.style.width = Math.ceil(width / scale) + 'px';
    frame.style.height = Math.ceil(height / scale) + 'px';
    frame.style.transform = 'scale(' + scale + ')';
  }
  let observer;
  // The demo settings stay on the desk beside the phone. They drive the ones inside its page.
  const demo = scene.querySelector('.pj-demo'), panel = demo.querySelector('div');
  demo.open = matchMedia('(min-width:1000px) and (min-aspect-ratio:13/10)').matches;
  const inner = () => frame.contentDocument?.getElementById('demo');
  function mirror() {
    const source = inner();
    demo.hidden = !source?.children.length;
    if (demo.hidden) return;
    demo.querySelector('summary').textContent = frame.contentDocument.getElementById('demo-name').textContent;
    const html = source.innerHTML;
    if (panel.dataset.from === html) return;
    const id = document.activeElement?.dataset.key;
    panel.dataset.from = html;
    panel.innerHTML = html;
    panel.querySelectorAll('select').forEach((el, i) => {
      const label = document.createElement('label');
      label.append(el.getAttribute('aria-label'));
      el.before(label);
      label.append(el);
      el.removeAttribute('aria-label');
      el.value = source.querySelectorAll('select')[i].value;
    });
    panel.querySelectorAll('button,select').forEach((el, i) => { el.dataset.key = i; el.removeAttribute('id'); });
    if (id) panel.querySelector('[data-key="' + id + '"]')?.focus();
  }
  const twin = el => inner()?.querySelectorAll('button,select')[el.dataset.key];
  panel.addEventListener('click', e => { const b = e.target.closest('button'); if (b) twin(b)?.click(); });
  panel.addEventListener('change', e => {
    const to = twin(e.target);
    if (!to) return;
    to.value = e.target.value;
    to.dispatchEvent(new frame.contentWindow.Event('change', {bubbles:true}));
  });
  function reflect() {
    const doc = frame.contentDocument;
    if (!doc || doc.location.origin !== location.origin || !doc.location.pathname.startsWith(base.pathname)) return;
    const url = new URL(doc.location.href);
    url.searchParams.delete('pjScreen');
    if (location.href !== url.href) history.replaceState(null, '', url);
    document.title = doc.title;
    document.documentElement.lang = doc.documentElement.lang;
    // Ways out sit beside the handset, in the language chosen on its screen.
    const lang = doc.documentElement.lang || 'ko';
    const locale = languages.indexOf(lang);
    const idx = locale < 0 ? 1 : locale;
    const label = (key, fallback) => window.PJLocal86?.say(idx,key) || fallback;
    scene.querySelectorAll('.pj-out a').forEach((a, i) => {
      a.href = new URL(a.dataset.to, base).href + '?lang=' + lang + '&v=' + release;
      a.textContent = i ? label('brandDesk87','Watch the story') : '← ' + label('backDesk87','Start');
    });
    // The same demo has two sides: the traveller's app and the shop's app.
    const shop = /shop\.html$/.test(doc.location.pathname);
    if (notice.lang !== languages[idx]) {
      notice.lang = languages[idx];
      notice.querySelector('strong span').textContent = PJ80.demoTitle[idx];
      notice.querySelector('p').textContent = PJ80.demo[idx];
    }
    notice.querySelector('.pj-partner').hidden = !shop;
    desk.hidden = false;
    scene.querySelectorAll('.pj-apps a').forEach((a, i) => {
      a.href = new URL(i ? 'shop.html?tab=home' : './?tab=home&explore=1', base).href + '&lang=' + lang + '&v=' + release;
      a.textContent = i ? label('shopDesk87','Shop') : label('guestDesk87','Traveller');
      if (shop === !!i) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    mirror();
    scene.dataset.mode = doc.documentElement.dataset.theme || 'light';
    const header = doc.querySelector('#root.web .pj-head');
    scene.classList.toggle('edge-display', !!header && doc.documentElement.hasAttribute('data-handset'));
    scene.style.setProperty('--cap', header ? frame.contentWindow.getComputedStyle(header).backgroundColor : '#12171f');
  }
  frame.addEventListener('load', () => {
    observer?.disconnect();
    const doc = frame.contentDocument;
    if (!doc || !doc.body || doc.location.protocol === 'about:') return;
    reflect();
    observer = new MutationObserver(reflect);
    observer.observe(doc.documentElement, {attributes:true, attributeFilter:['lang','data-theme']});
    const title = doc.querySelector('title');
    if (title) observer.observe(title, {childList:true, subtree:true, characterData:true});
    const root = doc.getElementById('root');
    const settings = doc.getElementById('demo');
    if (settings) observer.observe(settings, {childList:true});
    if (root) observer.observe(root, {attributes:true, attributeFilter:['class']});
    frame.contentWindow.addEventListener('popstate', reflect);
    frame.contentWindow.addEventListener('pageshow', reflect);
  });
  // A wheel gesture over the hand scrolls the same content as one over the screen.
  scene.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey) return;
    const doc = frame.contentDocument;
    if (!doc) return;
    const pane = doc.querySelector('dialog[open],.chats .chat,.sheet>div,.pv') ||
                 doc.querySelector('#root.web') || doc.scrollingElement;
    if (pane) pane.scrollTop += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? pane.clientHeight : 1);
  }, {passive:true});

  function mount() {
    scene.hidden = false;
    fit();
    new ResizeObserver(fit).observe(display);
    const url = new URL(location.href);
    // The handset caches its HTML separately. Tie it to the shell's deployment.
    url.searchParams.set('v', release);
    url.searchParams.set('pjScreen', String(Date.parse(document.lastModified) || Date.now()));
    // 앱 첫 실행 장면만 배경화면에서 시작한다. 장소 링크와 매장용 앱은 바로 연다.
    const home = scene.querySelector('.pj-home'), icon = home.querySelector('button');
    const plain = room.matches && !/shop\.html$/.test(url.pathname) && url.searchParams.get('tab') === 'home' && url.searchParams.get('explore') !== '1' && !url.searchParams.has('place');
    // The handset shows the same standing clock as the app inside it.
    const phoneClock = () => { let n = 690; try { const c = JSON.parse(localStorage.getItem('pj-me'))?.clock; if (Number.isInteger(c)) n = c; } catch {} return String(n / 60 | 0).padStart(2, 0) + ':' + String(n % 60).padStart(2, 0); };
    if (!plain) { frame.src = url.href; return; }

    const demoTime = url.searchParams.get('demoTime') || '';
    home.querySelector('time').textContent = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(demoTime) ? demoTime : phoneClock();
    home.hidden = false;
    frame.hidden = true;
    scene.classList.add('opening','resting');

    // The first rendered app screen, including the language picker, is enough to open the phone.
    // The load event also covers a cached child that doesn't send a ready message.
    let retryTimer;
    const label = icon.querySelector('span');
    const reveal = () => {
      if (home.hidden || !frame.contentDocument?.getElementById('root')?.firstElementChild) return;
      clearTimeout(retryTimer);
      icon.removeAttribute('aria-busy');
      home.hidden = true;
      frame.hidden = false;
      scene.classList.remove('resting','opening');
      reflect();
      fit();
    };
    const open = () => {
      if (home.hidden || icon.disabled) return;
      icon.disabled = true;
      icon.setAttribute('aria-busy','true');
      label.textContent = 'PLAY JEJU';
      home.classList.add('go');
      retryTimer = setTimeout(() => {
        reveal();
        if (home.hidden) return;
        icon.disabled = false;
        icon.removeAttribute('aria-busy');
        home.classList.remove('go');
        const lang = url.searchParams.get('lang') || document.documentElement.lang;
        const retry = typeof PJWords92 !== 'undefined' && PJWords92.retry[languages.indexOf(lang)];
        label.textContent = '↻ ' + (retry || 'Retry');
      }, 12000);
      frame.src = url.href;
    };
    frame.addEventListener('load', reveal);
    addEventListener('message', e => {
      if (e.origin === location.origin && e.source === frame.contentWindow && e.data?.pjReady === true) reveal();
    });
    icon.onclick = open;
    room.addEventListener('change', e => {
      if (!e.matches && !home.hidden && !icon.disabled) open();
    });
  }
  if (style.sheet) mount();
  else {
    style.addEventListener('load', mount, {once:true});
    style.addEventListener('error', () => {
      style.remove();
      scene.style.cssText = 'display:block;position:fixed;inset:0';
      hand.hidden = true;
      display.style.cssText = 'width:min(100vw,430px);height:100dvh;margin:auto;overflow:hidden';
      frame.style.cssText = 'border:0;transform-origin:top left';
      mount();
    }, {once:true});
  }
})();

// The dolphin joins a warm, sunny plan that goes into the water. Leave other weather variants intact.
function mountScubaMascot() {
  const root = document.getElementById('root');
  if (!root || typeof window.chain !== 'function') return;
  const wet = new Set();
  RM.forEach((meta, i) => { if (/다이빙|서핑|스노클링/.test(meta?.sub[0]) && !/실내/.test(meta.sub[0])) wet.add(String(i)); });
  let scubaScene;
  let last, weatherOpen = false;
  function refresh() {
    // skyArt postpones its redraw while the picker is open. Apply loaded
    // images on close too, including the very first selection of each sky.
    const open = !!root.querySelector('#ov [data-sky]');
    const closed = weatherOpen && !open;
    weatherOpen = open;
    if (closed && root.querySelector('.haru-tip') && !root.querySelector('#ov > *') && typeof window.draw === 'function') {
      const restore = document.activeElement?.matches('.haru-tip');
      window.draw();
      if (restore) root.querySelector('.haru-tip')?.focus({preventScroll:true});
    }
    const pose = root.querySelector('.match-visual.sky-sun .haru-field img');
    if (!pose || pose === last) return;
    last = pose;
    // The planner also uses sun while the forecast is pending or unavailable.
    const temp = root.querySelector('.haru-tip b')?.textContent.match(/(-?\d+)°/);
    if (temp) {
      if (Number(temp[1]) < 20) return;
    } else {
      try { if (JSON.parse(localStorage.getItem('pj-me'))?.sky !== 'sun') return; }
      catch { return; }
    }
    if (![...root.querySelectorAll('.ai-slide [data-pl]')].some(b => wet.has(b.dataset.pl))) return;
    const source = pose.closest('.match-visual').querySelector('picture source');
    if (!source) return;
    // Switch the pair together. If either download fails, keep the original scene.
    if (!scubaScene) {
      const diver = new Image(), ocean = new Image();
      diver.src = './assets/identity/haru-travel-scuba.webp?v=80-care';
      ocean.src = './assets/identity/haru-coast-scuba.webp?v=80-care';
      scubaScene = Promise.all([diver.decode(), ocean.decode()])
        .then(() => ({diver, ocean})).catch(() => { scubaScene = null; return null; });
    }
    scubaScene.then(pair => {
      if (!pair || !pose.isConnected || !source.isConnected || pose !== last) return;
      source.srcset = pair.ocean.src;
      pose.src = pair.diver.src;
      // Set the dolphin's splash on the waterline.
      pose.parentElement.style.bottom = '22%';
      pose.parentElement.style.height = '77%';
    });
  }
  new MutationObserver(refresh).observe(root, {childList:true, subtree:true});
  refresh();
}
if (!window.pjDevice && typeof RM !== 'undefined') {
  document.addEventListener('DOMContentLoaded', mountScubaMascot, {once:true});
}


