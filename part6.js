<script id="ui2-data">
try{(function(){
/* DiGe UI redesign, step 3: Data section (Attribute table toolbar).
   The app rebuilds the table pane (innerHTML) on every redraw, so a MutationObserver regroups the new toolbar each time.
   The app's own buttons are moved, not rebuilt: its click handler is delegated on #dk by data-a, so every action keeps working.
   Duplicates of the page bar (Copy, Export CSV) are hidden here and stay reachable from the page tools. */
var U=window.UI2;if(!U)return;
function pop(label,nodes){if(!nodes.length)return null;var w=document.createElement("div");w.className="ui2-popw";
 var id="ui2-pop-"+label.toLowerCase();var b=document.createElement("button");b.type="button";b.className="dk-btn ui2-popb";b.setAttribute("aria-haspopup","true");b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls",id);b.textContent=label+" \u25BE";
 var m=document.createElement("div");m.className="ui2-pop";m.id=id;m.hidden=true;m.setAttribute("role","group");m.setAttribute("aria-label",label);
 var on=false;nodes.forEach(function(n){m.appendChild(n);if(n.classList.contains("on")||n.classList.contains("dk-on")||n.getAttribute("aria-pressed")==="true")on=true});
 if(on)b.classList.add("on");w.appendChild(b);w.appendChild(m);return w}
function close(except){[].forEach.call(document.querySelectorAll(".ui2-popw"),function(w){if(w===except)return;var b=w.querySelector(".ui2-popb"),m=w.querySelector(".ui2-pop");if(m&&!m.hidden){m.hidden=true;b.setAttribute("aria-expanded","false")}})}
U.tbar=function(p){var tt=null;[].forEach.call(p.children,function(c){if(!tt&&c.classList.contains("dk-tt")&&!c.classList.contains("dk-pfbar"))tt=c});
 if(!tt||tt.getAttribute("data-ui2"))return;tt.setAttribute("data-ui2","1");
 var A=function(a){return tt.querySelector('[data-a="'+a+'"]')};
 var find=[".dk-q",".dk-colb",".dk-clrf",".dk-info"].map(function(s){return tt.querySelector(s)}).filter(Boolean);
 var rows=["xlcopy","addrow","delrows"].map(A).filter(Boolean);
 var checks=["dph","ovl","deldup","rchk"].map(A).filter(Boolean);
 var disp=["tcol","frz","wrap","vh"].map(A).filter(Boolean);var rcb=tt.querySelector(".dk-rcb");if(rcb)disp.push(rcb);
 ["copy","csv"].forEach(function(a){var b=A(a);if(b)b.classList.add("ui2-dup")});
 var sp=tt.querySelector(".dk-tsp");if(sp)sp.remove();
 function G(cls,nodes){if(!nodes.length)return;var g=document.createElement("div");g.className="ui2-tg "+cls;nodes.forEach(function(n){g.appendChild(n)});tt.appendChild(g)}
 G("ui2-find",find);G("ui2-rows",rows);
 var c=pop("Checks",checks),d=pop("Display",disp);if(c)tt.appendChild(c);if(d)tt.appendChild(d)};
var seen=typeof WeakSet==="function"?new WeakSet():null;
U.watch=function(dk){var p=dk&&dk.querySelector('.dk-pane[data-p="table"]');if(!p||(seen&&seen.has(p)))return;if(seen)seen.add(p);
 if(typeof MutationObserver==="function")new MutationObserver(function(){U.tbar(p)}).observe(p,{childList:true});U.tbar(p)};
document.addEventListener("click",function(e){var t=e.target&&e.target.closest?e.target:null;if(!t)return;var b=t.closest(".ui2-popb");
 if(b){var w=b.parentNode,m=w.querySelector(".ui2-pop"),open=m.hidden;close(w);m.hidden=!open;b.setAttribute("aria-expanded",String(open));return}
 if(t.closest(".ui2-pop")){setTimeout(function(){close(null)},0);return}
 close(null)});
document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;var o=document.querySelector('.ui2-popb[aria-expanded="true"]');if(!o)return;e.stopPropagation();close(null);o.focus()},true);
})()}catch(e){try{console.error("ui2 data",e)}catch(_){}}
</script>
