const tg = window.Telegram && window.Telegram.WebApp, inTg = !!(tg && tg.initData);
const Q = new URLSearchParams(location.search), $ = (s,r=document) => r.querySelector(s), $$ = (s,r=document) => [...r.querySelectorAll(s)];
const BOT = /^\w{4,40}$/.test(Q.get('b')||'') ? Q.get('b') : CONFIG.bot;
const user = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const has = v => tg && tg.isVersionAtLeast && tg.isVersionAtLeast(v);
const buzz = k => { try { if (has('6.1')) k=='ok' ? tg.HapticFeedback.notificationOccurred('success') : k=='no' ? tg.HapticFeedback.notificationOccurred('error') : k=='sel' ? tg.HapticFeedback.selectionChanged() : tg.HapticFeedback.impactOccurred('light'); } catch(e){} };

/* ---------- state: localStorage + Telegram CloudStorage ---------- */
const KEY = 'mangoshka2';
let st = { ui:null, rl:null, save:[], own:{}, pos:{}, done:{}, spent:0, top:0, refs:0, last:null, theme:'dark', mode:'strip', ts:1, bg:2, bri:100, spd:2, t:0 };
try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e){}
let ct; const keep = () => { st.t = Date.now(); const j = JSON.stringify(st); try { localStorage.setItem(KEY, j); } catch(e){} clearTimeout(ct); ct = setTimeout(() => { try { if (inTg && has('6.9') && j.length < 4000) tg.CloudStorage.setItem(KEY, j); } catch(e){} }, 700); };
let cc = null; // адрес закрытого раздела храним только в CloudStorage: localStorage общий для всех ботов, открывающих эту страницу
const cloud0 = () => new Promise(ok => { if (!(inTg && has('6.9'))) return ok(); const z = setTimeout(ok, 1200); try { tg.CloudStorage.getItems([KEY,'closed'], (e,v) => { clearTimeout(z); v = v||{}; cc = v.closed||null; try { const o = JSON.parse(v[KEY]||'null'); if (o && o.t > st.t) Object.assign(st, o); } catch(x){} ok(); }); } catch(e){ ok(); } });
const START = 30, PER = 25;
const bal = () => START + st.refs*PER + st.top - st.spent;

/* ---------- language ---------- */
const li = c => Math.max(0, LANGS.findIndex(l => l[0]==c));
const tr = (v,c) => v==null ? '' : typeof v=='string' ? v : Array.isArray(v) ? v[li(c)] : v[c] || v.ru || Object.values(v)[0];
const _ = k => tr(TX[k], st.ui), T = v => tr(v, st.rl);
// no: свой номер главы (2.1), если он не совпадает с местом в списке
const chName = (i,t) => { const n = esc((t && t.ch[i] && t.ch[i].no) || i+1); return st.ui=='uz' ? `${n}-bob` : `${_('ch')} ${n}`; };
const chFull = (i,t) => chName(i,t) + (T(t.ch[i].n) ? '. '+esc(T(t.ch[i].n)) : '');
const STAR = '<svg class="sta" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3 6.4 7 .9-5.1 4.8 1.3 7L12 17.5l-6.2 3.4 1.3-7L2 9.1l7-.9Z" fill="#FFB800" stroke="#E08A00" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
const pic = (n,c='',x='') => `<img class="${c}" src="img/${n}.webp" alt="" ${x}>`, mm = () => pic('avatar','mm');
const cov = t => t.cover ? `<img src="${esc(t.cover)}" alt="" loading="lazy">` : pic(t.id,'','loading="lazy"');
const thumb = (t,c) => c.f ? pic(c.f[0][0],'','loading="lazy"') : `<img src="${esc([].concat((T(c.pages)||[])[0]||'')[0])}" alt="" loading="lazy">`;
const by = id => LIB.find(t => t.id==id), key = (t,i) => t.id+'.'+(t.ch[i].k ?? i); // k: постоянный ключ, чтобы прогресс не съезжал от новой главы в середине
const open = (t,i) => !t.ch[i].p || st.own[key(t,i)];
const pct = t => t.ch.reduce((a,c,i) => a + (st.done[key(t,i)] ? 1 : (st.pos[key(t,i)]||0)), 0) / t.ch.length;
const nextCh = t => { const j = st.last && st.last[0]==t.id ? (st.last[2]==null ? st.last[1] : t.ch.findIndex(c => c.k==st.last[2])) : -1; if (t.ch[j] && !st.done[key(t,j)]) return j; const i = t.ch.findIndex((c,i) => !st.done[key(t,i)]); return i<0 ? 0 : i; };
const genres = t => t.g.map(g => GEN[g] ? _g(g) : g).join(', '), _g = g => tr(GEN[g], st.ui);

/* ---------- theme, toast, sheets ---------- */
const theme = () => { const d = st.theme=='dark' || (st.theme=='auto' && (inTg ? tg.colorScheme=='dark' : matchMedia('(prefers-color-scheme:dark)').matches)); document.documentElement.classList.toggle('dk', d); const c = d?'#0E0F12':'#F3F3F5'; try { if (has('6.1')) { tg.setHeaderColor(c); tg.setBackgroundColor(c); } if (has('7.10')) tg.setBottomBarColor(d?'#17191E':'#FFFFFF'); } catch(e){} };
let tt; const toast = s => { const e = $('.toast'); e.textContent = s; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 1900); };
const sheet = h => { $('.sh').innerHTML = h; $('.sh').scrollTop = 0; $('.sh').classList.add('on'); $('.sc').classList.add('on'); bb(); };
const shut = () => { $('.sh').classList.remove('on'); $('.sc').classList.remove('on'); bb(); };
const sheetOn = () => $('.sh').classList.contains('on');

/* ---------- navigation ---------- */
let stack = [['home']]; const cur = () => stack[stack.length-1];
const bb = () => { try { if (has('6.1')) (stack.length>1 || sheetOn()) ? tg.BackButton.show() : tg.BackButton.hide(); } catch(e){} };
const go = (...v) => { stack.push(v); draw(); };
const back = () => { if (sheetOn()) return shut(); if (cur()[0]=='read') leave(); if (stack.length>1) { stack.pop(); draw(); } };
const tab = v => { stack = [[v]]; draw(); };
let q = '', gf = '';

function draw(quiet) {
  const [v,a,b] = cur(), m = $('#main'), y = quiet && $('.v') ? $('.v').scrollTop : 0;
  document.documentElement.lang = st.ui; m.className = quiet ? 'nv' : ''; m.innerHTML = V[v](a,b);
  if (quiet) { $('.v') && ($('.v').classList.add('nv'), $('.v').scrollTop = y); }
  const tabs = ['home','search','shelf','me'].includes(v); $('.tabs').classList.toggle('off', !tabs);
  $('.tabs').innerHTML = [['home','house'],['search','search'],['shelf','library'],['me','user']].map(([k,i]) => `<button data-a="tab" data-v="${k}" class="press ${k==v?'on':''}" ${k==v?'aria-current="page"':''}>${ic(i)}${_(k)}</button>`).join('');
  if (v=='read') enter(a,b); bb();
}
const topbar = () => `<div class="top"><div class="logo">${mm()}<span>${({ru:'Мангошка',uz:'Mangoşka'})[st.ui]||'Mangoshka'}</span></div><button class="chip press" data-a="langs" aria-label="${_('inLang')}">${ic('languages')}${st.rl.toUpperCase()}</button><button class="chip press" data-a="topup" aria-label="${_('bal')}">${STAR}${bal()}</button></div>`;
const item = t => { const p = pct(t); return `<button class="li press" data-a="title" data-v="${t.id}"><span class="cv">${cov(t)}</span><span class="g"><h3>${esc(T(t.tl))}</h3><div class="m">${esc(genres(t))}<br>${_('chs')}: ${t.ch.length}</div>${p?`<div class="bar"><i style="width:${p*100}%"></i></div>`:''}</span>${ic('chevron-right')}</button>`; };
const inviteCard = () => `<button class="inv press" data-a="invite">${mm()}<span><h3>${_('inv')}</h3><p>${_('inv2')}</p></span></button>`;

const V = {
  home() {
    const l = st.last && by(st.last[0]), day = Math.floor(Date.now()/864e5), P = LIB.filter(x => !x.closed), C = LIB.filter(x => x.closed), t = l && pct(l)<1 ? l : P.find((x,i) => i==day%P.length && pct(x)<1) || P.find(x => pct(x)<1) || P[day%P.length], i = nextCh(t), on = l===t && pct(t)>0;
    return `<section class="v">${topbar()}<div class="hero" style="--hc:${t.ink||'#0E0F12'}">${cov(t).replace('loading="lazy"','')}<div class="hb"><div class="gn">${esc(genres(t))}</div><h1>${esc(T(t.tl))}</h1>${on?`<p>${chFull(i,t)}</p><div class="bar"><i style="width:${Math.max(4,pct(t)*100)}%"></i></div>`:`<p>${esc(T(t.ds))}</p>`}<div style="display:flex;gap:8px"><button class="btn press" data-a="read" data-v="${t.id}" data-i="${i}">${ic('book-open')}${on?_('cont'):_('read')}</button><button class="ib press" style="width:52px;height:52px;background:#ffffff26" data-a="title" data-v="${t.id}" aria-label="${_('chs')}">${ic('list')}</button></div></div></div>
    ${C.length?`<h2>${_('closed')}</h2><div>${C.map(item).join('')}</div>`:''}<h2>${_('fresh')}</h2><div>${P.map(item).join('')}</div>${inviteCard()}</section>`;
  },
  search() {
    const gs = [...new Set(LIB.flatMap(t => t.g))];
    return `<section class="v"><h1>${_('search')}</h1><label class="inp">${ic('search')}<input id="q" type="search" enterkeyhint="search" autocomplete="off" placeholder="${_('ph')}" aria-label="${_('ph')}" value="${esc(q)}"></label><div class="row">${['',...gs].map(g => `<button class="chip press ${g==gf?'on':''}" data-a="genre" data-v="${g}">${g?(GEN[g]?_g(g):esc(g)):_('all')}</button>`).join('')}</div><div id="res">${results()}</div></section>`;
  },
  shelf() {
    const s = LIB.filter(t => st.save.includes(t.id));
    return `<section class="v"><h1>${_('shelf')}</h1>${s.length ? `<div class="gr">${s.map(t => `<button class="press" data-a="title" data-v="${t.id}"><span class="cv" style="display:block">${cov(t)}</span><h3>${esc(T(t.tl))}</h3><div class="m">${Math.round(pct(t)*100)}% ${_('prog')}</div></button>`).join('')}</div>` : `<div class="emp">${mm()}<h2>${_('empty')}</h2><p>${_('empty2')}</p><button class="btn press" data-a="tab" data-v="search">${_('find')}</button></div>`}</section>`;
  },
  me() {
    return `<section class="v"><div class="pf"><div class="av">${mm()}</div><h1>${esc(user.first_name || _('guest'))}</h1></div>
    <div class="wal"><div><div class="n">${STAR}${bal()}</div><div class="m">${_('bal')}</div></div><button class="btn w press" data-a="topup">${_('topup')}</button></div><p class="nt" style="margin-top:10px">${_('demo')}</p>
    ${inviteCard()}<div style="margin-top:16px"><div class="opt">${ic('user-plus')}${_('friends')}<span class="r">${st.refs}</span></div><div class="opt">${ic('book-open')}${_('nch')}<span class="r">${Object.keys(st.done).length}</span></div><button class="opt" data-a="langs">${ic('languages')}${_('inLang')}<span class="r">${LANGS[li(st.rl)][1]}${ic('chevron-right')}</span></button></div>
    <div class="lab">${_('uiL')}</div><div class="seg">${LANGS.map(l => `<button data-a="ui" data-v="${l[0]}" class="${l[0]==st.ui?'on':''}">${l[1]}</button>`).join('')}</div>
    <div class="lab">${_('theme')}</div><div class="seg">${['auto','light','dark'].map(k => `<button data-a="theme" data-v="${k}" class="${k==st.theme?'on':''}">${_(k)}</button>`).join('')}</div></section>`;
  },
  title(id) {
    const t = by(id), i = nextCh(t), p = pct(t), c = t.ch[i], sv = st.save.includes(id);
    return `<section class="v" style="padding-bottom:calc(var(--sb) + 108px)"><div class="th">${cov(t)}</div><div class="tb"><h1>${esc(T(t.tl))}</h1><div class="meta">${esc(genres(t))}</div><p class="ds">${esc(T(t.ds))}</p>
    <div class="lab">${_('inLang')}</div><div class="seg">${LANGS.map(l => `<button data-a="rl" data-v="${l[0]}" class="${l[0]==st.rl?'on':''}">${l[1]}</button>`).join('')}</div>
    <h2>${_('chs')}</h2>${t.ch.map((c,i) => { const o = open(t,i), d = st.done[key(t,i)]; return `<button class="chp press ${o?'':'lk'}" data-a="read" data-v="${id}" data-i="${i}"><span class="no">${thumb(t,c)}${o?'':ic('lock')}</span><span><b>${esc(T(c.n))||chName(i,t)}</b>${T(c.n)?`<span class="m">${chName(i,t)}</span>`:''}</span>${d?`<span class="pr fr">${ic('check')}</span>`:o?`<span class="pr fr">${c.p?_('opened'):_('free')}</span>`:`<span class="pr">${c.p}${STAR}</span>`}</button>`; }).join('')}</div></section>
    <div class="fl">${inTg?'<span style="flex:1"></span>':`<button class="ib press" data-a="back" aria-label="${_('back')}">${ic('chevron-left')}</button><span style="flex:1"></span>`}<button class="ib press ${sv?'on':''}" data-a="save" data-v="${id}" aria-label="${_('shelf')}" aria-pressed="${sv}">${ic('bookmark')}</button>${t.closed?'':`<button class="ib press" data-a="share" data-v="${id}" aria-label="${_('share')}">${ic('share-2')}</button>`}</div>
    <div class="sticky"><button class="btn press" data-a="read" data-v="${id}" data-i="${i}">${p>=1?_('again'):`${p?_('cont'):_('read')}. ${chName(i,t)}`}${open(t,i)?'':` <span>${c.p}${STAR}</span>`}</button></div>`;
  },
  read(id,i) {
    const t = by(id), c = t.ch[i], B = [['#FFFFFF','#17211B'],['#F0E4CB','#2B2114'],['#000000','#F2F2F4']][st.bg];
    const ps = c.f ? c.f.map(panel) : (T(c.pages)||[]).map(x => { const [u,w,h] = [].concat(x); return `<div class="pn"><img src="${esc(u)}" alt="" loading="lazy"${w&&h?` width="${+w}" height="${+h}"`:''}></div>`; });
    const nx = t.ch[i+1], ot = LIB[(LIB.indexOf(t)+1)%LIB.length];
    const end = `<div class="end">${nx?`<h2>${chFull(i+1,t)}</h2><button class="btn press" data-a="read" data-v="${id}" data-i="${i+1}">${_('next')}${open(t,i+1)?'':` <span>${nx.p}${STAR}</span>`}</button>`:`<h2>${_('fin')}</h2><button class="btn press" data-a="swap" data-v="${ot.id}">${_('more')}: ${esc(T(ot.tl))}</button>`}${t.closed?'':`<button class="btn g press" data-a="share" data-v="${id}">${ic('share-2')}${_('share')}</button>`}<button class="btn g press" data-a="back">${_('toT')}</button></div>`;
    const pg = st.mode=='pages', w = h => pg ? `<div class="pw">${h}</div>` : h;
    return `<div class="rd" style="--rb:${B[0]};--ri:${B[1]};--ts:${st.ts}"><div class="rs ${pg?'pg':''}" tabindex="0">${ps.map(w).join('')}${w(end)}</div><div class="dim" style="opacity:${(100-st.bri)/100}"></div><div class="pl"></div>
    <div class="rt"><button class="ib press" data-a="back" aria-label="${_('back')}">${ic('chevron-left')}</button><div class="n"><b>${esc(T(t.tl))}</b><small>${chFull(i,t)}</small></div><button class="chip press" data-a="langs" aria-label="${_('inLang')}">${ic('languages')}${st.rl.toUpperCase()}</button><button class="ib press" data-a="set" aria-label="${_('set')}">${ic('settings-2')}</button></div>
    <div class="rf"><button class="ib press" data-a="read" data-v="${id}" data-i="${i-1}" ${i?'':'disabled'} aria-label="${chName(i-1,t)}">${ic('chevron-left')}</button><input id="sk" type="range" min="0" max="1000" value="0" aria-label="${_('prog')}">${pg?'':`<button class="ib press" data-a="auto" aria-label="${_('spd')}">${ic('play')}</button>`}<button class="ib press" data-a="read" data-v="${id}" data-i="${i+1}" ${nx?'':'disabled'} aria-label="${_('next')}">${ic('chevron-right')}</button></div></div>`;
  },
};
const bub = ([k,p,t]) => `<div class="bb b${k} ${p}" lang="${st.rl}">${esc(T(t))}</div>`;
const panel = ([n,b,ar],i) => { const d = DIM[n] || [16,9], f = (e,x) => b.filter(z => (z[0]=='x')==x && (x || z[1][0]==e)).map(bub).join(''); return `<div class="pn"><div class="tt">${f('t',false)}</div><div class="im" style="aspect-ratio:${ar||d[0]/d[1]}">${pic(n,'',i>3?'decoding="async"':'')}${f('',true)}</div><div class="tb2">${f('b',false)}</div></div>`; };
const results = () => { const s = q.trim().toLowerCase(), r = LIB.filter(t => (!gf || t.g.includes(gf)) && (!s || [...Object.values(t.tl), ...t.g.flatMap(g => GEN[g]||[g])].join(' ').toLowerCase().includes(s))); return r.length ? r.map(item).join('') : `<div class="emp">${mm()}<h2>${_('none')}</h2><p>${_('none2')}</p><button class="btn press" data-a="genre" data-v="" data-i="1">${_('reset')}</button></div>`; };

/* ---------- reader ---------- */
let raf = 0, auto = 0, lock = null;
const rs = () => $('.rs'), frac = () => { const e = rs(); if (!e) return 0; if (st.mode=='pages') return e.scrollLeft/Math.max(1, e.scrollWidth-e.clientWidth); const n = $('.end',e).offsetHeight; return Math.min(1, e.scrollTop/Math.max(1, e.scrollHeight-e.clientHeight-n*.55)); };
const seek = f => { const e = rs(); if (st.mode=='pages') { const n = e.scrollWidth-e.clientWidth, k = e.children.length-1; e.scrollLeft = Math.round(f*k)/k*n; } else e.scrollTop = f*(e.scrollHeight-e.clientHeight-$('.end',e).offsetHeight*.55); };
function enter(id,i) {
  const t = by(id), k = key(t,i); st.last = t.ch[i].k==null ? [id,i] : [id,i,t.ch[i].k]; keep(); const p = st.done[k] ? 0 : st.pos[k]||0; if (p) seek(p); prog();
  try { if (has('7.7')) tg.disableVerticalSwipes(); } catch(e){} try { navigator.wakeLock && navigator.wakeLock.request('screen').then(l => lock = l).catch(()=>{}); } catch(e){}
  const e = rs(); let y0 = 0; e.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(prog); const y = e.scrollTop; if (st.mode!='pages') { if (y-y0>30) { $('.rd').classList.add('h'); y0 = y; } else if (y<y0) y0 = y; } }, {passive:true});
  e.addEventListener('pointerdown', () => stopAuto(1), {passive:true});
  e.addEventListener('click', ev => { if (ev.target.closest('button')) return; const x = ev.clientX/innerWidth; if (st.mode=='pages' && (x<.28||x>.72)) { e.scrollBy({left:(x<.5?-1:1)*e.clientWidth, behavior:'smooth'}); return $('.rd').classList.add('h'); } if (justStopped) { justStopped = 0; return; } $('.rd').classList.toggle('h'); });
  if (!st.hint) { st.hint = 1; toast(_('hint')); }
}
function prog() { if (cur()[0]!='read') return; const f = Math.max(0,Math.min(1,frac())), [,id,i] = cur(), k = key(by(id),i); $('.pl').style.transform = `scaleX(${f})`; const s = $('#sk'); if (document.activeElement!=s || !s.matches(':active')) { s.value = f*1000; } s.style.setProperty('--p', s.value/10+'%'); if (f>.97) { if (!st.done[k]) { st.done[k] = 1; buzz('ok'); } } else st.pos[k] = +f.toFixed(3); lazy(); }
let lz; const lazy = () => { clearTimeout(lz); lz = setTimeout(keep, 400); };
const leave = () => { stopAuto(); keep(); try { if (has('7.7')) tg.enableVerticalSwipes(); lock && lock.release(); lock = null; } catch(e){} };
let justStopped = 0;
function stopAuto(tap) { if (!auto) return; cancelAnimationFrame(auto); auto = 0; justStopped = tap?1:0; const b = $('[data-a=auto]'); if (b) b.innerHTML = ic('play'); }
function startAuto() { const e = rs(); let y = e.scrollTop, l = 0; $('[data-a=auto]').innerHTML = ic('pause'); $('.rd').classList.add('h'); justStopped = 0; const f = n => { if (l) { y += (n-l)*[.03,.055,.1][st.spd-1]; e.scrollTop = y; } l = n; if (!rs() || e.scrollTop+e.clientHeight >= e.scrollHeight-2) return stopAuto(); auto = requestAnimationFrame(f); }; auto = requestAnimationFrame(f); }

/* ---------- sheets ---------- */
function setSheet() { const seg = (a,o,v) => `<div class="seg">${o.map(([k,n]) => `<button data-a="${a}" data-v="${k}" class="${k==v?'on':''}">${n}</button>`).join('')}</div>`;
  sheet(`<h2>${_('set')}</h2><div class="lab">${_('mode')}</div>${seg('mode',[['strip',_('strip')],['pages',_('pages')]],st.mode)}<div class="lab">${_('size')}</div>${seg('ts',[[.88,'A−'],[1,'A'],[1.15,'A+'],[1.3,'A++']],st.ts)}<div class="lab">${_('bg')}</div><div class="sw">${['#FFFFFF','#F0E4CB','#000000'].map((c,i) => `<button data-a="bg" data-v="${i}" class="${i==st.bg?'on':''}" style="background:${c}" aria-label="${_('bg')} ${i+1}"></button>`).join('')}</div><div class="lab">${_('bri')}</div><input id="bri" type="range" min="40" max="100" value="${st.bri}" style="--p:${(st.bri-40)/.6}%" aria-label="${_('bri')}"><div class="lab">${_('spd')}</div>${seg('spd',[[1,'1×'],[2,'2×'],[3,'3×']],st.spd)}`); }
const langSheet = () => sheet(`<h2>${_('inLang')}</h2><p class="nt">${_('pick2')}</p>${LANGS.map(l => `<button class="opt" data-a="rl" data-v="${l[0]}"><b style="font-weight:600">${l[1]}</b><span class="r" style="color:var(--ok)">${l[0]==st.rl?ic('check'):''}</span></button>`).join('')}`);
let want = null;
function paySheet(id,i) { want = [id,i]; const t = by(id), c = t.ch[i], need = c.p-bal(); buzz();
  sheet(`<div class="pay"><div class="big">${STAR}</div><h2>${_('pay1')}</h2><p class="sub">${esc(T(t.tl))}<br>${chFull(i,t)}<br>${_('bal')}: ${bal()} ${STAR}</p>${need>0 ? `<p style="font-weight:600;color:var(--hot)">${_('lack')} ${need} ${STAR}</p><button class="btn press" data-a="invite">${ic('gift')}${_('inv25')}</button><button class="btn g press" data-a="topup">${_('topup')}</button>` : `<button class="btn press" data-a="buy"><span>${_('payBtn')} ${c.p} ${STAR}</span></button><button class="btn g press" data-a="shut">${_('close')}</button>`}<p class="nt">${_('demo')}</p></div>`); }
function buy(b) { if (!want || b.disabled) return; const [id,i] = want, c = by(id).ch[i]; if (bal()<c.p) return; b.disabled = true; b.innerHTML = '<span class="spin"></span>';
  setTimeout(() => { st.own[key(by(id),i)] = 1; st.spent += c.p; keep(); buzz('ok'); if (!sheetOn()) return draw(1); const g = $('.pay .big'); g.classList.add('pop');
    for (let n=0;n<12;n++) { const s = document.createElement('div'); s.className = 'fly'; s.innerHTML = STAR; g.append(s); const a = n/12*6.283, r = 80+n%3*26; s.animate([{transform:'scale(.6)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(1) rotate(${n*40}deg)`,opacity:0}],{duration:650+n%4*90,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'}); }
    $('.pay h2').textContent = _('paid'); b.innerHTML = ic('lock-open'); want = null; setTimeout(() => { shut(); goRead(id,i); }, 850); }, 700); }
const topSheet = () => sheet(`<h2>${_('topT')}</h2><p class="nt">${_('bal')}: ${bal()} ${STAR}<br>${_('demo')}</p><div style="margin:10px 0 14px">${[25,50,100].map(n => `<button class="opt" data-a="add" data-v="${n}">${STAR}<b style="font-weight:650">+${n}</b><span class="r">${ic('chevron-right')}</span></button>`).join('')}</div><button class="btn press" data-a="invite">${ic('gift')}${_('inv25')}</button>`);
// Сервер бота добавляет ?r=... : тогда друга считает он (start). Без сервера ссылка сразу открывает мини-аппку (startapp).
const refLink = id => `https://t.me/${BOT}?${Q.has('r')?'start':'startapp'}=${id?'t_'+id+'_':'r'}${user.id||0}`;
const invSheet = () => sheet(`<div style="text-align:center"><div style="width:112px;margin:0 auto 12px">${mm()}</div><h2>${_('inv')}</h2><p class="nt">${_('inv2')}</p></div><div class="link"><span>${refLink().replace('https://','')}</span><button class="ib press" data-a="copy" aria-label="${_('copy')}">${ic('copy')}</button></div><button class="btn press" data-a="send">${ic('share-2')}${_('send')}</button><div class="opt" style="margin-top:8px">${_('friends')}<span class="r">${st.refs}</span></div>`);
const share = (link,text) => { const u = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`; inTg && has('6.1') ? tg.openTelegramLink(u) : window.open(u,'_blank','noopener'); };
const copyText = async s => { try { await navigator.clipboard.writeText(s); } catch(e) { const a = document.createElement('textarea'); a.value = s; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } buzz('ok'); toast(_('copied')); };

function goRead(id,i) { if (!by(id) || !by(id).ch[i]) return; if (!open(by(id),i)) return paySheet(id,i); if (sheetOn()) shut(); if (cur()[0]=='read') { leave(); stack.pop(); } if (cur()[0]!='title' || cur()[1]!=id) stack.push(['title',id]); go('read',id,i); }
const reread = () => { const f = frac(); draw(1); seek(f); $('.rd').classList.remove('h'); };
const A = {
  tab:v => { buzz('sel'); tab(v); }, title:v => { buzz(); go('title',v); }, back, shut, read:(v,i) => { buzz(); goRead(v,+i); },
  swap:v => { leave(); stack = [['home'],['title',v]]; draw(); },
  save:v => { const on = st.save.includes(v); st.save = on ? st.save.filter(x => x!=v) : [...st.save,v]; keep(); buzz('ok'); toast(_(on?'unsaved':'saved')); draw(1); },
  share:v => share(refLink(v), T(by(v).tl)+'. '+T(by(v).ds)), langs:langSheet, set:setSheet, topup:topSheet, invite:invSheet, buy:(v,i,b) => buy(b),
  add:v => { st.top += +v; keep(); buzz('ok'); toast(`+${v} ${_('star')}`); draw(1); want ? paySheet(...want) : shut(); },
  copy:() => copyText(refLink()), send:() => share(refLink(), _('invMsg')),
  genre:(v,i) => { gf = v; if (i) q = ''; buzz('sel'); draw(1); },
  rl:v => { st.rl = v; keep(); buzz('sel'); shut(); cur()[0]=='read' ? reread() : draw(1); },
  ui:v => { st.ui = v; keep(); buzz('sel'); draw(1); }, theme:v => { st.theme = v; keep(); theme(); draw(1); },
  mode:v => { const f = frac(); st.mode = v; keep(); stopAuto(); draw(1); seek(f); setSheet(); }, ts:v => { st.ts = +v; keep(); $('.rd').style.setProperty('--ts',v); setSheet(); },
  bg:v => { st.bg = +v; keep(); reread(); setSheet(); }, spd:v => { st.spd = +v; keep(); setSheet(); }, auto:() => auto ? stopAuto() : startAuto(),
  ob:v => { st.ui = st.rl = v; buzz('sel'); onboard(1); }, start:() => { keep(); const o = $('.ob'); o.classList.add('bye'); setTimeout(() => o.remove(), 280); draw(); deep(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v, b.dataset.i, b); else if (e.target.classList.contains('sc')) { want = null; shut(); } });
document.addEventListener('input', e => { const t = e.target; if (t.id=='q') { q = t.value; $('#res').innerHTML = results(); } if (t.id=='sk') { stopAuto(); t.style.setProperty('--p',t.value/10+'%'); seek(t.value/1000); } if (t.id=='bri') { st.bri = +t.value; t.style.setProperty('--p',(st.bri-40)/.6+'%'); $('.dim').style.opacity = (100-st.bri)/100; lazy(); } });
document.addEventListener('keydown', e => { if (e.key=='Escape') back(); if (cur()[0]=='read' && !sheetOn() && st.mode=='pages' && /^Arrow(Left|Right)$/.test(e.key) && e.target.type!='range') rs().scrollBy({left:(e.key=='ArrowLeft'?-1:1)*rs().clientWidth}); });

function onboard(re) { let o = $('.ob'); if (!o) { o = document.createElement('div'); o.className = 'ob'; document.body.append(o); }
  o.innerHTML = `${pic('welcome','wl')}<div class="stage"></div><h1>${_('hello')}</h1><p>${_('pick2')}</p><div class="lg">${LANGS.map(l => `<button class="press ${l[0]==st.rl?'on':''}" data-a="ob" data-v="${l[0]}" lang="${l[0]}">${l[1]}</button>`).join('')}</div><button class="btn press" data-a="start">${_('go')}</button>`; }
function deep() { const sp = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || '', m = /^t_([a-z0-9-]+)/.exec(sp), id = Q.get('t') || (m && m[1]); if (id && by(id)) go('title', id); }

// Закрытый раздел: адрес сервера (?c=) бот даёт только тем, у кого есть доступ, а сервер ещё раз проверяет подпись Telegram.
async function closed() {
  const c = Q.get('c') || cc; if (!inTg || !/^https:\/\//.test(c||'')) return;
  const a = new AbortController(), z = setTimeout(() => a.abort(), 3000);
  try { const r = await fetch(c+'/library', {method:'POST', body:tg.initData, signal:a.signal}); const n = r.status==403 ? null : c; if (n!=cc && has('6.9')) n ? tg.CloudStorage.setItem('closed', n) : tg.CloudStorage.removeItem('closed');
    if (r.ok) LIB.push(...(await r.json()).filter(t => t.id && t.ch && t.ch.length && !by(t.id)).map(t => ({...t, closed:1}))); } catch(e){} clearTimeout(z);
}

(async () => {
  try { if (tg) { tg.ready(); tg.expand(); if (has('6.1')) tg.BackButton.onClick(back); tg.onEvent('themeChanged', theme); } } catch(e){}
  await cloud0();
  for (const k of ['ui','rl','bl']) if (st[k] && !LANGS.some(l => l[0]==st[k])) st[k] = 'en'; // язык убран (японский): английский
  try { const x = await fetch('library.json', {cache:'no-cache'}).then(r => r.ok ? r.json() : []); if (Array.isArray(x)) LIB.unshift(...x.filter(t => t.id && t.ch && !by(t.id))); } catch(e){}
  await closed();
  st.refs = Math.max(st.refs, Math.min(9999, parseInt(Q.get('r'))||0)); theme();
  const first = !st.rl, g = [Q.get('l'), user.language_code, navigator.language].map(x => (x||'').slice(0,2)).find(x => LANGS.some(l => l[0]==x)) || 'ru';
  const bl = Q.get('l'); // язык, выбранный в чате бота: применяем, только когда он там сменился
  if (LANGS.some(l => l[0]==bl) && bl!=st.bl) { if (!first && st.bl) st.ui = st.rl = bl; st.bl = bl; if (!first) keep(); }
  if (first) { st.ui = st.rl = g; draw(); onboard(); } else { draw(); deep(); }
})();
