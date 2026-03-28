document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    // Name Validation
    const name = document.getElementById("name");
    if (name.value.trim() === "") {
        setError(name, "Name is required");
        valid = false;
    } else {
        clearError(name);
    }

    // Email Validation
    const email = document.getElementById("email");
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.value.match(emailPattern)) {
        setError(email, "Enter a valid email");
        valid = false;
    } else {
        clearError(email);
    }

    // Password Validation
    const password = document.getElementById("password");
    if (password.value.length < 6) {
        setError(password, "Password must be at least 6 characters");
        valid = false;
    } else {
        clearError(password);
    }

    // Confirm Password
    const confirmPassword = document.getElementById("confirmPassword");
    if (confirmPassword.value !== password.value || confirmPassword.value === "") {
        setError(confirmPassword, "Passwords do not match");
        valid = false;
    } else {
        clearError(confirmPassword);
    }

    // Final check
    if (valid) {
        alert("Form submitted successfully!");
        document.getElementById("myForm").reset();
    }
});

function setError(input, message) {
    const error = input.parentElement.querySelector(".error");
    error.innerText = message;
    input.style.borderColor = "red";
}

function clearError(input) {
    const error = input.parentElement.querySelector(".error");
    error.innerText = "";
    input.style.borderColor = "#ccc";
}
