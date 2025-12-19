document.body.classList.remove('dark-mode');

document.addEventListener('DOMContentLoaded', () => {

  /* ===============================
     BACK TO TOP BUTTON
  =============================== */
  const backToTop = document.createElement('button');
  backToTop.textContent = '↑ Top';
  backToTop.className = 'back-to-top';
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', () => {
    backToTop.style.display = window.scrollY > 200 ? 'block' : 'none';
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===============================
     THEME TOGGLE
  =============================== */
  const themeToggle = document.createElement('button');
  themeToggle.textContent = '🌙';
  themeToggle.className = 'theme-toggle';

  const navCart = document.querySelector('.nav-cart');
  navCart.parentElement.insertBefore(themeToggle, navCart);

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggle.textContent =
      document.body.classList.contains('dark-mode') ? '☀' : '🌙';
  });

  /* ===============================
     CART LOGIC
  =============================== */
  let cartItems = [];
  let cartCount = 0;

  let cartBadge = navCart.querySelector('.cart-count');
  if (!cartBadge) {
    cartBadge = document.createElement('span');
    cartBadge.className = 'cart-count';
    cartBadge.textContent = '0';
    navCart.appendChild(cartBadge);
  }

  // Add cart buttons to all product cards
  const products = document.querySelectorAll('.product-card, .product-cards');

  products.forEach(product => {
    if (!product.querySelector('.add-to-cart')) {
      const btn = document.createElement('button');
      btn.className = 'add-to-cart';
      btn.textContent = 'Add to Cart';
      product.style.position = 'relative';
      product.appendChild(btn);

      btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card flip

        const title = product.querySelector('h3, h4, .product-title')?.innerText || 'Product';
        const img = product.querySelector('img')?.src || '';
        cartItems.push({ title, img });
        cartCount++;
        cartBadge.textContent = cartCount;

        // Flash animation using CSS class
        const flash = document.createElement('span');
        flash.className = 'cart-flash';
        flash.textContent = '+1';
        product.appendChild(flash);
        setTimeout(() => flash.remove(), 800);
      });
    }
  });

  /* ===============================
     FLIP ON CLICK
  =============================== */
  const flipCards = document.querySelectorAll('.flip-inner');

  flipCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Prevent flip when clicking interactive elements
      if (
        e.target.closest('.add-to-cart') ||
        e.target.closest('a') ||
        e.target.closest('button')
      ) return;

      // Optional: flip only one card at a time
      flipCards.forEach(c => c !== card && c.classList.remove('flipped'));
      card.classList.toggle('flipped');
    });
  });

});
