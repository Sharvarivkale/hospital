document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    const patientCountDisplay = document.getElementById('patientCount');
    const successToast = document.getElementById('successToast');
    
    // Initialize count from localStorage or default to 0
    let patientCount = parseInt(localStorage.getItem('patientCount')) || 0;
    
    // Update initial UI
    updateCounterDisplay();

    // Handle Form Submission
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simulate form data collection
        const formData = {
            fullName: document.getElementById('fullName').value,
            dob: document.getElementById('dob').value,
            gender: document.getElementById('gender').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value
        };

        // In a real app, you'd send this to a server
        console.log('Patient Registered:', formData);

        // Increment counter
        patientCount++;
        
        // Save to localStorage
        localStorage.setItem('patientCount', patientCount);

        // Update UI
        updateCounterDisplay();
        showSuccessNotification();
        registrationForm.reset();
    });

    function updateCounterDisplay() {
        // Animate counter if possible or just update text
        patientCountDisplay.textContent = patientCount;
    }

    function showSuccessNotification() {
        const toast = new bootstrap.Toast(successToast);
        toast.show();
    }
});
