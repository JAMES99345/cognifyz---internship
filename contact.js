const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#contact-form-status");
const messageInput = document.querySelector("#contact-message");
const messageCounter = document.querySelector("#message-counter");
const sentState = document.querySelector("#form-sent-state");
const editMessageButton = document.querySelector("#edit-message");

messageInput.addEventListener("input", () => {
  messageCounter.textContent = `${messageInput.value.length} / 2000`;
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.classList.add("was-validated");

  if (!contactForm.checkValidity()) {
    contactForm.querySelector(":invalid")?.focus();
    formStatus.textContent = "Please check the highlighted fields and try again.";
    return;
  }

  const values = new FormData(contactForm);
  const subject = `Cognifyz enquiry: ${values.get("topic")}`;
  const body = [
    `Name: ${values.get("name")}`,
    `Email: ${values.get("email")}`,
    `Topic: ${values.get("topic")}`,
    "",
    values.get("message"),
  ].join("\n");
  const mailto = `mailto:hello@cognifyz.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  contactForm.hidden = true;
  sentState.hidden = false;
  window.location.href = mailto;
});

editMessageButton.addEventListener("click", () => {
  sentState.hidden = true;
  contactForm.hidden = false;
  contactForm.querySelector("#contact-name").focus();
});
