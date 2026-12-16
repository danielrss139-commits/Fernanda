const PIX_KEY = "65a6e326-bed9-41ec-9b1e-061dd2f419a6";
const WHATSAPP_NUMBER = "5571999834282";
const WHATSAPP_MESSAGE =
  "Oi, Fernanda! Tudo bem? Acabei de fazer o Pix de R$ 24,90 pelo pacote de fotos completas. Estou enviando o comprovante em anexo. Assim que confirmar o recebimento, pode me enviar as instruções de acesso? Obrigado(a)!";

const heroImage = document.getElementById("heroImage");
if (heroImage) {
  let triedPublicPath = false;
  heroImage.addEventListener("error", () => {
    if (!triedPublicPath) {
      triedPublicPath = true;
      heroImage.src = "/public/images/fundo.webp?v=16dec";
    } else {
      heroImage.parentElement.classList.add("photo-unavailable");
      heroImage.alt = "Foto indisponível no momento";
    }
  });
}

const copyButton = document.getElementById("copyPixButton");
const copyStatus = document.getElementById("copyStatus");

async function copyPixKey() {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(PIX_KEY);
    } else {
      const field = document.createElement("textarea");
      field.value = PIX_KEY;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Não foi possível copiar automaticamente.");
    }
    copyButton.textContent = "COPIADA ✓";
    copyButton.classList.add("copied");
    copyStatus.textContent = "Chave Pix copiada. Agora abra o aplicativo do seu banco.";
  } catch (error) {
    copyStatus.textContent = "Não foi possível copiar. Selecione e copie a chave manualmente.";
  }
}

copyButton.addEventListener("click", copyPixKey);

const whatsappUrl =
  "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
document.getElementById("whatsappButton").href = whatsappUrl;

document.getElementById("year").textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}