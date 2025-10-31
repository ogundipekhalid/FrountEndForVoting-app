// Form handling and facial upload functionality
document.addEventListener('DOMContentLoaded', function() {
    // Handle facial upload preview
    const facialUpload = document.getElementById('facialUpload');
    const facialPreview = document.getElementById('facialPreview');
    const uploadPlaceholder = document.querySelector('.upload-placeholder');

    if (facialUpload && facialPreview) {
        facialUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    facialPreview.src = e.target.result;
                    facialPreview.style.display = 'block';
                    uploadPlaceholder.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Handle voter form submission
    const voterForm = document.getElementById('voterForm');
    if (voterForm) {
        voterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(voterForm);
            const data = {
                fullName: formData.get('fullName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                matricNumber: formData.get('matricNumber'),
                password: formData.get('password'),
                // facialUpload: formData.get('facialUpload')
            };

            // Validate form
            if (validateForm(data)) {
                // Simulate form submission
                showSuccessMessage('Voter registration submitted successfully!');
                voterForm.reset();
                if (facialPreview) {
                    facialPreview.style.display = 'none';
                    uploadPlaceholder.style.display = 'block';
                }
            }
        });
    }

    // Handle candidate form submission
    const candidateForm = document.getElementById('candidateForm');
    if (candidateForm) {
        candidateForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(candidateForm);
            const data = {
                fullName: formData.get('fullName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                party: formData.get('party'),
                constituency: formData.get('constituency'),
                facialUpload: formData.get('facialUpload')
            };

            // Validate form
            if (validateForm(data)) {
                // Simulate form submission
                showSuccessMessage('Candidate registration submitted successfully!');
                candidateForm.reset();
                if (facialPreview) {
                    facialPreview.style.display = 'none';
                    uploadPlaceholder.style.display = 'block';
                }
            }
        });
    }

    // Form validation function
    function validateForm(data) {
        let isValid = true;
        const errors = [];

        // Check if all required fields are filled
        for (let key in data) {
            if (!data[key] || data[key].trim() === '') {
                errors.push(`${key.replace(/([A-Z])/g, ' $1').toLowerCase()} is required`);
                isValid = false;
            }
        }

        // Email validation
        if (data.email && !isValidEmail(data.email)) {
            errors.push('Please enter a valid email address');
            isValid = false;
        }

        // Phone validation
        if (data.phone && !isValidPhone(data.phone)) {
            errors.push('Please enter a valid phone number');
            isValid = false;
        }

        // Show errors if any
        if (!isValid) {
            showErrorMessage(errors.join('\n'));
        }

        return isValid;
    }

    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Phone validation helper
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }

    // Success message function
    function showSuccessMessage(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'message success-message';
        successDiv.textContent = message;
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #00e676, #00b0ff);
            color: #121212;
            padding: 15px 25px;
            border-radius: 10px;
            font-weight: 600;
            z-index: 10000;
            box-shadow: 0 10px 25px rgba(0, 230, 118, 0.3);
            animation: slideIn 0.5s ease;
        `;

        document.body.appendChild(successDiv);

        // Remove message after 3 seconds
        setTimeout(() => {
            successDiv.style.animation = 'slideOut 0.5s ease';
            setTimeout(() => {
                document.body.removeChild(successDiv);
            }, 500);
        }, 3000);
    }

    // Error message function
    function showErrorMessage(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'message error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #ff4757, #ff3838);
            color: #ffffff;
            padding: 15px 25px;
            border-radius: 10px;
            font-weight: 600;
            z-index: 10000;
            box-shadow: 0 10px 25px rgba(255, 71, 87, 0.3);
            animation: slideIn 0.5s ease;
        `;

        document.body.appendChild(errorDiv);

        // Remove message after 4 seconds
        setTimeout(() => {
            errorDiv.style.animation = 'slideOut 0.5s ease';
            setTimeout(() => {
                document.body.removeChild(errorDiv);
            }, 500);
        }, 4000);
    }

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}); 