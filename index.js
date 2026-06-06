const form = document.querySelector('form');
const firstNameInput = document.getElementById('First-name');
const lastNameInput = document.getElementById('Last-name');
const nationalityInput = document.getElementById('Nationality');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const errorMessageDisplay = document.getElementById('error-message');
const dobInput = document.getElementById('Date_of_Birth');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const nationality = nationalityInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const dob = dobInput.value.trim();
    const selectedGender = form.querySelector('input[name="gender"]:checked');

    const nameRegex = /^[A-Za-z]+$/;

    if (!nameRegex.test(firstName)) {
        errorMessageDisplay.textContent = 'Please enter a valid first name.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    if (!nameRegex.test(lastName)) {
        errorMessageDisplay.textContent = 'Please enter a valid last name.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    if (nationality === "") {
        errorMessageDisplay.textContent = 'Please enter nationality.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    if (!selectedGender) {
        errorMessageDisplay.textContent = 'Please select gender.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorMessageDisplay.textContent = 'Please enter a valid email address.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    if (password.length < 8) {
        errorMessageDisplay.textContent = 'Password must be at least 8 characters long.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    if (!/[A-Z]/.test(password)) {
        errorMessageDisplay.textContent = 'Password must contain at least one uppercase letter.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    if (!/[a-z]/.test(password)) {
        errorMessageDisplay.textContent = 'Password must contain at least one lowercase letter.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    if (!/[0-9]/.test(password)) {
        errorMessageDisplay.textContent = 'Password must contain at least one number.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        errorMessageDisplay.textContent = 'Password must contain at least one special character.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    if (password !== confirmPassword) {
        errorMessageDisplay.textContent = 'Passwords do not match.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    if (dob === "") {
        errorMessageDisplay.textContent = 'Please enter date of birth.';
        errorMessageDisplay.style.color = 'red';
        return;
    }

    errorMessageDisplay.style.color = 'green';
    errorMessageDisplay.textContent = 'Registration Successful! 🎉';
});