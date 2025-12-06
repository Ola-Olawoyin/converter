# Currency Converter

A simple, elegant web-based currency converter that converts US Dollars (USD) to British Pounds (GBP) or Euros (EUR).

## Features

- **Base Currency**: US Dollar (USD)
- **Target Currencies**: British Pound (GBP) and Euro (EUR)
- **Input Validation**:
  - Accepts only numeric values
  - Maximum amount: $1,000,000
  - Minimum amount: $0
  - Real-time error messaging
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations
- **Instant Conversion**: Convert by clicking the button or pressing Enter
- **Dynamic Updates**: Automatically updates conversion when switching between currencies

## Getting Started

### Prerequisites

No installation required! This is a static web application that runs entirely in your browser.

### Running the Application

1. **Clone or download** this repository to your local machine
2. **Navigate** to the project folder
3. **Open** `index.html` in your web browser by:
   - Double-clicking the file, or
   - Right-clicking and selecting "Open with" your preferred browser, or
   - Dragging the file into an open browser window

That's it! The application will load and be ready to use.

## Usage

1. **Enter Amount**: Type the amount in US Dollars you want to convert (up to $1,000,000)
2. **Select Currency**: Choose either British Pound (GBP) or Euro (EUR) using the radio buttons
3. **Convert**: Click the "Convert" button or press Enter
4. **View Results**: The converted amount will be displayed along with the exchange rate used

### Example

- Input: `100` USD
- Select: British Pound (GBP)
- Output: `£79.00` (at exchange rate 1 USD = 0.79 GBP)

## File Structure

```
currency-converter/
│
├── index.html          # Main HTML structure
├── style.css           # Styling and layout
├── script.js           # Conversion logic and validation
└── README.md           # This file
```

## Customization

### Updating Exchange Rates

Exchange rates are defined in `script.js`. To update them:

1. Open `script.js`
2. Locate the `exchangeRates` object (around line 2):

```javascript
const exchangeRates = {
  GBP: 0.79, // 1 USD = 0.79 GBP
  EUR: 0.92, // 1 USD = 0.92 EUR
};
```

3. Update the values with current exchange rates
4. Save the file

**Note**: For production use, consider integrating a live exchange rate API like:

- [ExchangeRate-API](https://www.exchangerate-api.com/)
- [Fixer.io](https://fixer.io/)
- [Open Exchange Rates](https://openexchangerates.org/)

### Changing Colors

The color scheme is defined in `style.css`. The main gradient colors are:

- Primary: `#667eea` (purple-blue)
- Secondary: `#764ba2` (purple)

To change the theme, search for these hex codes in `style.css` and replace them with your preferred colors.

### Adding More Currencies

To add additional currencies:

1. **Update `script.js`**:

   - Add the new currency to the `exchangeRates` object
   - Add the currency symbol to the `symbols` object in the `formatCurrency` function

2. **Update `index.html`**:
   - Add a new radio button option in the currency selector section

Example for adding Japanese Yen (JPY):

```javascript
// In script.js
const exchangeRates = {
  GBP: 0.79,
  EUR: 0.92,
  JPY: 149.5, // Add this
};

const symbols = {
  GBP: "£",
  EUR: "€",
  USD: "$",
  JPY: "¥", // Add this
};
```

```html
<!-- In index.html -->
<label class="radio-option">
  <input type="radio" name="currency" value="JPY" />
  <span>Japanese Yen (JPY)</span>
</label>
```

## Technical Details

### Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox, gradients, and transitions
- **Vanilla JavaScript**: No frameworks or libraries required

### Browser Compatibility

This application works on all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Input Validation

The application includes comprehensive validation:

- Empty input check
- Non-numeric value detection
- Negative number prevention
- Maximum value enforcement ($1,000,000)
- Real-time error feedback

## Future Enhancements

Potential features to add:

- [ ] Integration with live exchange rate APIs
- [ ] Historical exchange rate charts
- [ ] Multiple currency conversions at once
- [ ] Swap functionality (convert back to USD)
- [ ] Currency conversion history
- [ ] Dark/light theme toggle
- [ ] Save favorite currency pairs
- [ ] Offline functionality with service workers

## License

This project is open source and available for personal and commercial use.

## Author

Created as a simple, educational currency converter project.

## Support

For issues or questions, please open an issue in the project repository.

---

**Last Updated**: November 17, 2025  
**Exchange Rates Last Updated**: November 2024 (static rates - update manually)
