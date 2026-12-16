const PIX_KEY = "65a6e326-bed9-41ec-9b1e-061dd2f419a6";
const WHATSAPP_NUMBER = "5571999834282";
const WHATSAPP_MESSAGE =
  "Oi, Fernanda! Tudo bem? Acabei de fazer o Pix de R$ 24,90 pelo pacote de fotos completas. Estou enviando o comprovante em anexo. Assim que confirmar o recebimento, pode me enviar as instruções de acesso? Obrigado(a)!";

document.documentElement.classList.add("has-js");

const copyButton = document.getElementById("copyPixButton");
const copyButtonLabel = document.getElementById("copyButtonLabel");
const copyStatus = document.getElementById("copyStatus");

async function copyPixKey() {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(PIX_KEY);
    } else {
      const field = document.createElement("textarea");
      field.value = PIX_KEY;
      field.setAttribute("readonly", "");
      field.className = "clipboard-fallback";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Falha ao copiar");
    }

    copyButtonLabel.textContent = "CHAVE COPIADA";
    copyButton.classList.add("is-copied");
    copyStatus.textContent = "Chave Pix copiada. Agora abra o aplicativo do seu banco.";
  } catch (error) {
    copyStatus.textContent = "Não foi possível copiar automaticamente. Selecione a chave e copie manualmente.";
  }
}
if (copyButton) copyButton.addEventListener("click", copyPixKey);

const whatsappButton = document.getElementById("whatsappButton");
if (whatsappButton) {
  const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE);
  whatsappButton.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodedMessage;
}

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());


const pixLogo = document.getElementById("pixLogo");
if (pixLogo) {
  pixLogo.addEventListener("error", () => {
    const logoShell = pixLogo.closest(".pix-logo-shell");
    if (logoShell) logoShell.classList.add("is-fallback");
    pixLogo.remove();
  }, { once: true });
}

const image = document.getElementById("heroImage");
if (image) {
  image.addEventListener("error", () => {
    image.parentElement.classList.add("image-error");
    image.alt = "Imagem principal indisponível no momento";
  }, { once: true });
}

const revealElements = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}