const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // evita que la página se recargue

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email");
  const message = document.getElementById("message").value.trim();

  if (name === "" || email.value === "" || message === "") {
    feedback.textContent = "Please fill in all the fields.";
  } else if (!email.checkValidity()) {
    feedback.textContent = "Please enter a valid email.";
  } else {
    feedback.textContent = "Thank you! This is a demo, so nothing was sent.";
    form.reset();
  }
});