/* CONFIGURE AQUI: substitua os valores pelos links reais antes de publicar. */
const SITE_CONFIG = {
  paymentUrl: "COLE_AQUI_O_LINK_DE_PAGAMENTO",
  whatsappNumber: "55DDDNUMERO",
  whatsappMessage: "Oi, Fernanda! Já realizei o pagamento do acesso exclusivo de R$ 24,90. Vou enviar o comprovante para conferência."
};

const payButton = document.getElementById("payButton");
const whatsappButton = document.getElementById("whatsappButton");

if (SITE_CONFIG.paymentUrl.startsWith("https://") || SITE_CONFIG.paymentUrl.startsWith("http://")) {
  payButton.href = SITE_CONFIG.paymentUrl;
} else {
  payButton.addEventListener("click", (event) => {
    event.preventDefault();
    alert("O link de pagamento ainda será configurado. Entre em contato pelo WhatsApp.");
  });
}

const number = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
const message = encodeURIComponent(SITE_CONFIG.whatsappMessage);
if (number.length >= 12) {
  whatsappButton.href = `https://wa.me/${number}?text=${message}`;
} else {
  whatsappButton.href = `https://wa.me/?text=${message}`;
}

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));