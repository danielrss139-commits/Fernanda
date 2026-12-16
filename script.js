/* Configure o WhatsApp antes de publicar. */
const SITE_CONFIG = {
  whatsappNumber: "55DDDNUMERO",
  whatsappMessage: "Oi, Fernanda! Fiz o Pix de R$ 24,90 e vou enviar o comprovante para conferência."
};
const whatsappButton=document.getElementById("whatsappButton");
const number=SITE_CONFIG.whatsappNumber.replace(/\D/g,"");
const message=encodeURIComponent(SITE_CONFIG.whatsappMessage);
whatsappButton.href=number.length>=12?`https://wa.me/${number}?text=${message}`:`https://wa.me/?text=${message}`;
document.getElementById("copyPixButton").addEventListener("click",async()=>{
 const key=document.getElementById("pixKey").textContent.trim();
 try{await navigator.clipboard.writeText(key);document.getElementById("copyPixButton").innerHTML="CHAVE COPIADA ✓";}
 catch(e){const field=document.createElement("textarea");field.value=key;document.body.appendChild(field);field.select();document.execCommand("copy");field.remove();document.getElementById("copyPixButton").innerHTML="CHAVE COPIADA ✓";}
});
document.getElementById("year").textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));