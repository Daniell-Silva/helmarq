const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
}

let cartCount = 0;
const cartCountEl = document.querySelector('#cart-count');
const toast = document.querySelector('.toast');
document.querySelectorAll('.buy-button, .mini-buy').forEach((button) => {
  button.addEventListener('click', () => {
    cartCount += 1;
    cartCountEl.textContent = cartCount;
    toast.classList.add('show');
    window.clearTimeout(window.toastTimer);
    window.toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2200);
  });
});

document.querySelectorAll('.heart').forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.toggle('liked');
    button.textContent = button.classList.contains('liked') ? '♥' : '♡';
    button.style.color = button.classList.contains('liked') ? '#ff4b0a' : '';
  });
});
