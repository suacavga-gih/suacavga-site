(function(){var d=document.documentElement,box=document.getElementById("langs"),
N={tr:"Türkçe",en:"English",de:"Deutsch",fr:"Français",ar:"العربية",fa:"فارسی"},R={ar:1,fa:1},L={tr:"TR",en:"EN",de:"DE",fr:"FR",ar:"عربي",fa:"فارسی"},
els=[].slice.call(document.querySelectorAll("[data-i]")),btn={};
els.forEach(function(e){e.setAttribute("data-o",e.innerHTML)});
function s(l){d.lang=l;d.dir=R[l]?"rtl":"ltr";
els.forEach(function(e){var x=I[e.getAttribute("data-i")];
e.innerHTML=l==="tr"?e.getAttribute("data-o"):(x[l]||x.en);
if(location.pathname.indexOf("/makaleler/")>-1)[].forEach.call(e.querySelectorAll('a[href^="kvkk"]'),function(a){a.href="../"+a.getAttribute("href")})});
for(var k in btn)btn[k].setAttribute("aria-pressed",k===l);
try{localStorage.setItem("lang",l)}catch(e){}}
for(var k in N){(function(k){var b=document.createElement("button");b.type="button";b.textContent=L[k];b.title=N[k];
b.onclick=function(){s(k)};btn[k]=b;box.appendChild(b)})(k)}
var h=document.querySelector("header"),bg=document.querySelector(".burger");
bg.onclick=function(){var o=h.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.innerHTML=o?"&#10005;":"&#9776;"};
var l="tr";try{l=localStorage.getItem("lang")||"tr"}catch(e){}
s(N[l]?l:"tr")})();
