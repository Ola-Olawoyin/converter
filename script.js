// Exchange rates (as of November 2024 - you can update these)
const exchangeRates = {
    GBP: 0.79,  // 1 USD = 0.79 GBP
    EUR: 0.92   // 1 USD = 0.92 EUR
};

// Get DOM elements
const usdInput = document.getElementById('usdAmount');
const convertBtn = document.getElementById('convertBtn');
const resultSection = document.getElementById('resultSection');
const resultValue = document.getElementById('resultValue');
const exchangeRateDisplay = document.getElementById('exchangeRate');
const errorMessage = document.getElementById('errorMessage');
const currencyRadios = document.querySelectorAll('input[name="currency"]');

// Function to get selected currency
function getSelectedCurrency() {
    const selectedRadio = document.querySelector('input[name="currency"]:checked');
    return selectedRadio ? selectedRadio.value : 'GBP';
}

// Function to format currency
function formatCurrency(amount, currency) {
    const symbols = {
        GBP: '£',
        EUR: '€',
        USD: '$'
    };
    return `${symbols[currency]}${amount.toFixed(2)}`;
}

// Function to validate input
function validateInput(value) {
    errorMessage.textContent = '';

    if (value === '' || value === null) {
        errorMessage.textContent = 'Please enter an amount';
        return false;
    }

    const numValue = Number.parseFloat(value);

    if (Number.isNaN(numValue)) {
        errorMessage.textContent = 'Please enter a valid number';
        return false;
    }

    if (numValue < 1) {
        errorMessage.textContent = 'Minimum amount is $1';
        return false;
    }

    if (numValue > 1000000) {
        errorMessage.textContent = 'Maximum amount is $1,000,000';
        return false;
    }

    return true;
}

// Function to perform conversion
function convertCurrency() {
    const usdAmount = Number.parseFloat(usdInput.value);

    if (!validateInput(usdInput.value)) {
        resultValue.textContent = '--';
        exchangeRateDisplay.textContent = '';
        return;
    }

    const selectedCurrency = getSelectedCurrency();
    const rate = exchangeRates[selectedCurrency];
    const convertedAmount = usdAmount * rate;

    // Display result with animation
    resultValue.style.opacity = '0';

    setTimeout(() => {
        resultValue.textContent = formatCurrency(convertedAmount, selectedCurrency);
        exchangeRateDisplay.textContent = `Exchange rate: 1 USD = ${rate} ${selectedCurrency}`;
        resultValue.style.opacity = '1';
    }, 150);
}

// Event listeners
convertBtn.addEventListener('click', convertCurrency);

// Allow conversion on Enter key press
usdInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convertCurrency();
    }
});

// Clear error message when user starts typing
usdInput.addEventListener('input', () => {
    if (errorMessage.textContent) {
        errorMessage.textContent = '';
    }
});

// Update conversion when currency selection changes (if there's already a value)
currencyRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        if (usdInput.value && validateInput(usdInput.value)) {
            convertCurrency();
        }
    });
});

// Add smooth transition for result value
resultValue.style.transition = 'opacity 0.15s ease';
