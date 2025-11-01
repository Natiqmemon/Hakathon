// login
document.getElementById('login-form').addEventListener('submit', function(event) {
            event.preventDefault(); 

            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const messageElement = document.getElementById('message');

            messageElement.classList.remove('bg-green-100', 'text-green-800', 'bg-red-100', 'text-red-800');
            messageElement.textContent = '';
            messageElement.classList.add('opacity-0', 'h-0');

            if (username === '' || password === '') {
                messageElement.classList.add('bg-red-100', 'text-red-800', 'h-auto', 'py-3');
                messageElement.classList.remove('opacity-0', 'h-0');
                messageElement.textContent = 'Please enter both a username/email and a password.';
            } else if (password.length < 6) {
                messageElement.classList.add('bg-red-100', 'text-red-800', 'h-auto', 'py-3');
                messageElement.classList.remove('opacity-0', 'h-0');
                messageElement.textContent = 'Password is too short (must be at least 6 characters).';
            } else {
                messageElement.classList.add('bg-green-100', 'text-green-800', 'h-auto', 'py-3');
                messageElement.classList.remove('opacity-0', 'h-0');
                messageElement.textContent = 'Login successful! Redirecting... (This is a simulation)';

                setTimeout(() => {
                    document.getElementById('login-form').reset();
                    messageElement.classList.add('opacity-0', 'h-0');
                    messageElement.classList.remove('py-3');
                }, 3000);
            }
        });

        // sign up

        document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signupForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        clearErrors();

        if (validateForm()) {
            alert('Signup successful! (Form submitted virtually)');
            form.reset(); 
        }
    });

    function validateForm() {
        let isValid = true;
        
        if (usernameInput.value.trim() === '') {
            displayError('usernameError', 'Username cannot be empty.');
            isValid = false;
        }

        if (emailInput.value.trim() === '') {
            displayError('emailError', 'Email cannot be empty.');
            isValid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            displayError('emailError', 'Please enter a valid email address.');
            isValid = false;
        }

        if (passwordInput.value.length < 6) {
            displayError('passwordError', 'Password must be at least 6 characters long.');
            isValid = false;
        }
        
        return isValid;
    }
    
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    function displayError(elementId, message) {
        document.getElementById(elementId).textContent = message;
    }

    function clearErrors() {
        document.getElementById('usernameError').textContent = '';
        document.getElementById('emailError').textContent = '';
        document.getElementById('passwordError').textContent = '';
    }
});