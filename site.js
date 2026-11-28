(function(){
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* photos */
var track=document.getElementById("track");
document.querySelectorAll("[data-s]").forEach(function(b){b.onclick=function(){
  var d=+b.dataset.s,w=track.children[0].offsetWidth+16,rtl=document.documentElement.dir==="rtl";
  track.scrollBy({left:d*w*(rtl?-1:1),behavior:rm?"auto":"smooth"})}});
/* map */
var mb=document.getElementById("mapbtn");
mb.onclick=function(){var f=document.createElement("iframe");f.src=mb.dataset.src;f.title=mb.dataset.title;f.referrerPolicy="no-referrer-when-downgrade";document.getElementById("mapbox").replaceChildren(f)};
/* menu book: two-page spread on wide screens, single page on phones */
var book=document.getElementById("book"),leaves=[].slice.call(book.querySelectorAll(".leaf")),pages=[].slice.call(book.querySelectorAll(".page"));
var wide=matchMedia("(min-width:820px)"),cur=1,prev=document.getElementById("bprev"),next=document.getElementById("bnext"),pos=document.getElementById("bpos");
var tabs=[].slice.call(document.querySelectorAll("[data-go]"));
book.classList.add("js");
function show(){
  var w=wide.matches,n=pages.length;
  cur=Math.max(1,Math.min(n-2,cur)); /* first and last faces are the covers */
  var spread=Math.ceil(cur/2); /* leaves turned */
  spread=Math.max(1,Math.min(leaves.length-1,spread));
  leaves.forEach(function(l,i){var t=w&&i<spread;l.classList.toggle("turned",t);l.style.zIndex=w?(t?i+1:leaves.length-i):""});
  pages.forEach(function(p,i){
    var vis=w?(i===2*spread-1||i===2*spread):i===cur;
    p.classList.toggle("on",vis);p.classList.toggle("past",!w&&i<cur);p.inert=!vis});
  var a=w?2*spread-1:cur,b=w?2*spread:cur;
  tabs.forEach(function(t){var k=t.dataset.go;t.setAttribute("aria-pressed",String(pages[a].dataset.k===k||pages[b].dataset.k===k))});
  prev.disabled=w?spread<=1:cur<=1;next.disabled=w?spread>=leaves.length-1:cur>=n-2;
  pos.textContent=(w?a+"–"+b:cur)+" / "+(n-2);
  var on=tabs.filter(function(t){return t.getAttribute("aria-pressed")==="true"})[0];
  if(on){var bar=on.parentNode,br=bar.getBoundingClientRect(),r=on.getBoundingClientRect();bar.scrollBy({left:r.left-br.left-(br.width-r.width)/2})}
}
function step(d){
  if(wide.matches){var s=Math.max(1,Math.min(leaves.length-1,Math.ceil(cur/2)))+d;s=Math.max(1,Math.min(leaves.length-1,s));cur=2*s-1}else cur+=d;
  show()}
prev.onclick=function(){step(-1)};next.onclick=function(){step(1)};
tabs.forEach(function(t){t.onclick=function(){cur=pages.findIndex(function(p){return p.dataset.k===t.dataset.go});show()}});
book.addEventListener("keydown",function(ev){if(ev.key==="ArrowRight"){step(1);ev.preventDefault()}if(ev.key==="ArrowLeft"){step(-1);ev.preventDefault()}});
var x0=null,y0=0;
book.addEventListener("touchstart",function(ev){x0=ev.touches[0].clientX;y0=ev.touches[0].clientY},{passive:true});
book.addEventListener("touchend",function(ev){if(x0===null)return;var dx=ev.changedTouches[0].clientX-x0,dy=ev.changedTouches[0].clientY-y0;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)step(dx<0?1:-1);x0=null},{passive:true});
book.addEventListener("click",function(ev){var p=ev.target.closest(".page");if(!p||!wide.matches||String(getSelection()))return;step(p.classList.contains("back")?-1:1)});
wide.addEventListener("change",show);
show();
requestAnimationFrame(function(){requestAnimationFrame(function(){book.classList.add("anim")})});
})();
