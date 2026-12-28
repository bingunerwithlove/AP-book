(() => {
const starts=[0,2,6,10,13,17,21,26,30,34,37,41,44,47,51,55,58,61,63,66,69,71,75,78,80,84,87,91,94,97,99,103,107,111,115,118,121];
function linkQuick(){
 const main=document.getElementById('main'),match=location.hash.match(/^#s-(\d+)$/),idx=match?Number(match[1]):null;
 const actions=main.querySelector('.actions');
 if(!actions||actions.querySelector('.toQuick'))return;
 if(idx===null&&location.hash&&location.hash!=='#home')return;
 const jump=document.createElement('a');jump.className='btn toQuick';
 jump.href='on-nhanh/index.html'+(idx===null?'':'#bai-'+starts.findLastIndex(x=>x<=idx)+'-'+idx);
 jump.textContent=idx===null?'Ôn nhanh trong 37 bài':({7:'Thử mô hình hàng đợi',45:'Thử chia subnet',102:'Tập viết 30 ký tự',104:'Mở bảng LCS',115:'Tập viết 30 ký tự'}[idx]||'Ôn nhanh và ghi chú');
 actions.appendChild(jump);
 if(idx!==null){
 const active=document.querySelector('#toc a.active');
 if(active){active.closest('details').open=true;const side=document.getElementById('sidebar');const top=active.getBoundingClientRect().top;if(top<75||top>innerHeight-70)side.scrollTop+=top-innerHeight/2}
 }
}
new MutationObserver(linkQuick).observe(document.getElementById('main'),{childList:true});
linkQuick();
})();