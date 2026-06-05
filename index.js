
const form = document.querySelector('form');
const firstNameInput = document.getElementById('First-name');
const lastNameInput = document.getElementById('Last-name');
const nationalityInput = document.getElementById('Nationality');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById(' confirm password'); 
const errorMessageDisplay = document.getElementById('error-message');
const selectedGender = document.querySelector('input[name="gender"]:checked');

 loginform.addEventListener('submit',function(event){ event.preventDefault});
    

   
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const nationality = nationalityInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    
  
 let errors = [];


    const nameRegex = /^[A-Za-z]+$/;
    if (!nameRegex.test(firstName)) {
        errors.push("First Name must contain only letters.");
    }
    if (!nameRegex.test(lastName)) {
        errors.push("Last Name must contain only letters.");
    }

    
    if (nationality === "") {
        errors.push("Nationality is required.");
    }

    
    if (!selectedGender) {
        errors.push("Please select a gender.");
    }

    // Email must be valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    //  Password Requirements
    if (password.length < 8) {
        errors.push("Password must be at least 8 characters long.");
    }
    if (!/[A-Z]/.test(password)) {
        errors.push("Password must contain at least one uppercase letter.");
    }
    if (!/[a-z]/.test(password)) {
        errors.push("Password must contain at least one lowercase letter.");
    }
    if (!/[0-9]/.test(password)) {
        errors.push("Password must contain at least one number.");
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        errors.push("Password must contain at least one special character.");
    }

    
    if (password !== confirmPassword) {
        errors.push("Passwords do not match.");
    }

    
    
    if (errors.length > 0) {
        // If there are errors, show the first one (or join them all with breaks)
        errorMessageDisplay.style.color = "red";
        errorMessageDisplay.innerHTML = errors.join("<br>");
        errorMessageDisplay.style.display = "block";
    } else {
        
        errorMessageDisplay.style.color = "green";
        errorMessageDisplay.innerHTML = "Registration Successful! 🎉";
        errorMessageDisplay.style.display = "block";
        
        
        
    }
