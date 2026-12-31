(function(){
var r=document.documentElement;
try{var t=localStorage.getItem("iv-theme");if(t)r.setAttribute("data-theme",t)}catch(e){}
var b=document.getElementById("theme");
if(b)b.addEventListener("click",function(e){e.preventDefault();
 var d=r.getAttribute("data-theme")==="dark"||(!r.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme:dark)").matches),n=d?"light":"dark";
 r.setAttribute("data-theme",n);try{localStorage.setItem("iv-theme",n)}catch(e){}});
var f=document.getElementById("filters");
if(f)f.addEventListener("click",function(e){var c=e.target.getAttribute("data-c");if(!c)return;
 [].forEach.call(f.children,function(x){x.setAttribute("aria-pressed",x===e.target)});
 [].forEach.call(document.querySelectorAll(".row"),function(x){x.hidden=c!=="All"&&x.getAttribute("data-t")!==c})});
var p=document.getElementById("boot");
if(p){var L=["INTERRUPT VECTOR BIOS v1.0","Checking RAM ........ 64K OK","Mounting /archive .... "+p.getAttribute("data-n")+" files","Loading featured article ..."],
 F=document.getElementById("feat"),i=0,j=0;
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){p.textContent=L.join("\n");F.className="";return}
 (function k(){if(i>=L.length){F.className="";return}
  p.textContent=L.slice(0,i).join("\n")+(i?"\n":"")+L[i].slice(0,++j);
  if(j>=L[i].length){i++;j=0;setTimeout(k,220)}else setTimeout(k,18)})()}
})();
