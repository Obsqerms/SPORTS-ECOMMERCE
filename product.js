const buyButtons = document.querySelectorAll('.buy-now');
const popup = document.getElementById('popup');
const popupOverlay = document.getElementById('popupOverlay');
const popupProductName = document.getElementById('popupProductName');
const popupProductPrice = document.getElementById('popupProductPrice');
const popupQuantity = document.getElementById('popupQuantity');
const confirmOrderButton = document.getElementById('confirmOrderButton');

// Show popup
buyButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const productName = button.getAttribute('data-name');
    const productPrice = button.getAttribute('data-price');
    popupProductName.textContent = `Product: ${productName}`;
    popupProductPrice.textContent = `Price: ₱${productPrice}`;
    popup.style.display = 'block';
    popupOverlay.style.display = 'block';
  });
});

// Confirm order and hide popup
confirmOrderButton.addEventListener('click', () => {
  const quantity = popupQuantity.value;
  const price = parseFloat(popupProductPrice.textContent.split('₱')[1]);
  alert(`Order Confirmed!\n${popupProductName.textContent}\nQuantity: ${quantity}\nTotal: ₱${quantity * price}`);
  popup.style.display = 'none';
  popupOverlay.style.display = 'none';
});

// Hide popup when clicking overlay
popupOverlay.addEventListener('click', () => {
  popup.style.display = 'none';
  popupOverlay.style.display = 'none';
});
