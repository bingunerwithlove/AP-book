"use strict";
const $=id=>document.getElementById(id), root=$("main"),pop=$("pop");
const paths={menu:'M3 6h18M3 12h18M3 18h18',search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',read:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',review:'M3 5v6h6M4 10a8.5 8.5 0 1 1 1 7M12 8v4l3 2',saved:'M6 3h12v18l-6-4-6 4z',close:'M5 5l14 14M5 19L19 5',check:'M4 12l5 5L20 6',down:'M6 9l6 6 6-6',play:'M8 4l12 8-12 8z',zoom:'M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5',note:'M4 4h16v12l-4 4H4zM8 9h8M8 13h5',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',pic:'M3 4h18v16H3zM3 16l6-6 5 5 3-3 4 4M15 8h.01',home:'M3 11l9-8 9 8M5 10v11h5v-7h4v7h5V10'};
const icon=(k,fill=false)=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num=i=>String(i).padStart(2,'0'),time=a=>(a>=3600?Math.floor(a/3600)+':':'')+num(Math.floor(a/60)%60)+':'+num(a%60);
const key='APstudy-iKQF411Hr70-v1';
let state={done:{},saved:{},answers:{},notes:{},last:0};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{$('score').textContent='Chỉ lưu phiên này'}}
if(!state.langJP){
 const old=[["Nối cơ chế với tác động trong tình huống","Chỉ học tên tiếng Anh","Chép lại đề"],["11110100","11110011","00001100"],["16 ms","12 ms","8 ms"],["50%","80%","62,5%"],["12","−12","3"],["26","24","102"],["2","1","3"],["99,5%","85,5%","92,5%"],["1.920.000","960.000","15.360.000"],["2NF","3NF mới cần","Không cần tách"],["2","3","4"],["REDO","UNDO","Hủy commit"],["192.168.1.160","192.168.1.128","192.168.1.174"],["2,5 giây","2 giây","0,3125 giây"],["Tính toàn vẹn","Tính sẵn sàng","Khả năng mở rộng"],["Khóa công khai đã xác thực của Lan","Khóa riêng của Lan","Khóa công khai của Minh"],["SPF","DKIM","HTTPS"],["SBOM","CVSS","CWE"],["Sequence","Class","E-R"],["6","30","2"],["Retrospective","Sprint Review","Họp nghiệm thu"],["Chậm nhưng hiệu quả chi phí tốt","Nhanh và vượt chi","Chậm và vượt chi"],["RPO","RTO","RLO"],["Đơn vị được kiểm toán","Kiểm toán viên độc lập","Người bất kỳ đã phỏng vấn"],["0","10","100"],["Phát triển thị trường","Thâm nhập thị trường","Đa dạng hóa"],["400","1.200","375"],["Ai tạo và điều khoản chuyển giao","Giá máy chủ","Ngôn ngữ lập trình"],["Kết quả muốn đạt","Tên công cụ","Hiện tượng đã xảy ra"],["Giờ phê duyệt với log cấp quyền","Tên người đăng nhập cuối","Số lượng nhân viên"],["Nhân viên nhận thấy hành vi có thể bị phát hiện","Vì mạng tự động ngừng hoạt động","Vì log thay cho kiểm soát truy cập"],["2","1","3"],["4","1,6","2,5"],["12 phút","20 phút","2 giờ"],["Thông tin hợp lệ không tạo lần sai","Mật khẩu dài luôn sai","Vì có salt riêng"],["Ngăn một người tự tạo và duyệt giao dịch sai","Chia hai vai trò cho hai người","Bật chức năng duyệt"],["27,4","30","25"]];
 for(const [i,v] of Object.entries(state.answers)){const n=old[i]?.indexOf(v);if(n>=0)state.answers[i]=units[i][['ok','b','d'][n]]}
 state.langJP=true;save()
}
const chap=units.filter(u=>u.name).map(u=>u.name);
units.forEach((u,i)=>{u.end=units[i+1]?.start??sections.length;u.id=i;u.order=units.slice(0,i).filter(x=>x.c===u.c).length+1;u.list=sections.slice(u.start,u.end);u.list.forEach((s,k)=>{s.i=k+u.start;s.unit=i})});
let page=state.last,mode='read',openChap=units[page].c,filter='all';
const toggleMenu=()=>document.body.classList.toggle('openMenu');
$('menu').onclick=toggleMenu;$('veil').onclick=toggleMenu;
for(const k of ['menu','close','read','review','saved','search'])$(k).innerHTML=icon(k)+({read:'<span>Bài học</span>',review:'<span>Ôn tập</span>',saved:'<span>Đã lưu</span>',search:'<span>Tìm bài, thuật ngữ Nhật…</span><kbd>/</kbd>'}[k]||'');
$('logo').onclick=()=>go(0);$('close').onclick=()=>pop.close();
$('read').onclick=()=>go(page);$('review').onclick=()=>go('review');$('saved').onclick=()=>go('saved');
function sidebar(){
 let n=Object.keys(state.done).length;
 $('score').textContent=n+' / '+units.length+' bài';$('progress').value=n;
 $('contents').innerHTML=chap.map((name,c)=>{
 let group=units.filter(u=>u.c===c),expanded=c===openChap;
 return '<button class="chapter '+(units[page].c===c&&mode==='read'?'current':'')+'" aria-expanded="'+expanded+'" data-ch="'+c+'"><b>'+(c?num(c):icon('home'))+'</b><span>'+name+'</span>'+(c?icon('down'):'')+'</button>'+(expanded&&c?'<div class="sub">'+group.map(u=>'<button class="'+(mode==='read'&&u.id===page?'active':'')+'" data-go="'+u.id+'">'+(state.done[u.id]?icon('check'):'<i></i>')+u.t+'</button>').join('')+'</div>':'')
 }).join('');
 for(let m of ['read','saved','review'])$(m).classList.toggle('selected',mode===m);
}
function go(target,anchor){
 const hash=typeof target==='number'?'bai-'+target+(anchor!=null?'-'+anchor:''):target;
 if(location.hash==='#'+hash)route();else location.hash=hash;
}
function route(){
 if(pop.open)pop.close();
 document.body.classList.remove('openMenu');
 let hash=location.hash.slice(1),m=hash.match(/^bai-(\d+)(?:-(\d+))?$/);
 mode=['review','saved'].includes(hash)?hash:'read';
 if(m&&units[+m[1]])page=+m[1];
 openChap=units[page].c;
 if(mode==='read'){state.last=page;save();lesson()}else if(mode==='review')review();else saved();
 sidebar();window.scrollTo(0,0);
 if(m?.[2])document.getElementById('s'+m[2])?.scrollIntoView({block:'start'});
 const active=document.querySelector('.sub .active, .chapter.current');
 if(active){const a=document.querySelector('aside'),y=active.getBoundingClientRect().top;if(y>innerHeight-70||y<75)a.scrollTop+=y-innerHeight/2}
 document.title=(mode==='read'?units[page].t:mode==='review'?'Ôn tập':'Đã lưu')+' · Sổ tay AP';
}
window.onhashchange=route;
function lesson(){
 const u=units[page],first=page===0;
 root.innerHTML='<div class="crumb">'+icon('read')+' <a href="../index.html">Sách chi tiết</a><i>/</i>'+(u.c?'Chương '+num(u.c)+' · '+chap[u.c]:'Giới thiệu')+'</div>'+
 '<section class="hero"><div><div class="eyebrow">'+(first?'応用情報技術者試験':('CHƯƠNG '+num(u.c)+'　/　BÀI '+num(u.order)))+'</div><h1>'+u.t+'</h1><div class="meta">'+icon('clock')+time(u.list[0].a)+' – '+time(u.list.at(-1).b)+' <span>·</span> '+icon('pic')+u.list.length+' hình <span>·</span> 1 câu ôn tập</div></div><img src="cover.svg" alt=""></section>'+
 '<div class="jump">'+u.list.map(s=>'<button data-jump="'+s.i+'">'+s.t+'</button>').join('')+'</div>'+
 u.list.map(section).join('')+
 '<div class="label over">確認問題 · Tự kiểm tra</div>'+quiz(u)+
 '<details class="notes" '+(state.notes[page]?'open':'')+'><summary>'+icon('note')+' Ghi chú của tôi</summary><textarea id="notes" rows="4" placeholder="Mình dễ nhầm điều gì? Hãy thử giải thích bằng lời của bạn…">'+esc(state.notes[page]||'')+'</textarea><small>Tự lưu trong trình duyệt này</small></details>'+
 '<div class="spread end"><button class="btn" data-go="'+(page-1)+'" '+(!page?'disabled':'')+'>Bài trước</button><button class="btn '+(state.done[page]?'good':'')+'" data-done="1">'+icon('check')+(state.done[page]?'Đã hoàn thành':'Đánh dấu đã học')+'</button><button class="btn primary" data-go="'+(page===units.length-1?'review':page+1)+'">'+(page===units.length-1?'Ôn tập':'Bài tiếp theo')+'</button></div>'+footer();
 $('notes').oninput=e=>{state.notes[page]=e.target.value;save()};
 if($('lcs'))drawLCS(3,4);
 if($('model')){let r=$('response');state.writing??={};r.value=state.writing[page]||'';r.oninput=()=>{state.writing[page]=r.value;save();$('count').textContent=Array.from(r.value).length+' / 30 ký tự'};r.oninput()}
 if($('load'))$('load').oninput=queue;
 if($('prefix'))$('prefix').oninput=subnet;
 if($('load'))queue();if($('prefix'))subnet();
}
function section(s){
 let i=s.i,marked=state.saved[i];
 return '<article id="s'+i+'"><div class="spread row"><div class="term">'+s.j+'</div><button aria-label="Lưu mục '+esc(s.t)+'" title="Lưu để đọc lại" aria-pressed="'+!!marked+'" class="icon mark" data-mark="'+i+'">'+icon('saved',marked)+'</button></div><h2>'+s.t+'</h2><div class="cols"><div class="prose"><p '+(i===115?'lang="ja"':'')+'>'+s.p+'</p>'+(i===38?'<pre>'+esc(s.e).replace(/ (FROM|WHERE|GROUP BY|HAVING)/g,'\n$1')+'</pre>':'<p class="example" '+(i===102?'lang="ja"':'')+'>'+s.e+'</p>')+'</div>'+
 '<figure><button class="slide" aria-label="Phóng to hình '+esc(s.t)+'" data-zoom="'+i+'"><img loading="'+(i===units[page].start?'eager':'lazy')+'" src="slides/'+i+'.jpg" width="1440" height="810" alt="'+esc(s.orig)+'"><span>'+icon('zoom')+'</span></button><figcaption><button data-play="'+i+'">'+icon('play',true)+time(s.a)+' · Xem đoạn này</button><a href="../index.html#s-'+i+'">Đọc sâu</a></figcaption></figure></div>'+lab(i)+'</article>'
}
function lab(i){
 if(i===7)return '<div class="lab"><strong>Thử thay đổi tải máy chủ</strong><label>Mức sử dụng <b id="pct"></b><input type="range" id="load" min="5" max="95" step="5" value="75"></label><div class="bar"><i id="bar"></i></div><p id="wait"></p></div>';
 if(i===45)return '<div class="lab"><strong>Thử chia mạng cho 192.168.1.174</strong><label>Tiền tố <b id="net"></b><input type="range" id="prefix" min="24" max="30" value="27"></label><p id="range"></p></div>';
 if(i===104)return '<div class="lab"><strong>Thử chọn một ô để xem cách tính</strong><div id="lcs"></div><p id="rule" aria-live="polite"></p></div>';
 if(i===102||i===115)return '<div class="lab"><strong>Viết thử bằng tiếng Nhật</strong><textarea id="response" rows="2" maxlength="30" placeholder="30字以内で入力してください"></textarea><small id="count">0 / 30 ký tự</small><details id="model"><summary>Đối chiếu với câu mẫu</summary><p lang="ja">'+(i===102?'不正が発覚する恐れが心理的な歯止めになるから':'正しい認証情報なら失敗回数が増えないから')+'</p>Hãy so ý nghĩa và quan hệ nhân quả. Bạn có thể dùng cách diễn đạt khác.</details></div>';
 return ''
}
function queue(){let p=+$('load').value,w=4*p/(100-p);$('pct').textContent=p+'%';$('bar').style.width=(w/76*100)+'%';$('wait').textContent='Phục vụ 4 ms · Chờ '+w.toFixed(2)+' ms · Tổng '+(w+4).toFixed(2)+' ms. Khi tải gần 100%, chỉ tăng vài phần trăm cũng khiến thời gian chờ tăng mạnh.'}
function subnet(){let p=+$('prefix').value,n=2**(32-p),a=Math.floor(174/n)*n;$('net').textContent='/'+p;$('range').textContent='Mỗi khối '+n+' địa chỉ. Mạng 192.168.1.'+a+' có '+(n-2)+' host dùng được, từ .'+(a+1)+' đến .'+(a+n-2)+'. Broadcast là .'+(a+n-1)+'.'}
function drawLCS(r,c){
 const x=' ABCBDAB',y=' BDCABA',a=Array.from(x,()=>Array(y.length).fill(0));let same=x[r]===y[c],html='<table><tr><th></th>'+Array.from(y,k=>'<th>'+ (k.trim()||'∅')+'</th>').join('')+'</tr>';
 for(let i=0;i<x.length;i++){html+='<tr><th>'+(x[i].trim()||'∅')+'</th>';for(let j=0;j<y.length;j++){
 if(i*j)a[i][j]=x[i]===y[j]?a[i-1][j-1]+1:Math.max(a[i-1][j],a[i][j-1]);
 let near=same?i===r-1&&j===c-1:(i===r-1&&j===c||i===r&&j===c-1);
 html+='<td class="'+(i===r&&j===c?'chosen':near?'from':'')+'">'+(i*j?'<button data-cell="'+i+','+j+'">'+a[i][j]+'</button>':'0')+'</td>'
 }html+='</tr>'}
 $('lcs').innerHTML=html+'</table>';$('rule').textContent='D['+r+', '+c+'] · '+x[r]+(same?' = ':' ≠ ')+y[c]+(same?' nên lấy chéo trên trái cộng 1, tức '+a[r-1][c-1]+' + 1':' nên lấy max('+a[r-1][c]+', '+a[r][c-1]+')')+' = '+a[r][c]+'.'
}
function footer(){return '<footer>Biên soạn tiếng Việt từ <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=iKQF411Hr70">ずんだ解説チャンネル · 応用情報技術者試験</a>. Hình trích từ bài giảng gốc. Câu tự kiểm tra được soạn riêng để luyện tập. Tiến độ và ghi chú lưu trong trình duyệt trên máy này.</footer>'}
function quiz(u){
 const i=u.id,answer=state.answers[i],has=answer!==undefined,ok=answer===u.ok;
 const opts=[u.ok,u.b,u.d];for(let n=0;n<(i*7+1+Math.floor(i/3))%3;n++)opts.push(opts.shift());
 return '<section class="quiz" id="q'+i+'">'+(mode==='review'?'<button class="back" data-go="'+i+'">'+u.t+'</button>':'')+'<h3 lang="ja">'+u.q+'</h3>'+opts.map((o,j)=>'<button lang="ja" data-ans="'+i+','+j+'" class="option '+(has?(o===u.ok?'right':o===answer?'wrong':''):'')+'" '+(has?'disabled':'')+'><b>'+'アイウ'[j]+'</b>'+esc(o)+'</button>').join('')+(has?'<div role="status" class="feedback '+(ok?'yes':'')+'"><b>'+(ok?'Chính xác. ':'Cần xem lại. ')+'Đáp án '+'アイウ'[opts.indexOf(u.ok)]+'. '+'</b>'+u.exp+'</div><button class="back" data-retry="'+i+'">Làm lại câu này</button>':'')+'</section>'
}
function refreshQuiz(i){$('q'+i).outerHTML=quiz(units[i]);if(mode==='review')stats()}
function stats(){let n=units.filter(u=>state.answers[u.id]===u.ok).length,w=Object.keys(state.answers).length-n;
 $('stats').innerHTML='<strong>'+n+' đúng</strong><span>'+w+' cần ôn lại</span><span>'+(units.length-n-w)+' chưa làm</span>'}
function review(){
 let group=units.filter(u=>filter==='all'||(filter==='wrong'?state.answers[u.id]!=null&&state.answers[u.id]!==u.ok:filter==='new'?state.answers[u.id]==null:u.c===+filter));
 root.innerHTML='<a href="../index.html#quiz" class="btn" style="margin-bottom:20px">Thi thử tiếng Nhật · 216 câu</a><div class="eyebrow">LUYỆN TẬP</div><h1>Ôn tập theo chủ đề</h1><div id="stats"></div><select id="filter" aria-label="Chọn nhóm câu hỏi">'+[['all','Tất cả câu hỏi'],['wrong','Câu đã làm sai'],['new','Câu chưa làm'],...chap.map((s,i)=>[i,s])].map(([id,t])=>'<option value="'+id+'" '+(String(id)===filter?'selected':'')+'>'+t+'</option>').join('')+'</select>'+(group.map(quiz).join('')||'<p>Không có câu hỏi nào trong nhóm này. Chọn nhóm khác để tiếp tục.</p>')+footer();
 $('filter').onchange=e=>{filter=e.target.value;review()};stats()
}
function entry(s){return '<button class="result" data-link="'+s.i+'"><b>'+s.t+'</b><span>'+s.j+' · '+time(s.a)+'</span></button>'}
function saved(){let list=sections.filter(s=>state.saved[s.i]),notes=units.filter(u=>state.notes[u.id]?.trim());root.innerHTML='<div class="eyebrow">THƯ VIỆN CÁ NHÂN</div><h1>Đã lưu</h1><h3>'+list.length+' mục đánh dấu</h3>'+(list.map(entry).join('')||'<p>Dùng biểu tượng dấu trang bên cạnh một mục trong bài học để đọc lại tại đây.</p>')+'<h3>Ghi chú của tôi</h3>'+(notes.map(u=>'<button class="result" data-go="'+u.id+'"><b>'+u.t+'</b><span>'+esc(state.notes[u.id])+'</span></button>').join('')||'<p>Bạn có thể thêm ghi chú ở cuối mỗi bài.</p>')+footer()}
function modal(t,html,cls=''){$('pt').textContent=t;$('body').innerHTML=html;pop.className=cls;pop.showModal();pop.scrollTop=0}
pop.onclose=()=>{if(!pop.open)$('body').innerHTML=''};
pop.onclick=e=>{if(e.target===pop&&e.clientX<pop.getBoundingClientRect().left||e.target===pop&&e.clientX>pop.getBoundingClientRect().right)pop.close()};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
$('search').onclick=()=>{
 modal('Tìm trong 123 mục','<input id="find" placeholder="Thử LRU, hàng đợi, 正規化…" aria-label="Từ khóa"><div id="hits"></div>');
 $('find').oninput=()=>{let q=norm($('find').value.trim());$('hits').innerHTML=sections.filter(s=>norm([s.t,s.j,s.p,s.e,s.orig,units[s.unit].t].join(' ')).includes(q)).map(entry).join('')||'<p>Không có mục phù hợp.</p>'};$('find').oninput();$('find').focus()
};
function film(i){
 if(location.hostname.endsWith('github.io')){window.open('https://www.youtube.com/watch?v=iKQF411Hr70&t='+sections[i].a+'s','_blank','noopener');return}
 const s=sections[i],src='../video/ap.mp4#t='+s.a+','+s.b;
 modal(s.t,'<video id="film" src="'+src+'" autoplay controls playsinline></video><div class="spread"><span>'+time(s.a)+' – '+time(s.b)+'</span><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=iKQF411Hr70&amp;t='+s.a+'s">Xem trên YouTube</a></div><p id="fail" hidden>Không mở được video cục bộ. Bạn có thể dùng liên kết YouTube bên trên.</p>','wide');
 const v=$('film');v.onerror=()=>{$('fail').hidden=false};v.onloadedmetadata=()=>{if(v.currentTime<s.a-1)v.currentTime=s.a};v.ontimeupdate=()=>{if(v.currentTime>=s.b&&!v.paused)v.pause()}
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;let d=btn.dataset;
 if(d.ch!=null){if(d.ch==='0')go(0);else{openChap=openChap===+d.ch?-1:+d.ch;sidebar()}}
 if(d.go!=null)go(d.go==='review'?'review':+d.go);
 if(d.link!=null)go(sections[+d.link].unit,+d.link);
 if(d.jump!=null)$('s'+d.jump).scrollIntoView({behavior:'smooth'});
 if(d.mark!=null){let i=d.mark;if(state.saved[i])delete state.saved[i];else state.saved[i]=1;save();btn.innerHTML=icon('saved',!!state.saved[i]);btn.setAttribute('aria-pressed',!!state.saved[i]);btn.title=state.saved[i]?'Đã lưu':'Lưu để đọc lại'}
 if(d.zoom!=null){let s=sections[+d.zoom];modal(s.t,'<div class="zoom" onclick="this.classList.toggle(\'big\')"><img src="slides/'+s.i+'.jpg" alt="'+esc(s.orig)+'"></div><div class="spread"><span>'+s.j+'</span><button class="btn primary" data-play="'+s.i+'">'+icon('play',true)+time(s.a)+'</button></div>','wide')}
 if(d.play!=null)film(+d.play);
 if(d.cell)drawLCS(...d.cell.split(',').map(Number));
 if(d.done){if(state.done[page])delete state.done[page];else state.done[page]=1;save();sidebar();btn.classList.toggle('good',!!state.done[page]);btn.innerHTML=icon('check')+(state.done[page]?'Đã hoàn thành':'Đánh dấu đã học')}
 if(d.ans){let [i]=d.ans.split(',');state.answers[i]=btn.lastChild.textContent;save();refreshQuiz(+i)}
 if(d.retry!=null){delete state.answers[d.retry];save();refreshQuiz(+d.retry)}
});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!pop.open&&!e.target.matches('input,textarea,select')){e.preventDefault();$('search').click()}if(e.key==='Escape')document.body.classList.remove('openMenu')});
route();
