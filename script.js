const form = document.getElementById("registrationForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const fullNameError = document.getElementById("fullNameError");
const emailError = document.getElementById("emailError");
const successMessage = document.getElementById("successMessage");

fullNameInput.addEventListener("input", function () {
  fullNameError.textContent = "";
});

emailInput.addEventListener("input", function () {
  emailError.textContent = "";
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  successMessage.textContent = "";

  let isValid = true;

  if (fullNameInput.value.trim() === "") {
    fullNameError.textContent = "Full Name is required.";
    isValid = false;
  } else {
    fullNameError.textContent = "";
  }

  if (emailInput.value.trim() === "") {
    emailError.textContent = "Email Address is required.";
    isValid = false;
  } else {
    emailError.textContent = "";
  }

  if (isValid) {
    successMessage.textContent = "Registration submitted successfully!";
    form.reset();
  }
});
