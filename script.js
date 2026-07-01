document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailGroup = emailInput.closest('.input-group');
    const passwordGroup = passwordInput.closest('.input-group');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const eyeIcon = document.getElementById('eyeIcon');
    const submitBtn = document.getElementById('submitBtn');
    const successToast = document.getElementById('successToast');

    // Email regex helper
    const isValidEmail = (email) => {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    };

    // Toggle Password Visibility
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Update Lucide Icon
        if (type === 'text') {
            eyeIcon.setAttribute('data-lucide', 'eye-off');
        } else {
            eyeIcon.setAttribute('data-lucide', 'eye');
        }
        lucide.createIcons(); // Re-render icons
    });

    // Validate Input Fields on Input
    emailInput.addEventListener('input', () => {
        if (emailInput.value.trim() !== '') {
            if (isValidEmail(emailInput.value.trim())) {
                emailGroup.classList.remove('invalid');
            }
        }
    });

    passwordInput.addEventListener('input', () => {
        if (passwordInput.value.length >= 8) {
            passwordGroup.classList.remove('invalid');
        }
    });

    // Submit Handler
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value;

        // Email validation
        if (!isValidEmail(emailValue)) {
            emailGroup.classList.add('invalid');
            isFormValid = false;
        } else {
            emailGroup.classList.remove('invalid');
        }

        // Password validation
        if (passwordValue.length < 8) {
            passwordGroup.classList.add('invalid');
            isFormValid = false;
        } else {
            passwordGroup.classList.remove('invalid');
        }

        // If validation succeeds, trigger animation and toast
        if (isFormValid) {
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Simulate API request delay
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                
                // Show Success Toast
                successToast.classList.add('show');

                // Hide Toast and reset form after 3 seconds
                setTimeout(() => {
                    successToast.classList.remove('show');
                    loginForm.reset();
                }, 3500);

            }, 1800);
        }
    });
});
