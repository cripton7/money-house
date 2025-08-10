document.addEventListener('DOMContentLoaded', () => {
    const transferForm = document.getElementById('transfer-form');

    if (transferForm) {
        transferForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = {
                recipientName: document.getElementById('recipient-name').value,
                recipientEmail: document.getElementById('recipient-email').value,
                recipientCountry: document.getElementById('recipient-country').value,
                amount: document.getElementById('amount').value,
            };

            localStorage.setItem('transferData', JSON.stringify(formData));

            window.location.href = 'confirmation.html';
        });
    }
});
