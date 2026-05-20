# Botticelli Gallery

## Topic

A small art gallery website about Sandro Botticelli and his paintings.

## Pages

- Home
- About
- Paintings
- Timeline
- Contact

## JavaScript & jQuery Features

- **Contact Form Validation**: Name, email, and message fields are validated in real time with success/error icons.
- **Register Form Validation**: Name, email, password (min 6 chars), and confirm password (must match) validated in the modal with real-time feedback.
- **Modal Popup**: Sign In / Register modal opens from the nav link. Tabs switch between forms. Uses jQuery `.show()` and `.hide()`.
- **Gallery Filtering**: Paintings page has filter buttons (All, Mythological, Religious, Portraits & Drawings). Uses jQuery `.filter()`, `.fadeIn()`, `.fadeOut()`.

## jQuery Methods Used

`.show()`, `.hide()`, `.fadeIn()`, `.fadeOut()`, `.filter()`, `.click()`, `.on()`, `.addClass()`, `.removeClass()`, `.siblings()`, `.closest()`, `.val()`, `.attr()`, `.each()`, `.submit()`, `.trigger()`, `.is()`

## How to Use

1. Browse the Home page for an introduction to Botticelli.
2. On the Paintings page, click filter buttons to show paintings by category.
3. On the Contact page, fill in the form — validation feedback appears as you type.
4. Click "Sign In" in the nav bar to open the modal. Switch to Register to create an account.

## Files

- `index.html`, `about.html`, `paintings.html`, `timeline.html`, `contact.html`
- `css/style.css`
- `js/script.js`
- `images/`