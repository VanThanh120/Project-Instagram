const API_URL = "https://6a6316bd1bffb2ffab8bb2c2.mockapi.io/user";

const btnLogin = document.getElementById("btn-login");

btnLogin.addEventListener("click", loginUser);

function showError(inputId, errorId, message) {
    document.getElementById(inputId).classList.add("input-error");
    document.getElementById(inputId).classList.remove("input-success");
    document.getElementById(errorId).textContent = message;
}

function showSuccess(inputId, errorId) {
    document.getElementById(inputId).classList.remove("input-error");
    document.getElementById(inputId).classList.add("input-success");
    document.getElementById(errorId).textContent = "";
}

function validateForm(email, password) {
    let isValid = true;

    // Reset
    showSuccess("email", "emailError");
    showSuccess("password", "passwordError");

    // Email
    if (email === "") {
        showError("email", "emailError", "Email is required.");
        isValid = false;
    } else {
        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            showError("email", "emailError", "Invalid email format.");
            isValid = false;
        }
    }

    // Password
    if (password === "") {
        showError("password", "passwordError", "Password is required.");
        isValid = false;
    } else if (password.length < 6) {
        showError("password", "passwordError", "Password must be at least 6 characters.");
        isValid = false;
    }

    return isValid;
}

async function loginUser() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!validateForm(email, password)) {
        return;
    }

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Cannot connect to API.");
        }

        const users = await response.json();

        const currentUser = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (!currentUser) {
            showError("email", "emailError", "Incorrect email or password.");
            showError("password", "passwordError", "");
            return;
        }

        localStorage.setItem("user", JSON.stringify(currentUser));

        alert("Login successful!");

        window.location.href = "./homepage.html";

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}