// Configuration - Replace this URL with your Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxgyXD0p3RAKJOB6ik8FinDT43qhAzSE02BYYr7jms8DVExwPXcGguoExUpaRuGPaCg/exec';

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('dataForm');
    const statusMessage = document.getElementById('statusMessage');
    const submitBtn = document.querySelector('.submit-btn');
    const btnText = document.querySelector('.btn-text');
    const btnLoading = document.querySelector('.btn-loading');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Show loading state
        setLoadingState(true);
        hideStatusMessage();
        
        try {
            // Collect form data
            const formData = new FormData(form);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone') || '',
                company: formData.get('company') || '',
                message: formData.get('message') || '',
                category: formData.get('category') || '',
                timestamp: new Date().toISOString()
            };
            
            // Validate required fields
            if (!data.name || !data.email) {
                throw new Error('Please fill in all required fields');
            }
            
            // Submit to Google Apps Script
            const response = await submitToGoogleSheets(data);
            
            if (response.success) {
                showStatusMessage('✅ Thank you! Your data has been successfully submitted.', 'success');
                form.reset();
            } else {
                throw new Error(response.error || 'Failed to submit data');
            }
            
        } catch (error) {
            console.error('Submission error:', error);
            showStatusMessage(`❌ Error: ${error.message}`, 'error');
        } finally {
            setLoadingState(false);
        }
    });

    async function submitToGoogleSheets(data) {
        try {
            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', // Required for Google Apps Script
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            // Note: With no-cors mode, we can't read the response
            // We'll assume success if no error is thrown
            return { success: true };
            
        } catch (error) {
            console.error('Network error:', error);
            return { 
                success: false, 
                error: 'Network error. Please check your connection and try again.' 
            };
        }
    }

    function setLoadingState(isLoading) {
        submitBtn.disabled = isLoading;
        
        if (isLoading) {
            btnText.style.display = 'none';
            btnLoading.style.display = 'flex';
        } else {
            btnText.style.display = 'block';
            btnLoading.style.display = 'none';
        }
    }

    function showStatusMessage(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = `status-message ${type}`;
        statusMessage.style.display = 'block';
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                hideStatusMessage();
            }, 5000);
        }
    }

    function hideStatusMessage() {
        statusMessage.style.display = 'none';
        statusMessage.className = 'status-message';
    }

    // Add real-time validation feedback
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            // Clear error state when user starts typing
            if (this.classList.contains('error')) {
                this.classList.remove('error');
            }
        });
    });

    function validateField(field) {
        const isValid = field.checkValidity();
        
        if (!isValid) {
            field.classList.add('error');
        } else {
            field.classList.remove('error');
        }
        
        return isValid;
    }

    // Form validation before submission
    function validateForm() {
        let isValid = true;
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
});

// Service Worker registration for better offline experience (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}