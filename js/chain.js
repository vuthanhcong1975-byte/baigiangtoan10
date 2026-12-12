/* Chuỗi bước dùng chung: học sinh phải qua từng bước mới thấy lời giải */
function parseVal(str){
  const t=String(str).trim().replace(',','.');
  if(t.indexOf('/')>=0){const p=t.split('/').map(Number); return p[1]? p[0]/p[1] : NaN;}
  return parseFloat(t);
}
function mountChain(id,cfg){
  const root=document.getElementById(id);
  if(!root) return;
  let cur=0; const n=cfg.steps.length; const msg={};
  function render(){
    let h='<div class="chain-h"><b>'+cfg.title+'</b><span class="prog">Bước '+Math.min(cur+1,n)+'/'+n+'</span></div>';
    if(cfg.problem) h+='<div class="problem"><b>Đề bài.</b> '+cfg.problem+'</div>';
    cfg.steps.forEach(function(st,i){
      if(i>cur) return;
      const done=i<cur;
      h+='<div class="step-row'+(done?' done':'')+'"><div class="sq"><span class="sn">'+(i+1)+'</span><span>'+st.q+'</span></div>';
      if(done){ h+='<div class="sa">✔ '+st.show+'</div>'; }
      else if(st.type==='mcq'){
        h+='<div class="opts">'+st.opts.map(function(o,j){return '<button class="opt" data-i="'+i+'" data-j="'+j+'">'+o+'</button>';}).join('')+'</div>';
      } else {
        h+='<div class="numrow"><input class="numin" data-i="'+i+'" placeholder="'+(st.ph||'nhập đáp số')+'" inputmode="decimal"><button class="chk" data-i="'+i+'">Kiểm tra</button></div>';
      }
      h+='<div class="hint">'+((!done&&msg[i])?msg[i]:'')+'</div></div>';
    });
    if(cur>=n) h+='<div class="solved"><b>Đã qua hết các bước. Lời giải:</b><div class="solution">'+cfg.solution+'</div></div>';
    root.innerHTML=h;
  }
  function pass(i){ msg[i]=''; cur=i+1; render(); }
  function fail(i){ msg[i]='Chưa đúng. Hãy xem lại: '+cfg.steps[i].hint; render(); }
  root.addEventListener('click',function(e){
    const o=e.target.closest('.opt');
    if(o){ const i=+o.dataset.i, j=+o.dataset.j; (j===cfg.steps[i].ans)?pass(i):fail(i); return; }
    const c=e.target.closest('.chk');
    if(c){
      const i=+c.dataset.i; const inp=root.querySelector('.numin[data-i="'+i+'"]');
      const v=parseVal(inp.value); const st=cfg.steps[i];
      (!isNaN(v) && Math.abs(v-st.ans)<=(st.tol||1e-6)) ? pass(i) : fail(i);
    }
  });
  render();
}
