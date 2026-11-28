const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const formData = new FormData(contactForm);
    const name = formData.get("name").trim();

    formStatus.textContent =
      `Thank you, ${name}! Your message has been recorded in this demo.`;
    formStatus.classList.add("success-message");

    contactForm.reset();
  });
}
