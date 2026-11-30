// خيارات المنتج: خصم، نفد، عداد عرض، مقاس ولون، تفاصيل. كلها بتتحط في products.js جوه المنتج وكل حاجة اختيارية. مفيش حاجة هنا تتعدل.
(function(){
if(window.__opt)return;window.__opt=1;
var S=window.SHOP,prev=window.show;if(!S||!prev)return;
var css=document.createElement("style");css.textContent=
".po{display:flex;flex-direction:column;gap:7px;margin:2px 0}"+
".po .row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:.78rem;color:var(--mut)}"+
".chip{border:1.5px solid #d9d2c3;background:#fff;color:var(--ink);font:inherit;font-weight:700;font-size:.8rem;min-width:36px;padding:5px 10px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;gap:5px}"+
".chip.on{background:var(--c);border-color:var(--c);color:#fff}"+
".chip i{width:12px;height:12px;border-radius:50%;border:1px solid #0003;display:inline-block}"+
".old{color:var(--mut);text-decoration:line-through;font-weight:600;font-size:.85rem;margin-inline-end:6px}"+
".sale{position:absolute;top:8px;left:8px;background:#c0261b;color:#fff;font-size:.72rem;font-weight:800;padding:3px 9px;border-radius:999px}"+
".sold{position:absolute;inset:0;background:#000a;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.1rem}"+
".cd{background:#fdecea;color:#8f1d12;font-size:.78rem;font-weight:700;border-radius:10px;padding:5px 8px;text-align:center}"+
".cd span{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}"+
".dt{background:none;border:0;font:inherit;font-size:.8rem;font-weight:700;color:var(--c);text-align:start;padding:2px 0;cursor:pointer}"+
".dl{margin:0;padding:0 18px 0 0;font-size:.8rem;line-height:1.7;color:var(--ink)}"+
".wn{color:#c0261b;font-size:.76rem;font-weight:700}"+
".dis{background:#bdb7ab!important;box-shadow:none!important;cursor:not-allowed}"+
".dm{font-size:.68rem;color:#6b4a00;background:#f3e7c9;border-radius:999px;padding:2px 8px;align-self:flex-start}";
document.head.appendChild(css);
function ar(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function eff(p){return (S.sample&&p.demo)?Object.assign({},p,p.demo):p}
function end(p){if(!p.endsAt)return 0;var t=new Date(p.endsAt).getTime();return isNaN(t)?0:t}
function live(p){var t=end(p);return t&&t>Date.now()}
function fmt(ms){var s=Math.floor(ms/1000),d=Math.floor(s/86400);s%=86400;var h=Math.floor(s/3600),m=Math.floor(s%3600/60);s%=60;var z=function(x){return ar(("0"+x).slice(-2))};return (d?ar(d)+" يوم ":"")+z(h)+":"+z(m)+":"+z(s)}
function tick(){[].forEach.call(document.querySelectorAll(".cd[data-end]"),function(c){var r=+c.dataset.end-Date.now();if(r<=0){c.remove();return}c.querySelector("span").textContent=fmt(r)})}
setInterval(tick,1000);
window.show=function(cat){
  prev(cat);
  var ps=S.products.filter(function(p){return cat==="الكل"||p.cat===cat});
  [].forEach.call(g.children,function(card,i){
    var raw=ps[i];if(!raw||card.querySelector(".po"))return;var p=eff(raw),demo=p!==raw;
    var im=card.querySelector(".img"),body=card.querySelector(".body"),pr=card.querySelector(".price"),btn=card.querySelector(".btn"),rt=card.querySelector(".rt");
    var onSale=p.price!=null&&p.oldPrice>p.price&&(!p.endsAt||live(p));
    if(onSale){
      pr.textContent="";pr.appendChild(el("span","old",p.oldPrice+" "+S.currency));pr.appendChild(document.createTextNode(p.price+" "+S.currency));
      im.appendChild(el("span","sale","خصم "+ar(Math.round((1-p.price/p.oldPrice)*100))+"٪"));
    }else if(p.price!=null&&p!==raw){pr.textContent=p.price+" "+S.currency}
    if(p.soldOut)im.appendChild(el("div","sold","نفد"));
    var box=el("div","po"),size="",color="",wn=el("div","wn");wn.hidden=true;
    function chips(label,arr,set){
      if(!arr||!arr.length)return;var row=el("div","row");row.appendChild(el("span",null,label));
      var all=[];arr.forEach(function(o){var nm=typeof o==="string"?o:o.n,hx=typeof o==="string"?"":o.hex,c=el("button","chip");c.type="button";
        if(hx){var d=el("i");d.style.background=hx;c.appendChild(d)}c.appendChild(document.createTextNode(nm));
        c.onclick=function(){all.forEach(function(x){x.className="chip"});c.className="chip on";set(nm);wn.hidden=true};all.push(c);row.appendChild(c)});
      box.appendChild(row);
    }
    if(!p.soldOut){chips("المقاس:",p.sizes,function(v){size=v});chips("اللون:",p.colors,function(v){color=v})}
    if(live(p)&&!p.soldOut){var cd=el("div","cd","ينتهي العرض بعد ");cd.dataset.end=end(p);var sp=el("span",null,fmt(end(p)-Date.now()));cd.appendChild(sp);box.appendChild(cd)}
    var det=[];if(p.fabric)det.push("الخامة: "+p.fabric);if(p.fit)det.push("القصة: "+p.fit);if(p.delivery)det.push("التوصيل: "+p.delivery);(p.details||[]).forEach(function(x){det.push(x)});
    if(det.length){var t=el("button","dt","تفاصيل المنتج ▾"),ul=el("ul","dl");ul.hidden=true;det.forEach(function(x){ul.appendChild(el("li",null,x))});
      t.type="button";t.onclick=function(){ul.hidden=!ul.hidden;t.textContent=ul.hidden?"تفاصيل المنتج ▾":"تفاصيل المنتج ▴"};box.appendChild(t);box.appendChild(ul)}
    if(demo&&(p.sizes||p.colors||det.length||p.oldPrice||p.soldOut||p.endsAt))box.appendChild(el("div","dm","بيانات تجريبية للشكل بس"));
    box.appendChild(wn);body.insertBefore(box,rt||btn);
    if(p.soldOut){btn.className+=" dis";btn.onclick=function(e){e.preventDefault()};btn.lastChild.textContent="نفد حاليًا";return}
    btn.onclick=function(e){e.preventDefault();
      if((p.sizes&&p.sizes.length&&!size)||(p.colors&&p.colors.length&&!color)){wn.textContent="اختار "+((p.sizes&&p.sizes.length&&!size)?"المقاس":"اللون")+" الأول";wn.hidden=false;return}
      var m="السلام عليكم، عايز أطلب: "+p.name+(size?"\nالمقاس: "+size:"")+(color?"\nاللون: "+color:"")+(p.price==null?"":"\nالسعر: "+p.price+" "+S.currency)+"\nممكن أأكد الطلب؟";
      var u="https://wa.me/"+num()+"?text="+encodeURIComponent(m);window.open(u,"_blank")||(location.href=u)};
  });
};
window.show("الكل");
})();
