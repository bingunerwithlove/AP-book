'use strict';
/* Offline study book renderer. Content comes from content/chXX.js via BOOK.add(). Progress in localStorage. */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('apbook:' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('apbook:' + k, JSON.stringify(v)); } catch { /* private mode */ } }
};
const chapters = BOOK.chapters;
const sections = [];
chapters.forEach(ch => (ch.sections || []).forEach(s => { s.ch = ch; sections.push(s); }));
sections.sort((a, b) => a.idx - b.idx);
const byIdx = new Map(sections.map(s => [String(s.idx), s]));
let done = new Set(store.get('done', []));
const fmtTime = t => { t = Math.floor(t || 0); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return (h ? h + ':' : '') + String(m).padStart(h ? 2 : 1, '0') + ':' + String(s).padStart(2, '0'); };

/* ---------- theme & menu ---------- */
const applyTheme = t => { document.documentElement.dataset.theme = t; store.set('theme', t); };
applyTheme(store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('#themeBtn').onclick = () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
$('#menuBtn').onclick = () => document.body.classList.toggle('menu-open');
$('#menuVeil').onclick = () => document.body.classList.remove('menu-open');
const isPhone = () => matchMedia('(max-width:900px)').matches;
const applySize = n => { document.documentElement.dataset.size = n; store.set('size', n); };
applySize(store.get('size', 0));
$('#sizeBtn').onclick = () => applySize((+document.documentElement.dataset.size + 1) % 3);

/* ---------- table of contents ---------- */
function renderToc() {
  const open = new Set(store.get('tocOpen', [1]));
  $('#toc').innerHTML = chapters.map(ch => {
    const n = ch.sections.length, d = ch.sections.filter(s => done.has(s.idx)).length;
    return `<details data-ch="${ch.num}" ${open.has(ch.num) ? 'open' : ''}><summary>${ch.num ? 'Ch.' + ch.num : '▶'} ${esc(ch.title_vi)}<span class="cnt">${d}/${n}</span></summary>` +
      ch.sections.map(s => `<a href="#s-${s.idx}" data-idx="${s.idx}" class="${done.has(s.idx) ? 'done' : ''}"><span class="dot"></span><span>${esc(s.title_vi)}</span></a>`).join('') + '</details>';
  }).join('');
  $('#toc').querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => {
    const cur = new Set(store.get('tocOpen', [1])); const n = +d.dataset.ch;
    d.open ? cur.add(n) : cur.delete(n); store.set('tocOpen', [...cur]);
  }));
  const pct = sections.length ? Math.round(100 * sections.filter(s => done.has(s.idx)).length / sections.length) : 0;
  $('#progressText').textContent = pct + '%'; $('#progressBar').style.width = pct + '%';
}

/* ---------- video ---------- */
const video = $('#video');
// The missing-file error can fire before this script runs, so also check the element's state directly.
const videoMissing = () => !!video.error || video.networkState === 3; // 3 = NETWORK_NO_SOURCE
const showVideoNote = () => { if (videoMissing()) $('#videoNote').hidden = false; };
video.addEventListener('error', () => { $('#videoNote').hidden = false; });
showVideoNote(); document.addEventListener('click', e => { if (e.target.closest('#playBtn')) setTimeout(showVideoNote, 1200); });
function playAt(t, title) {
  // The published site ships without the video file, so open the original lecture at the same moment.
  if (location.hostname.endsWith('github.io') || videoMissing()) { window.open('https://www.youtube.com/watch?v=iKQF411Hr70&t=' + Math.floor(t || 0) + 's', '_blank', 'noopener'); return; }
  $('#videoDock').hidden = false; $('#videoTitle').textContent = '▶ ' + fmtTime(t) + ' · ' + title;
  const go = () => { video.currentTime = t; video.play().catch(() => {}); };
  video.readyState >= 1 ? go() : video.addEventListener('loadedmetadata', go, { once: true });
}
$('#videoClose').onclick = () => { video.pause(); $('#videoDock').hidden = true; };

/* ---------- lightbox ---------- */
document.addEventListener('click', e => {
  const fig = e.target.closest('.gallery figure');
  if (fig) { const lb = $('#lightbox'); lb.querySelector('img').src = fig.querySelector('img').src; lb.querySelector('p').textContent = fig.querySelector('figcaption')?.textContent || ''; lb.querySelector('.zoom').classList.remove('big'); lb.hidden = false; }
});
$('#lightbox').onclick = e => {
  // On a phone, tapping the slide zooms it; tapping anywhere else closes it.
  if (e.target.matches('img') && isPhone()) { const z = $('#lightbox .zoom'); z.classList.toggle('big'); return; }
  $('#lightbox').hidden = true;
};
document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('#lightbox').hidden = true; document.body.classList.remove('menu-open'); } });

/* ---------- quiz widgets ---------- */
function quizHtml(q, id) {
  return `<div class="quiz" data-id="${esc(id)}" data-answer="${q.answer}"><div lang="ja" class="quiz-q">${q.q}</div><div class="choices">` +
    q.choices.map((c, i) => `<button lang="ja" class="choice" data-i="${i}"><b>${kana[i]}</b>　 ${c}</button>`).join('') +
    `</div><div class="explain" role="status"><b>Đáp án ${kana[q.answer]} · </b>${q.explain || ''}</div></div>`;
}
document.addEventListener('click', e => {
  const btn = e.target.closest('.choice'); if (!btn) return;
  const box = btn.closest('.quiz'); if (box.classList.contains('answered')) return;
  const ok = +btn.dataset.i === +box.dataset.answer;
  box.classList.add('answered'); btn.classList.add(ok ? 'correct' : 'wrong');
  box.querySelector(`.choice[data-i="${box.dataset.answer}"]`).classList.add('correct');
  record(box.dataset.id,ok);
  box.querySelectorAll('.choice').forEach(x=>x.disabled=true);
  box.querySelector('.explain').insertAdjacentHTML('beforeend','<div class="actions"><button class="btn redoJP">Làm lại</button>'+star(box.dataset.id)+'</div>');
});
document.addEventListener('click',e=>{const b=e.target.closest('.redoJP');if(!b)return;const box=b.closest('.quiz');box.outerHTML=quizHtml(lookup.get(box.dataset.id).q,box.dataset.id)});
document.addEventListener('click', e => { const r = e.target.closest('.reveal > .btn'); if (r) r.parentElement.classList.toggle('open'); });

/* ---------- pages ---------- */
function setActive(hash) {
  document.querySelectorAll('#toc a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === hash));
  document.querySelectorAll('.modes a,#tabbar a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === hash));
}
function sectionPage(s) {
  const i = sections.indexOf(s), prev = sections[i - 1], next = sections[i + 1];
  store.set('last', s.idx);
  const terms = (s.terms || []).length ? `<h2>Thuật ngữ cần nhớ</h2><table class="terms"><thead><tr><th>日本語</th><th>Tiếng Việt</th><th>Giải thích</th></tr></thead><tbody>${s.terms.map(t => `<tr><td>${esc(t[0])}${t[1] ? `<br><small class="muted">${esc(t[1])}</small>` : ''}</td><td>${esc(t[2])}</td><td>${esc(t[3] || '')}</td></tr>`).join('')}</tbody></table>` : '';
  const imgs = (s.images || []).length ? `<h2>Slide trong bài giảng</h2><div class="gallery">${s.images.map(im => `<figure><img loading="lazy" src="${esc(im.src)}" alt="${esc(im.caption)}"><figcaption>${esc(im.caption)}</figcaption></figure>`).join('')}</div>` : '';
  const key = (s.key || []).length ? `<div class="box key"><h3>✅ Điểm cần nhớ</h3><ul>${s.key.map(k => `<li>${k}</li>`).join('')}</ul></div>` : '';
  const traps = (s.traps || []).length ? `<div class="box trap"><h3>⚠️ Bẫy hay gặp trong đề (ひっかけ)</h3><ul>${s.traps.map(k => `<li>${k}</li>`).join('')}</ul></div>` : '';
  const ex = s.example ? `<div class="box example"><h3>演習 · Bài tập mẫu</h3><div lang="ja" class="jpstem">${s.example.q}</div>${[102,115].includes(s.idx)?'<textarea class="jpessay" maxlength="30" lang="ja" placeholder="30字以内で入力してください"></textarea><small id="jpcount"></small>':''}<div class="reveal"><button class="btn">Xem lời giải</button><div class="answer">${s.example.a}</div></div></div>` : '';
  const quiz = (s.quiz || []).length ? `<h2>確認問題 · Tự kiểm tra</h2><div class="card">${s.quiz.map((q, k) => quizHtml(q, s.idx + ':' + k)).join('')}</div>` : '';
  const intro = s.ch.sections[0] === s && s.ch.intro ? `<details class="box intro" ${isPhone() ? '' : 'open'}><summary>📘 ${s.ch.num ? 'Chương ' + s.ch.num : 'Mở đầu'}: ${esc(s.ch.title_vi)} <span class="muted">${esc(s.ch.title_ja)}</span></summary>${s.ch.intro}</details>` : '';
  return `<div class="crumb">${s.ch.num ? 'Chương ' + s.ch.num + ' · ' : ''}${esc(s.ch.title_vi)}</div>${intro}
  <h1>${esc(s.title_vi)}<small>${esc(s.title_ja)}</small></h1>
  <div class="actions"><button class="btn primary" id="playBtn">▶ Xem đoạn video (${fmtTime(s.t)})</button>
  <button class="btn ${done.has(s.idx) ? 'done' : ''}" id="doneBtn">${done.has(s.idx) ? '✓ Đã học xong' : 'Đánh dấu đã học'}</button></div>
  <div class="body">${s.body || ''}</div>${key}${imgs}${terms}${traps}${ex}${quiz}
  <button class="btn primary" id="finishBtn">${done.has(s.idx) ? '' : '✓ Đã học xong · '}${next ? 'Bài tiếp theo →' : 'Về trang chủ'}</button>
  <div class="nav-bottom">${prev ? `<a href="#s-${prev.idx}"><small>← Bài trước</small>${esc(prev.title_vi)}</a>` : '<span></span>'}${next ? `<a class="next" href="#s-${next.idx}"><small>Bài sau →</small>${esc(next.title_vi)}</a>` : ''}</div>`;
}
function allTerms() {
  const out = [];
  sections.forEach(s => (s.terms || []).forEach(t => out.push({ ja: t[0], kana: t[1], vi: t[2], ex: t[3] || '', s })));
  return out;
}
function glossary(q) {
  const list = allTerms().filter(t => !q || (t.ja + t.kana + t.vi + t.ex).toLowerCase().includes(q.toLowerCase()));
  return `<h1>Từ điển thuật ngữ<small>${list.length} thuật ngữ · gõ vào ô tìm kiếm để lọc</small></h1>
  <input id="gq" type="search" placeholder="Lọc thuật ngữ…" value="${esc(q || '')}" style="width:100%;padding:9px 12px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:inherit">
  <table class="terms"><thead><tr><th>日本語</th><th>Tiếng Việt</th><th>Giải thích</th><th>Bài</th></tr></thead><tbody>${list.map(t => `<tr><td>${esc(t.ja)}${t.kana ? `<br><small class="muted">${esc(t.kana)}</small>` : ''}</td><td>${esc(t.vi)}</td><td>${esc(t.ex)}</td><td><a href="#s-${t.s.idx}">${esc(t.s.title_vi)}</a></td></tr>`).join('')}</tbody></table>`;
}
let deck = [], cardPos = 0, flipped = false;
function cards() {
  if (!deck.length) { deck = allTerms(); for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; } cardPos = 0; }
  const c = deck[cardPos % deck.length]; if (!c) return '<h1>Flashcard</h1><p>Chưa có thuật ngữ.</p>';
  return `<h1>Flashcard thuật ngữ<small>Thẻ ${cardPos % deck.length + 1}/${deck.length} · bấm thẻ để lật · vuốt hoặc phím ← → để chuyển</small></h1>
  <div class="card flash" id="flash">${flipped ? `<div class="vi"><b>${esc(c.vi)}</b></div><p>${esc(c.ex)}</p><a href="#s-${c.s.idx}">→ ${esc(c.s.title_vi)}</a>` : `<div class="ja">${esc(c.ja)}</div><div class="muted">${esc(c.kana || '')}</div><p class="muted">Nghĩa là gì?</p>`}</div>
  <div class="actions cardBtns"><button class="btn" id="prevCard">← Trước</button><button class="btn primary" id="flipCard">Lật thẻ</button><button class="btn" id="nextCard">Sau →</button><button class="btn" id="shuffle">Xáo lại</button></div>`;
}
// Offline Japanese practice. All ids match the book's existing section and question numbers.
const kana='アイウエオ';
const bank=sections.flatMap(s=>s.quiz.map((q,k)=>({id:s.idx+':'+k,q,s})));
const lookup=new Map(bank.map(row=>[row.id,row]));
let session=store.get('practice-v2',null),marks=store.get('stars',{}),historyJP=store.get('records',{}),ticker;
let setup=store.get('settings',{chapter:'all',group:'all',size:15,clock:0});
if(session&&!session.ids.every(id=>lookup.has(id)))session=null;
const latest=()=>store.get('quiz',{});
function record(id,good){
 const last=latest();last[id]=good;store.set('quiz',last);
 const record=historyJP[id]||{hits:0,tries:0};
 record.tries++;record.hits=good?record.hits+1:0;
 record.next=Date.now()+[0,1,3,7,14,30][Math.min(5,record.hits)]*86400000;
 historyJP[id]=record;store.set('records',historyJP);
}
function pool(group=setup.group,chapter=setup.chapter){
 const last=latest();return bank.filter(({id,s})=>(chapter==='all'||s.ch.num===Number(chapter))&&
 ({all:true,wrong:last[id]===false,fresh:last[id]===undefined,star:!!marks[id],due:last[id]===false||historyJP[id]?.next<=Date.now()})[group])
}
const currentCounts=()=>{const a=latest();return [bank.filter(r=>a[r.id]===true).length,pool('wrong','all').length,pool('fresh','all').length]};
function home(){
 const [right,wrong,fresh]=currentCounts(),seen=sections.filter(s=>done.has(s.idx)).length;
 const last=byIdx.get(String(store.get('last',-1)));
 return `<div class="aphero"><div><div class="kicker" lang="ja">応用情報技術者試験</div><h1>Sổ tay ôn thi AP</h1><p>Đọc đề tiếng Nhật, hiểu cách giải bằng tiếng Việt. Học theo 12 chương hoặc luyện lại phần bạn hay nhầm.</p><div class="actions"><a class="btn primary" href="#s-${last?.idx??0}">${last?'Học tiếp bài đang đọc':'Bắt đầu học'}</a><a class="btn" href="#quiz">Luyện đề tiếng Nhật</a></div></div><img src="on-nhanh/cover.svg" alt=""></div>
 <div class="tiles"><a href="#quiz"><strong>${right} / ${bank.length}</strong> Câu trả lời đúng</a><a href="#wrong"><strong>${wrong}</strong> Câu cần làm lại</a><a href="#due"><strong>${pool('due','all').length}</strong> Đến hạn ôn</a><a href="#cards"><strong>${allTerms().length}</strong> Thẻ thuật ngữ</a></div>
 <div class="heading"><h2>Chương trình học</h2><span class="muted">${seen} / ${sections.length} mục đã học</span></div>
 <div class="chapters">${chapters.map(ch=>{
 const items=ch.sections,n=items.length,d=items.filter(s=>done.has(s.idx)).length,next=items.find(s=>!done.has(s.idx))||items[0];
 return `<a href="#s-${next.idx}"><div class="card"><div class="num">${ch.num?'CHƯƠNG '+String(ch.num).padStart(2,'0'):'MỞ ĐẦU'}</div><b>${esc(ch.title_vi)}</b><div lang="ja" class="muted">${esc(ch.title_ja)}</div><div class="muted">${d} / ${n} mục</div><div class="meter"><i style="width:${100*d/n}%"></i></div></div></a>`}).join('')}</div><p class="muted">Bài luyện tự biên soạn theo video của ずんだ解説チャンネル. Các mốc thời gian trong bài học dùng để thực hành theo bộ đề mà video phân tích.</p>`
}
function opts(items,value){return items.map(([k,v])=>`<option value="${k}" ${String(value)===String(k)?'selected':''}>${esc(v)}</option>`).join('')}
function landing(){
 if(session?.deadline&&!session.finished&&session.deadline<=Date.now())finish();const [r,w,f]=currentCounts();
 const remaining=pool().length;
 return `<div class="kicker" lang="ja">問題演習　/　全${bank.length}問</div><h1>Luyện đề tiếng Nhật</h1>
 <p class="muted">${r} câu đúng　·　${w} câu sai　·　${f} câu chưa làm</p>
 ${session?`<div class="continue"><div><b>${session.finished?'Kết quả gần nhất':'Bài đang làm'}</b>　${Object.keys(session.picks).length}/${session.ids.length} câu đã chọn</div><button class="btn" data-act="resume">${session.finished?'Xem kết quả':'Làm tiếp'}</button></div>`:''}
 <section class="card settings"><h2>Tạo lượt luyện</h2><div class="grid2">
 <label>Chọn chương<select id="chapter">${opts([['all','Toàn bộ sách'],...chapters.map(c=>[c.num,(c.num?c.num+'. ':'')+c.title_vi])],setup.chapter)}</select></label>
 <label>Nhóm câu hỏi<select id="group">${opts([['all','Tất cả'],['wrong','Đã làm sai'],['fresh','Chưa làm'],['due','Đến hạn ôn'],['star','Đã đánh dấu']],setup.group)}</select></label>
 <label>Số câu<select id="size">${opts([5,10,15,30,50,80,216].map(x=>[x,x===216?'Toàn bộ nhóm':x+' câu']),setup.size)}</select></label>
 <label>Chế độ<select id="clock">${opts([[0,'Học từng câu · Giải ngay'],[60,'Thi nhanh · 60 giây/câu'],[112.5,'Thi thử · 150 phút/80 câu']],setup.clock)}</select></label></div>
 <div class="heading"><span class="muted" id="amount">${remaining} câu phù hợp</span><button class="btn primary" data-act="start" ${remaining?'':'disabled'}>Bắt đầu</button></div>
 <p id="configNote" class="muted"></p></section>
 <div class="card"><div class="kicker">CÁCH ĐỌC ĐỀ</div><div class="hints"><div><b lang="ja">適切なもの</b> Chọn phương án phù hợp.</div><div><b lang="ja">誤っているもの</b> Tìm phát biểu sai.</div><div><b lang="ja">最も近いもの</b> Tính rồi chọn giá trị gần nhất.</div><div><b lang="ja">含まれないもの</b> Tìm phương án nằm ngoài nhóm.</div></div></div>
 <p class="muted">Câu sai được đưa vào nhóm cần ôn ngay. Sau mỗi lần đúng liên tiếp, câu đó được hẹn lại sau 1, 3, 7, 14 rồi 30 ngày. Dữ liệu lưu trong trình duyệt này.</p>`
}
function config(){
 const a=$('#amount');if(!a)return;
 const count=pool().length,n=Math.min(setup.size,count);
 a.textContent=count?'Sẽ lấy '+n+' trong '+count+' câu'+(+setup.clock?' · '+fmtTime(n*Number(setup.clock)):''):'Chưa có câu phù hợp. Hãy chọn nhóm khác.';
 $('[data-act=start]').disabled=!count;
 $('#configNote').textContent=+setup.clock?'Đồng hồ chạy cho cả lượt, kể cả khi đóng trang. Có thể đổi đáp án trước khi nộp.':'Chọn đáp án để xem giải thích tiếng Việt ngay. Không giới hạn thời gian.';
}
function keep(){store.set('practice-v2',session)}
function begin(rows){
 const ids=rows.map(x=>x.id);if(!ids.length)return;
 for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 ids.splice(+setup.size);
 session={ids,pos:0,picks:{},deadline:+setup.clock?Date.now()+ids.length*(+setup.clock)*1000:0,finished:false};
 keep();showRun();
}
function showRun(){if(location.hash==='#run')route();else location.hash='run'}
function finish(){
 if(!session||session.finished)return;
 for(let id of session.ids){if(session.deadline||session.picks[id]===undefined)record(id,session.picks[id]===lookup.get(id).q.answer)}
 session.finished=true;keep();clearInterval(ticker)
}
function countdown(){
 if(!session?.deadline||session.finished)return;
 const t=Math.ceil((session.deadline-Date.now())/1000);
 if(t<=0){finish();if(location.hash==='#run')route();return}
 const el=$('#timer');if(el){el.textContent=fmtTime(t);el.classList.toggle('urgent',t<61)}
}
function star(id){return `<button class="btn star" aria-pressed="${!!marks[id]}" data-act="star" data-key="${id}">${marks[id]?'★ Đã lưu':'☆ Đánh dấu'}</button>`}
function explanation(q,pick){
 const ok=q.answer===pick;
 return `<div class="answerJP ${ok?'pass':'fail'}" role="status"><b>${ok?'Chính xác':pick===undefined?'Chưa trả lời':'Chưa đúng'} · Đáp án ${kana[q.answer]}</b><div>${q.explain}</div></div>`
}
function sessionView(){
 if(!session)return landing();
 if(session.deadline&&session.deadline<=Date.now())finish();
 if(session.finished)return results();
 let {ids,pos,picks,deadline}=session,id=ids[pos],{q,s}=lookup.get(id),pick=picks[id],answered=pick!==undefined,locked=!deadline&&answered;
 return `<div class="heading"><div class="kicker">${deadline?'THI THỬ':'TỰ LUYỆN'}　/　${Object.keys(picks).length} ĐÃ CHỌN</div>${deadline?'<b id="timer"></b>':'<a href="#quiz">Tạm dừng</a>'}</div>
 <div class="steps">${ids.map((k,i)=>`<button data-act="jump" data-n="${i}" aria-label="Câu ${i+1}" class="${i===pos?'here ':''}${picks[k]!==undefined?deadline?'filled':picks[k]===lookup.get(k).q.answer?'hit':'miss':''}">${i+1}${marks[k]?'★':''}</button>`).join('')}</div>
 <section class="card exam"><div class="heading"><h2 lang="ja">問${pos+1} <small> / ${ids.length}</small></h2>${star(id)}</div>
 <div class="jpstem" lang="ja">${q.q}</div>
 <div class="choices">${q.choices.map((o,i)=>`<button lang="ja" class="pick ${locked&&i===q.answer?'hit':pick===i?(locked?'miss':'filled'):''}" data-act="pick" data-n="${i}" aria-pressed="${i===pick}" ${locked?'disabled':''}><b>${kana[i]}</b><span>${o}</span></button>`).join('')}</div>
 ${locked?explanation(q,pick)+`<a class="return" href="#s-${s.idx}">Đọc lại · ${esc(s.title_vi)}</a>`:''}
 <div class="heading bottom"><button class="btn" data-act="prev" ${pos?'':'disabled'}>Câu trước</button><button class="btn" data-act="submit">Nộp bài</button>${pos<ids.length-1?'<button class="btn primary" data-act="next">Câu tiếp</button>':(ids.length>Object.keys(picks).length?'<button class="btn primary" data-act="blank">Tìm câu trống</button>':'')}</div></section>
 <p class="muted"><span class="keyHint">Dùng phím 1–4 để chọn đáp án, phím trái và phải để chuyển câu. </span>${deadline?'Lời giải mở sau khi nộp.':'Đánh dấu những câu cần ôn kỹ hơn.'}</p>`
}
function results(){
 const {ids,picks}=session,wrong=ids.filter(k=>picks[k]!==lookup.get(k).q.answer),n=ids.length-wrong.length;
 return `<div class="kicker">KẾT QUẢ LUYỆN TẬP</div><h1>Đúng ${n} / ${ids.length} câu · ${Math.round(100*n/ids.length)}%</h1>
 <p>${wrong.length} câu cần xem lại, trong đó ${ids.length-Object.keys(picks).length} câu chưa trả lời.</p>
 <div class="actions">${wrong.length?'<button class="btn primary" data-act="again">Làm lại câu sai và bỏ trống</button>':''}<a class="btn" href="#quiz">Tạo lượt mới</a></div>
 ${ids.map((k,j)=>{const {q,s}=lookup.get(k);return `<details class="card detailJP" ${wrong.includes(k)?'open':''}><summary><b>${wrong.includes(k)?'Cần ôn':'Đúng'} · 問${j+1}</b>　${esc(s.title_vi)}</summary><div class="jpstem" lang="ja">${q.q}</div>${q.choices.map((o,i)=>`<div lang="ja" class="lineJP ${i===q.answer?'hit':i===picks[k]?'miss':''}">${kana[i]}　${o} ${i===picks[k]?'（選択）':''}</div>`).join('')}${explanation(q,picks[k])}<div class="heading"><a href="#s-${s.idx}">Đọc lại bài</a>${star(k)}</div></details>`}).join('')}`
}
document.addEventListener('change',event=>{
 if(!['chapter','size','clock','group'].includes(event.target.id))return;
 setup[event.target.id]=event.target.value;store.set('settings',setup);config()
});
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-act]');if(!b)return;
 const {act,key,n}=b.dataset;
 if(act==='star'){marks[key]=!marks[key];store.set('stars',marks);b.outerHTML=star(key);return}
 if(act==='resume'){showRun();return}
 if(act==='start'){
 if(session&&!session.finished&&!confirm('Bắt đầu lượt mới sẽ thay thế lượt đang làm. Tiếp tục?'))return;
 begin(pool());return
 }
 if(!session)return;
 if(act==='again'){const misses=session.ids.filter(k=>session.picks[k]!==lookup.get(k).q.answer);const prior=setup;setup={...setup,size:misses.length,clock:0};begin(misses.map(k=>lookup.get(k)));setup=prior;return}
 if(session.finished)return;
 if(session.deadline&&Date.now()>=session.deadline){finish();route();return}
 const id=session.ids[session.pos];
 if(act==='pick'){
 if(!session.deadline&&session.picks[id]!==undefined)return;
 session.picks[id]=+n;if(!session.deadline)record(id,+n===lookup.get(id).q.answer)
 }else if(act==='jump')session.pos=+n;
 else if(act==='next'||act==='prev')session.pos+=act==='next'?1:-1;
 else if(act==='blank'){const blank=session.ids.findIndex(k=>session.picks[k]===undefined);if(blank<0){finish()}else session.pos=blank}
 else if(act==='submit'){
 let missing=session.ids.length-Object.keys(session.picks).length;
 if(missing&&!confirm('Còn '+missing+' câu chưa trả lời. Bạn muốn nộp ngay?'))return;
 finish()
 }
 keep();const before=window.scrollY;route();if(act==='pick'){window.scrollTo(0,before);if(isPhone())$('.exam .answerJP')?.scrollIntoView({block:'nearest'})}
});
document.addEventListener('keydown',e=>{
 if(location.hash!=='#run'||!session||session.finished||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea,select'))return;
 let btn;if(/^[1-4]$/.test(e.key))btn=document.querySelectorAll('.pick')[+e.key-1];
 if(e.key==='ArrowLeft')btn=$('[data-act=prev]');if(e.key==='ArrowRight')btn=$('[data-act=next]');
 if(btn){e.preventDefault();btn.click()}
});
function searchPage(q) {
  const ql = q.toLowerCase(), strip = h => h.replace(/<[^>]+>/g, ' ');
  const hits = sections.filter(s => (s.title_vi + s.title_ja + s.quiz.map(q=>q.q+' '+q.choices.join(' ')).join(' ') + strip(s.body || '') + (s.terms || []).flat().join(' ') + (s.key || []).join(' ')).toLowerCase().includes(ql));
  return `<h1>Kết quả tìm “${esc(q)}”<small>${hits.length} bài</small></h1>` + hits.map(s => {
    const text = strip(s.body || ''); const p = text.toLowerCase().indexOf(ql);
    const snip = p >= 0 ? esc(text.slice(Math.max(0, p - 60), p + 120)).replace(new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`) : '';
    return `<a href="#s-${s.idx}" style="text-decoration:none;color:inherit"><div class="card hit"><b>${esc(s.title_vi)}</b> <span class="muted">${esc(s.title_ja)}</span><div class="muted">${snip}</div></div></a>`;
  }).join('');
}

/* ---------- router ---------- */
function route() {
  clearInterval(ticker);
  const h = location.hash || '#home'; const main = $('#main');
  document.body.classList.remove('menu-open');
  if (h.startsWith('#s-') && byIdx.get(h.slice(3))) {
    const s = byIdx.get(h.slice(3)); main.innerHTML = sectionPage(s);
    const essay=$('.jpessay');if(essay){essay.value=store.get('writing-'+s.idx,'');essay.oninput=()=>{store.set('writing-'+s.idx,essay.value);$('#jpcount').textContent=Array.from(essay.value).length+' / 30 ký tự'};essay.oninput()}
    $('#playBtn').onclick = () => playAt(s.t, s.title_vi);
    $('#finishBtn').onclick = () => { done.add(s.idx); store.set('done', [...done]); const next = sections[sections.indexOf(s) + 1]; location.hash = next ? 's-' + next.idx : 'home'; };
    $('#doneBtn').onclick = () => { done.has(s.idx) ? done.delete(s.idx) : done.add(s.idx); store.set('done', [...done]); renderToc(); route(); };
    const d = document.querySelector(`#toc details[data-ch="${s.ch.num}"]`); if (d && !d.open) d.open = true;
  } else if (h === '#glossary') {
    const filter = e => { const v = e.target.value; main.innerHTML = glossary(v); const g = $('#gq'); g.focus(); g.setSelectionRange(v.length, v.length); g.oninput = filter; };
    main.innerHTML = glossary(''); $('#gq').oninput = filter;
  } else if (h === '#cards') {
    const draw = () => { main.innerHTML = cards(); $('#flash').onclick = $('#flipCard').onclick = () => { flipped = !flipped; draw(); };
      $('#nextCard').onclick = () => { cardPos++; flipped = false; draw(); }; $('#prevCard').onclick = () => { cardPos = (cardPos - 1 + deck.length) % deck.length; flipped = false; draw(); };
      $('#shuffle').onclick = () => { deck = []; flipped = false; draw(); }; };
    draw();
  } else if (['#quiz','#wrong','#due'].includes(h)) {
    if(h!=='#quiz')setup={...setup,chapter:'all',group:h.slice(1)};
    main.innerHTML=landing();config();
  } else if (h==='#run'){
    main.innerHTML=sessionView();config();const here=$('.steps .here');if(here){const row=here.parentElement;row.scrollLeft=here.offsetLeft-row.offsetLeft-row.clientWidth/2+here.offsetWidth/2}if(session?.deadline&&!session.finished){countdown();ticker=setInterval(countdown,500)}

  } else if (h.startsWith('#find=')) {
    main.innerHTML = searchPage(decodeURIComponent(h.slice(6)));
  } else { main.innerHTML = home(); }
  renderToc(); setActive(['#run','#due','#wrong'].includes(h)?'#quiz':h); window.scrollTo(0, 0); main.focus({ preventScroll: true });
}
document.addEventListener('keydown', e => {
  if (location.hash !== '#cards' || e.target.matches('input,textarea')) return;
  if (e.key === 'ArrowRight') $('#nextCard')?.click(); if (e.key === 'ArrowLeft') $('#prevCard')?.click(); if (e.key === ' ') { e.preventDefault(); $('#flipCard')?.click(); }
});
// Swipe a flashcard sideways to change card.
let touch = null;
document.addEventListener('touchstart', e => { touch = e.touches.length === 1 && e.target.closest('#flash') ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
document.addEventListener('touchend', e => {
  if (!touch) return; const dx = e.changedTouches[0].clientX - touch.x, dy = e.changedTouches[0].clientY - touch.y; touch = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) $(dx < 0 ? '#nextCard' : '#prevCard')?.click();
}, { passive: true });
let searchTimer;
$('#search').addEventListener('input', e => { clearTimeout(searchTimer); const v = e.target.value.trim(); searchTimer = setTimeout(() => { if(v.length>=1)location.hash='#find='+encodeURIComponent(v);else if(location.hash.startsWith('#find='))location.hash='home'; }, 350); });
window.addEventListener('hashchange', route);
route();
