const WHATSAPP_NUMBER = "905XXXXXXXXX";

const whatsappButtons = document.querySelectorAll(".whatsapp-btn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

whatsappButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const message = button.dataset.message || "Merhaba, emlak danışmanlığı hakkında bilgi almak istiyorum.";
    const encodedMessage = encodeURIComponent(message);

    if (WHATSAPP_NUMBER === "905XXXXXXXXX") {
      alert("WhatsApp numarasını script.js dosyasında WHATSAPP_NUMBER alanına eklemelisin.");
      return;
    }

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank");
  });
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}