// Login credentials
const VALID_USERNAME = 'ANISA PUTRI';
const VALID_PASSWORD = 'CANTIKBANGET';

// DOM Elements
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('errorMessage');
const togglePassword = document.getElementById('togglePassword');

// Toggle password visibility
togglePassword.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;

    const eyeOpen = togglePassword.querySelector('.eye-open');
    const eyeClosed = togglePassword.querySelector('.eye-closed');

    if (type === 'password') {
        eyeOpen.style.display = 'block';
        eyeClosed.style.display = 'none';
    } else {
        eyeOpen.style.display = 'none';
        eyeClosed.style.display = 'block';
    }
});

// Handle form submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    // Validate credentials
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
        // Store login status
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('username', username);

        // Add success animation
        loginForm.classList.add('success');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 500);
    } else {
        // Show error message
        errorMessage.style.display = 'flex';
        loginForm.classList.add('shake');

        // Remove shake animation after it completes
        setTimeout(() => {
            loginForm.classList.remove('shake');
        }, 500);

        // Hide error after 3 seconds
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 3000);
    }
});

// Clear error on input
usernameInput.addEventListener('input', () => {
    errorMessage.style.display = 'none';
});

passwordInput.addEventListener('input', () => {
    errorMessage.style.display = 'none';
});
