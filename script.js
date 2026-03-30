document.addEventListener('DOMContentLoaded', () => {
    // Filter Buttons Interaction
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Form Validation Logic
    const form = document.getElementById('contactForm');
    
    const showError = (input, message) => {
        const formGroup = input.parentElement;
        const errorMsg = formGroup.querySelector('.error-msg');
        input.style.borderColor = '#EF4444';
        errorMsg.textContent = message;
        errorMsg.style.display = 'block';
    };

    const clearError = (input) => {
        const formGroup = input.parentElement;
        const errorMsg = formGroup.querySelector('.error-msg');
        input.style.borderColor = '#E5E7EB';
        errorMsg.textContent = '';
        errorMsg.style.display = 'none';
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        
        if (fullName.value.trim() === '') {
            showError(fullName, 'Full Name is required');
            isValid = false;
        } else { clearError(fullName); }

        if (email.value.trim() === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            showError(email, 'Valid email required');
            isValid = false;
        } else { clearError(email); }

        if (phone.value.trim() === '') {
            showError(phone, 'Phone required');
            isValid = false;
        } else { clearError(phone); }

        if (isValid) {
            const btn = form.querySelector('.submit-btn');
            btn.textContent = 'Message Sent Successfully!';
            btn.style.backgroundColor = '#10B981';
            form.reset();
            setTimeout(() => {
                btn.textContent = 'Send Message';
                btn.style.backgroundColor = '';
            }, 3000);
        }
    });

    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => clearError(input));
    });
});
