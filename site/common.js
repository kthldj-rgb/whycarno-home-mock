// 와이카노 시안 공통: 하단 탭, 옆 탭, 시안 표시, 데이터 도우미
const WC = 'https://whycarno.co.kr';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const man = n => (Math.round(n / 1000) / 10).toLocaleString('ko-KR', { maximumFractionDigits: 1 }); // 원 → 만원(소수 1자리)
const won = n => Math.round(n).toLocaleString('ko-KR');
const img = u => !u ? '' : (u.startsWith('http') ? u : WC + u);
const qs = k => new URLSearchParams(location.search).get(k);
async function data(name) { const r = await fetch('data/' + name + '.json'); return r.json(); }

const ICONS = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  car: '<path d="M5 16l1.5-5.5A2 2 0 0 1 8.4 9h7.2a2 2 0 0 1 1.9 1.5L19 16"/><rect x="3" y="15" width="18" height="4" rx="1.5"/><circle cx="7.5" cy="19.5" r="1.5"/><circle cx="16.5" cy="19.5" r="1.5"/>',
  doc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>'
};
function chrome(active, opts = {}) {
  const tabs = [['index.html', 'home', '홈'], ['vehicles.html', 'car', '차량 찾기'], ['articles.html', 'doc', '아티클'], ['reviews.html', 'star', '출고후기'], ['support.html', 'help', '고객센터']];
  const bar = document.createElement('nav'); bar.className = 'tabbar';
  bar.innerHTML = tabs.map(([h, i, t]) => `<a href="${h}" class="${active === h ? 'on' : ''}"><svg viewBox="0 0 24 24">${ICONS[i]}</svg>${t}</a>`).join('');
  document.body.appendChild(bar);
  if (!opts.noSide) { const s = document.createElement('a'); s.className = 'side'; s.href = 'quote.html'; s.textContent = '상세 견적 요청'; document.body.appendChild(s); }
  const m = document.createElement('div'); m.className = 'mock'; m.textContent = '시안 · 실제 홈페이지 아님'; document.body.appendChild(m);
  if (opts.cta !== false) {
    const c = document.createElement('div'); c.className = 'cta';
    c.innerHTML = `<a href="${opts.ctaHref || 'quote.html'}">${opts.cta || '내 조건으로 월 렌트료 보기'}</a>`;
    document.body.appendChild(c);
  }
}
function header({ back = false, title = '', sub = '' } = {}) {
  return `<div class="hd">${back ? '<a class="back" href="javascript:history.length>1?history.back():location.href=\'index.html\'">&lsaquo;</a>' : ''}<a class="logo" href="index.html">WHYCAR<b>NO.</b></a><a class="btn" href="quote.html">AI 견적내기</a></div>` +
    (title ? `<div class="ptitle">${title}</div>` : '') + (sub ? `<div class="psub">${sub}</div>` : '');
}
function vcard(v) {
  return `<a class="vc" href="vehicle.html?s=${v.slug}"><div class="im" style="background-image:url(${img(v.imgs[0])})"></div><div class="tx"><div class="br">${v.brand}</div><div class="nm">${v.name}</div><span class="fu">${v.cat}${v.fuel && v.fuel !== v.cat ? ' · ' + v.fuel : ''}</span><div class="pr">월 ${man(v.from)}만원<span>~</span></div></div></a>`;
}
