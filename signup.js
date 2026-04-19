// signup.js - Sign Up page functionality

// Toggle password visibility
function togglePassword(fieldId, iconId) {
    const passwordInput = document.getElementById(fieldId);
    const toggleIcon = document.getElementById(iconId);
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Handle signup form submission
function handleSignup(event) {
    event.preventDefault();
    
    // Get form values
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const institution = document.getElementById('institution').value;
    const role = document.getElementById('role').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const termsAccepted = document.getElementById('terms').checked;
    
    const signupBtn = document.querySelector('.signup-btn');
    
    // Reset error styles
    resetErrors();
    
    // Validation
    let isValid = true;
    let errorMessage = '';
    
    if (!firstName) {
        showFieldError('firstName');
        isValid = false;
        errorMessage = 'Please enter your first name';
    } else if (!lastName) {
        showFieldError('lastName');
        isValid = false;
        errorMessage = 'Please enter your last name';
    } else if (!email) {
        showFieldError('email');
        isValid = false;
        errorMessage = 'Please enter your email address';
    } else if (!isValidEmail(email)) {
        showFieldError('email');
        isValid = false;
        errorMessage = 'Please enter a valid email address';
    } else if (!institution) {
        showFieldError('institution');
        isValid = false;
        errorMessage = 'Please enter your institution/organization';
    } else if (!role) {
        showFieldError('role');
        isValid = false;
        errorMessage = 'Please select your role';
    } else if (!password) {
        showFieldError('password');
        isValid = false;
        errorMessage = 'Please create a password';
    } else if (password.length < 6) {
        showFieldError('password');
        isValid = false;
        errorMessage = 'Password must be at least 6 characters';
    } else if (!confirmPassword) {
        showFieldError('confirmPassword');
        isValid = false;
        errorMessage = 'Please confirm your password';
    } else if (password !== confirmPassword) {
        showFieldError('confirmPassword');
        isValid = false;
        errorMessage = 'Passwords do not match';
    } else if (!termsAccepted) {
        isValid = false;
        errorMessage = 'Please accept the Terms of Service and Privacy Policy';
    }
    
    if (!isValid) {
        showToast(errorMessage, true);
        return;
    }
    
    // Show loading state
    signupBtn.classList.add('loading');
    
    // Simulate API call
    setTimeout(function() {
        signupBtn.classList.remove('loading');
        
        // Store user data in localStorage (for login to use)
        const userData = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            institution: institution,
            role: role,
            password: password, // In a real app, this would be hashed
            registeredAt: new Date().toISOString()
        };
        
        localStorage.setItem('userData', JSON.stringify(userData));
        
        showToast('Account created successfully! Redirecting to login...', false);
        
        // Redirect to login page after 2 seconds
        setTimeout(function() {
            window.location.href = 'login.html';
        }, 2000);
    }, 1000);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show field error
function showFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.add('error');
        field.addEventListener('focus', function() {
            this.classList.remove('error');
        }, { once: true });
    }
}

// Reset all error styles
function resetErrors() {
    const errorFields = document.querySelectorAll('.input-wrapper input.error, .input-wrapper select.error');
    errorFields.forEach(function(field) {
        field.classList.remove('error');
    });
}

// Show toast notification
let toastTimeout = null;

function showToast(message, isError) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    if (toastTimeout) {
        clearTimeout(toastTimeout);
        toastTimeout = null;
    }
    
    toast.classList.remove('show');
    toast.classList.remove('error');
    toast.textContent = message;
    
    if (isError) {
        toast.classList.add('error');
    }
    
    setTimeout(function() {
        toast.classList.add('show');
    }, 10);
    
    toastTimeout = setTimeout(function() {
        toast.classList.remove('show');
        toastTimeout = null;
    }, 3000);
}

// Terms and Privacy handlers
function showTerms() {
    showToast('Terms of Service - EduPulse is committed to protecting your data.', false);
}

function showPrivacy() {
    showToast('Privacy Policy - We never share your personal information with third parties.', false);
}

// Clear form (optional utility function)
function clearForm() {
    document.getElementById('signupForm').reset();
    resetErrors();
}

// Load any pre-filled data (optional)
document.addEventListener('DOMContentLoaded', function() {
    // Remove error class on input focus for all fields
    const inputs = document.querySelectorAll('.input-wrapper input, .input-wrapper select');
    inputs.forEach(function(input) {
        input.addEventListener('focus', function() {
            this.classList.remove('error');
        });
    });
});