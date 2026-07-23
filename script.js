const password = document.getElementById("pass");
const showPassword = document.getElementById("showPassword");
const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");

showPassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        showPassword.textContent = "Hide";

    } else {

        password.type = "password";
        showPassword.textContent = "Show";

    }

});



loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const emailValue = email.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {

        alert("Please enter a valid email address.");
        return;

    }

    alert("Login Successful!");

});