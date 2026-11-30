// تقييمات العملاء: بتتحط في products.js جوه كل منتج (reviews). مفيش حاجة هنا تتعدل.
(function(){
var S=window.SHOP,orig=window.show;if(!S||!orig)return;
var css=document.createElement("style");css.textContent=
".rt{display:flex;align-items:center;gap:6px;font-size:.8rem;color:var(--mut);background:none;border:0;font-family:inherit;padding:2px 0;cursor:pointer;text-align:start}"+
".st{display:inline-flex;direction:ltr;gap:1px}.st svg{width:14px;height:14px}.rt b{color:var(--ink)}.rt u{text-underline-offset:3px}"+
".ov{position:fixed;inset:0;background:#000a;z-index:20;display:flex;align-items:flex-end;justify-content:center}"+
".sh{background:#fff;width:100%;max-width:560px;max-height:85vh;overflow:auto;border-radius:22px 22px 0 0;padding:18px 16px 24px;animation:up .25s both}"+
".sh h3{font-size:1.05rem;font-weight:800;margin-bottom:4px}.sh .x{float:left;border:0;background:#f1ece2;border-radius:50%;width:34px;height:34px;font-size:1.1rem;cursor:pointer}"+
".sum{display:flex;align-items:center;gap:8px;margin:8px 0 12px;font-size:.9rem}.sum .st svg{width:18px;height:18px}"+
".rv{border-top:1px solid #eee;padding:12px 0;display:flex;flex-direction:column;gap:6px}.rv .h{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:.92rem}"+
".rv p{font-size:.9rem;line-height:1.6}.rv img{width:96px;height:96px;object-fit:cover;border-radius:12px;cursor:zoom-in;border:1px solid #eee}"+
".sp{background:#f3e7c9;color:#6b4a00;font-size:.7rem;font-weight:700;padding:2px 8px;border-radius:999px;margin-inline-start:6px}"+
".em{text-align:center;padding:22px 8px;color:var(--mut);font-size:.92rem;line-height:1.7}.em .big{font-size:2rem}"+
".wb{display:block;text-align:center;background:#25d366;color:#fff;font-weight:700;border-radius:12px;padding:11px;margin-top:12px;font-size:.88rem;border:0;width:100%;font-family:inherit;cursor:pointer}";
document.head.appendChild(css);
function star(f){var c=f>=1?"#e0a82e":"#d9d2c3";var s='<svg viewBox="0 0 24 24"><defs><linearGradient id="g'+Math.round(f*10)+'"><stop offset="'+(f*100)+'%" stop-color="#e0a82e"/><stop offset="'+(f*100)+'%" stop-color="#d9d2c3"/></linearGradient></defs><path fill="'+(f>0&&f<1?'url(#g'+Math.round(f*10)+')':c)+'" d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.700-5 7.500-.7z"/></svg>';return s}
function stars(v){var h='<span class="st">';for(var i=1;i<=5;i++)h+=star(Math.max(0,Math.min(1,v-(i-1))));return h+"</span>"}
function list(p){return (p.reviews||[]).filter(function(r){return r&&r.stars>=1&&(!r.sample||S.sample)})}
function avg(l){var t=0;l.forEach(function(r){t+=Math.min(5,r.stars)});return l.length?t/l.length:0}
function ar(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function open(p){
  var l=list(p),ov=el("div","ov"),sh=el("div","sh");
  ov.onclick=function(e){if(e.target===ov)ov.remove()};
  var x=el("button","x","×");x.onclick=function(){ov.remove()};sh.appendChild(x);
  sh.appendChild(el("h3",null,"تقييمات: "+p.name));
  if(l.length){
    var m=el("div","sum");m.innerHTML=stars(avg(l));m.appendChild(el("b",null,ar(avg(l).toFixed(1))));m.appendChild(el("span",null,"("+ar(l.length)+" تقييم)"));sh.appendChild(m);
    l.forEach(function(r){
      var v=el("div","rv"),h=el("div","h"),nm=el("span",null,r.name||"عميل");
      if(r.sample)nm.appendChild(el("span","sp","تقييم تجريبي"));
      h.appendChild(nm);var sx=el("span");sx.innerHTML=stars(Math.min(5,r.stars));h.appendChild(sx);v.appendChild(h);
      if(r.text)v.appendChild(el("p",null,r.text));
      if(r.image){var im=el("img");im.src=r.image;im.alt="صورة من العميل";im.loading="lazy";im.onclick=function(){window.open(r.image,"_blank")};v.appendChild(im)}
      if(r.date)v.appendChild(el("small",null,r.date));
      sh.appendChild(v)});
  }else{
    var e=el("div","em");e.appendChild(el("div","big","⭐"));e.appendChild(el("div",null,"جاهز لتقييمات العملاء الحقيقية."));e.appendChild(el("div",null,"أول تقييم من عميل اشترى هيظهر هنا."));sh.appendChild(e);
  }
  var b=el("button","wb","جربت المنتج؟ ابعت تقييمك على واتساب");
  b.onclick=function(){var n="";try{n=atob(S.whatsappCode||"").replace(/\D/g,"")}catch(_){}var u="https://wa.me/"+n+"?text="+encodeURIComponent("السلام عليكم، عايز أقيّم: "+p.name+"\nعدد النجوم من ٥: \nرأيي: ");window.open(u,"_blank")||(location.href=u)};
  sh.appendChild(b);ov.appendChild(sh);document.body.appendChild(ov);
}
var cur="الكل";
window.show=function(cat){
  cur=cat;orig(cat);
  var ps=S.products.filter(function(p){return cat==="الكل"||p.cat===cat});
  [].forEach.call(g.children,function(card,i){
    var p=ps[i];if(!p)return;var l=list(p),body=card.querySelector(".body"),btn=card.querySelector(".btn");
    var r=el("button","rt");r.type="button";
    if(l.length){r.innerHTML=stars(avg(l))+"<b>"+ar(avg(l).toFixed(1))+"</b><u>("+ar(l.length)+")</u>"}
    else{r.textContent="☆ لسه مفيش تقييمات"}
    r.onclick=function(){open(p)};body.insertBefore(r,btn);
  });
};
window.show(cur);
})();
