
const cartCountEl = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartIcon = document.getElementById('cart-icon');
const cartModal = document.getElementById('cart-modal');
const cartItemsList = document.getElementById('cart-items-list');
const closeCartBtn = document.getElementById('close-cart');

let count = 0;
let cartItems = [];

addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const name = button.getAttribute('data-name');
    const price = button.getAttribute('data-price');
    const image = button.getAttribute('data-image');

    // Add to cart
    cartItems.push({ name, price, image });
    count++;
    cartCountEl.textContent = count;
    cartCountEl.style.display = 'inline-block';
  });
});

cartIcon.addEventListener('click', () => {
  cartItemsList.innerHTML = ''; 

  if (cartItems.length === 0) {
    cartItemsList.innerHTML = '<p>Your cart is empty.</p>';
  } else {
    cartItems.forEach(item => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'cart-item';

      itemDiv.innerHTML = `
        <div class="item-info">
          <p><strong>${item.name}</strong></p>
          <p>${item.price}</p>
        </div>
        <div class="item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
      `;

      cartItemsList.appendChild(itemDiv);
    });
  }

  cartModal.style.display = 'block';
});

closeCartBtn.addEventListener('click', () => {
  cartModal.style.display = 'none';
});


window.addEventListener('click', (e) => {
  if (!cartIcon.contains(e.target)) {
    cartModal.style.display = 'none';
  }
});


const pageButtons = document.querySelectorAll('.page-btn');
  const chevrons = document.querySelectorAll('.chevron');
  let currentPage = 3;
  const totalPages = 4;

  function setActivePage(page) {
    currentPage = page;
    pageButtons.forEach(btn => {
      btn.classList.remove('active');
      if (parseInt(btn.dataset.page) === page) {
        btn.classList.add('active');

        // pop animation
        btn.classList.remove('popping'); 
        void btn.offsetWidth; 
        btn.classList.add('popping');
      }
    });
  }

  pageButtons.forEach(button => {
    button.addEventListener('click', () => {
      const page = parseInt(button.getAttribute('data-page'));
      setActivePage(page);
    });
  });

  chevrons.forEach(chevron => {
    chevron.addEventListener('click', () => {
      if (chevron.dataset.page === 'prev' && currentPage > 1) {
        setActivePage(currentPage - 1);
      } else if (chevron.dataset.page === 'next' && currentPage < totalPages) {
        setActivePage(currentPage + 1);
      }
    });
  });

  //  categories panel
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("regular"); 
  const categories = document.querySelector(".categories");

  if (menuBtn && categories) {
    menuBtn.addEventListener("click", () => {
      categories.classList.toggle("active");
    });
  }

  
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && categories.classList.contains("active")) {
      categories.classList.remove("active");
    }
  });
});
