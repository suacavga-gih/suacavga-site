(function(){var d=document.documentElement,b=document.getElementById("lang"),l="tr";
try{l=localStorage.getItem("lang")||"tr"}catch(e){}
function s(x){l=x;d.lang=x;b.textContent=x==="tr"?"EN":"TR";try{localStorage.setItem("lang",x)}catch(e){}}
b.onclick=function(){s(l==="tr"?"en":"tr")};s(l)})();
