// A real, responsive mobile viewport inside the high-resolution hand mockup.
(() => {
  if (window !== window.top) return;
  const wide = matchMedia('(min-width: 701px)');
  if (!wide.matches) {
    // A phone in landscape should keep the same session.
    if (!matchMedia('(pointer: coarse)').matches) {
      wide.addEventListener('change', e => { if (e.matches) location.reload(); }, {once:true});
    }
    return;
  }
  window.pjDevice = true;
  const base = new URL('.', document.currentScript.src);
  // Older cached documents can request this script before gaining data-release.
  const release = document.documentElement.dataset.release || '50-map';
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('device.css?v='+release, base);
  document.head.append(style);

  const scene = document.createElement('main');
  scene.id = 'pj-device';
  scene.innerHTML = `<nav class="pj-out"><a data-to="start.html"></a><a data-to="brand/"></a></nav><nav class="pj-apps"><a data-app="index.html"></a><a data-app="shop.html"></a></nav><details class="pj-demo"><summary></summary><div></div></details><div class="pj-handset">
    <img class="pj-hand" alt="" draggable="false" width="1024" height="1536" fetchpriority="high">
    <div class="pj-glass"><div class="pj-camera" aria-hidden="true"></div>
      <div class="pj-display"><iframe title="PLAY JEJU" allow="web-share; clipboard-write; geolocation; microphone; autoplay"></iframe></div>
    </div>
  </div>`;
  const frame = scene.querySelector('iframe');
  const display = scene.querySelector('.pj-display');
  const hand = scene.querySelector('.pj-hand');
  hand.src = new URL('assets/identity/hand-hd.webp', base);
  scene.hidden = true;
  document.body.replaceChildren(scene);

  // Keep the text at a phone's layout width on both laptops and tall monitors.
  function fit() {
    const {width, height} = display.getBoundingClientRect();
    if (!width || !height) return;
    const scale = wide.matches ? width / Math.min(438, Math.max(350, width)) : 1;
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
    const lang = doc.documentElement.lang || 'ko', ko = lang === 'ko';
    scene.querySelectorAll('.pj-out a').forEach((a, i) => {
      a.href = new URL(a.dataset.to, base).href + '?lang=' + lang + '&v=' + release;
      a.textContent = [ko ? '← 처음으로' : '← Start', ko ? '스토리 보기' : 'Watch the story'][i];
    });
    // The same demo has two sides: the traveller's app and the shop's app.
    const shop = /shop\.html$/.test(doc.location.pathname);
    scene.querySelectorAll('.pj-apps a').forEach((a, i) => {
      a.href = new URL(i ? 'shop.html?tab=home' : './?tab=home', base).href + '&lang=' + lang + '&v=' + release;
      a.textContent = [ko ? '여행자용' : 'Traveller app', ko ? '매장용' : 'Shop app'][i];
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
    frame.src = url.href;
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

// Extend only the travel app. Its desktop shell uses the same page inside the phone.
if (!window.pjDevice && typeof REAL !== 'undefined' && typeof AREA !== 'undefined' && document.getElementById('demo')) {
  // Separate origins prevent a selected lodging from moving the area's venues.
  // Non-enumerable keys leave the standard area filter and place metadata unchanged.
  for (const region of Object.keys(AREA)) {
    for (const slot of [0,1]) Object.defineProperty(AREA, 'lodging_'+region+'_'+slot, {
      enumerable:false, writable:true, configurable:true, value:AREA[region]
    });
  }
  const style = document.createElement('link');
  style.rel = 'stylesheet'; style.href = './stays.css?v=st1';
  document.head.append(style);
  const script = document.createElement('script');
  script.src = './stays.js?v=st2';
  document.head.append(script);
}

// The dolphin is a planner illustration. Leave other weather variants intact.
function mountScubaMascot() {
  const root = document.getElementById('root');
  if (!root || typeof window.chain !== 'function') return;
  const scuba = [];
  RM.forEach((meta, i) => {
    if (meta?.sub[0] === '다이빙' && /스쿠버|scuba/i.test(PLACES[i][0].join(' '))) scuba.push(i);
  });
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
      if (Number(temp[1]) < 12) return;
    } else {
      try { if (JSON.parse(localStorage.getItem('pj-me'))?.sky !== 'sun') return; }
      catch { return; }
    }
    const area = document.getElementById('me-area')?.value || 'all';
    // Reuse the itinerary's time, travel, opening hours and duplicate checks.
    if (!scuba.some(i => (area === 'all' || PLACES[i][8] === area) && window.chain([i]).length)) return;
    const source = pose.closest('.match-visual').querySelector('picture source');
    if (!source) return;
    // Switch the pair together. If either download fails, keep the original scene.
    if (!scubaScene) {
      const diver = new Image(), ocean = new Image();
      diver.src = './assets/identity/haru-travel-scuba.webp?v=1';
      ocean.src = './assets/identity/haru-coast-scuba.webp?v=1';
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
