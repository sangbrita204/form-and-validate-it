const form = document.getElementById("contactForm");
const toast = document.getElementById("toast");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  // Name validation
  const name = document.getElementById("name");
  if (name.value.trim().length < 2) {
    document.getElementById("nameError").style.display = "block";
    valid = false;
  } else {
    document.getElementById("nameError").style.display = "none";
  }

  // Email validation
  const email = document.getElementById("email");
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email.value.trim())) {
    document.getElementById("emailError").style.display = "block";
    valid = false;
  } else {
    document.getElementById("emailError").style.display = "none";
  }

  // Phone validation
  const phone = document.getElementById("phone");
  if (!/^[0-9]{10}$/.test(phone.value.trim())) {
    document.getElementById("phoneError").style.display = "block";
    valid = false;
  } else {
    document.getElementById("phoneError").style.display = "none";
  }

  // Message validation
  const message = document.getElementById("message");
  if (message.value.trim().length < 10) {
    document.getElementById("messageError").style.display = "block";
    valid = false;
  } else {
    document.getElementById("messageError").style.display = "none";
  }

  // If all valid
  if (valid) {
    toast.style.display = "block";
    setTimeout(() => {
      toast.style.display = "none";
    }, 2000);

    form.reset();
  }
});
