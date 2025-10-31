// login.js

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const errorMsg = document.getElementById('login-error');

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorMsg.textContent = '';

        const email = loginForm.elements['email'].value.trim();
        const password = loginForm.elements['password'].value;

        if (!email || !password) {
            errorMsg.textContent = 'Please enter both email and password.';
            return;
        }

        try {
            // Replace with your actual API endpoint
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            if (!response.ok) {
                const data = await response.json();
                errorMsg.textContent = data.message || 'Login failed. Please try again.';
                return;
            }

            // On successful login, redirect or update UI as needed
            window.location.href = '/dashboard.html';
        } catch (error) {
            errorMsg.textContent = 'An error occurred. Please try again later.';
        }
    });
});