const contactForm = document.querySelector("[data-contact-form]");
const contactSubmit = document.querySelector("[data-contact-submit]");
const contactStatus = document.querySelector("[data-contact-status]");

if (contactForm && contactSubmit) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (contactStatus) {
      contactStatus.textContent =
        "Sua mensagem não foi enviada. O formulário aguarda a configuração do serviço de envio e da política de privacidade.";
    }
  });

  contactSubmit.type = "submit";
  contactSubmit.disabled = false;
}
