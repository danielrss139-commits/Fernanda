const PIX_KEY="65a6e326-bed9-41ec-9b1e-061dd2f419a6";
const WA_URL="https://wa.me/5571999834282?text="+encodeURIComponent("Oi, Fernanda! Tudo bem? Acabei de fazer o Pix de R$ 24,90 para o acesso exclusivo. Estou enviando o comprovante em anexo. Assim que puder, confirme o recebimento e me envie as instruções de acesso. Obrigado(a)!");
const wa=document.getElementById("whatsappButton");
wa.href=WA_URL;
document.getElementById("copyPixButton").addEventListener("click",async()=>{
 const btn=document.getElementById("copyPixButton");
 try{await navigator.clipboard.writeText(PIX_KEY);}
 catch(e){const el=document.createElement("textarea");el.value=PIX_KEY;document.body.appendChild(el);el.select();document.execCommand("copy");el.remove();}
 btn.innerHTML="CHAVE PIX COPIADA ✓";
 btn.classList.add("copied");
});
document.getElementById("year").textContent=new Date().getFullYear();
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));}else{document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));}