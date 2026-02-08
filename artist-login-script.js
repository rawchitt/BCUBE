// Artist Login Form Handler
document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('artistLoginForm');
    const loginIdInput = document.getElementById('loginId');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const errorMessage = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');

    // Demo credentials (replace with actual authentication)
    const DEMO_CREDENTIALS = {
        'artist1': 'password123',
        'demo': 'demo',
        'admin': 'admin123'
    };

    // Toggle password visibility
    togglePasswordBtn.addEventListener('click', function () {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);

        // Update icon
        const eyeIcon = this.querySelector('.eye-icon');
        if (type === 'text') {
            eyeIcon.innerHTML = `
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            `;
        } else {
            eyeIcon.innerHTML = `
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            `;
        }
    });

    // Handle form submission
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const loginId = loginIdInput.value.trim();
        const password = passwordInput.value;
        const rememberMe = rememberMeCheckbox.checked;

        // Hide previous error
        errorMessage.classList.add('hidden');

        // Validate inputs
        if (!loginId || !password) {
            showError('Please fill in all fields');
            return;
        }

        // Add loading state
        const submitBtn = loginForm.querySelector('.submit-btn');
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Signing in...</span>';
        submitBtn.disabled = true;

        // Simulate authentication (replace with actual API call)
        setTimeout(() => {
            // Check credentials
            if (DEMO_CREDENTIALS[loginId] && DEMO_CREDENTIALS[loginId] === password) {
                // Successful login
                sessionStorage.setItem('isArtistAuthenticated', 'true');
                sessionStorage.setItem('artistLoginId', loginId);

                if (rememberMe) {
                    localStorage.setItem('artistLoginId', loginId);
                }

                // Add success animation
                submitBtn.innerHTML = `
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span>Success!</span>
                `;

                // Redirect to artist dashboard
                setTimeout(() => {
                    window.location.href = 'artist.html';
                }, 800);
            } else {
                // Failed login
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
                showError('Invalid login ID or password');

                // Shake the inputs
                loginIdInput.style.animation = 'shake 0.4s ease';
                passwordInput.style.animation = 'shake 0.4s ease';

                setTimeout(() => {
                    loginIdInput.style.animation = '';
                    passwordInput.style.animation = '';
                }, 400);
            }
        }, 1000);
    });

    // Show error message
    function showError(message) {
        errorText.textContent = message;
        errorMessage.classList.remove('hidden');
    }

    // Check if user was remembered
    const rememberedLoginId = localStorage.getItem('artistLoginId');
    if (rememberedLoginId) {
        loginIdInput.value = rememberedLoginId;
        rememberMeCheckbox.checked = true;
    }

    // Add input animations
    [loginIdInput, passwordInput].forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function () {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // Add keyboard navigation
    loginIdInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            passwordInput.focus();
        }
    });

    passwordInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            loginForm.dispatchEvent(new Event('submit'));
        }
    });

    // Clear error on input
    [loginIdInput, passwordInput].forEach(input => {
        input.addEventListener('input', function () {
            errorMessage.classList.add('hidden');
        });
    });

    // Add visual feedback for form validation
    loginIdInput.addEventListener('input', function () {
        if (this.value.trim() === '') {
            this.style.borderColor = 'rgba(255, 0, 128, 0.2)';
        } else {
            this.style.borderColor = 'rgba(255, 0, 128, 0.5)';
        }
    });

    passwordInput.addEventListener('input', function () {
        if (this.value === '') {
            this.style.borderColor = 'rgba(255, 0, 128, 0.2)';
        } else if (this.value.length < 6) {
            this.style.borderColor = '#ff8800';
        } else {
            this.style.borderColor = 'rgba(255, 0, 128, 0.5)';
        }
    });

    // Add particle effect on hover (optional enhancement)
    const loginCard = document.querySelector('.login-card');
    loginCard.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        this.style.setProperty('--mouse-x', `${x}px`);
        this.style.setProperty('--mouse-y', `${y}px`);
    });

    // Auto-focus on login ID field
    loginIdInput.focus();
});
