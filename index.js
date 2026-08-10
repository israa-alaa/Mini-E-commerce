// get the products from the API and display them in the grid

let products = [];
const status = document.getElementById('status');
const grid = document.getElementById('grid');
const pagination = document.getElementById('pagination');
let currentFilteredProducts = []; 
let currentPage = 1;
const PAGE_SIZE = 6;
async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) {
      throw new Error("Can't conect to the server");
    }
    products = await response.json();
    currentFilteredProducts = [...products];
    status.style.display = 'none';
    renderCurrentPage();
  } catch (error) {
    console.error('Error fetching products:', error);
    status.innerHTML =
      '<p>Error fetching products. Please try again later.</p>';
  }
}

function renderCurrentPage() {
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;
  const paginatedProducts = currentFilteredProducts.slice(startIndex, endIndex);

  if (paginatedProducts.length > 0) {
    displayProducts(paginatedProducts);
  } else {
    grid.innerHTML = '<p class="no-products">Not available</p>';
  }

  renderPagination();
}

function renderPagination() {
  pagination.innerHTML = '';
  const totalPages = Math.max(1, Math.ceil(currentFilteredProducts.length / PAGE_SIZE));
  if (totalPages <= 1) return;

  // Previous Button
  const prev = document.createElement('button');
  prev.textContent = 'Previous';
  prev.disabled = currentPage === 1;
  prev.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      renderCurrentPage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  pagination.appendChild(prev);

  // Page Numbers
  for (let i = 1; i <= totalPages; i++) {
    const b = document.createElement('button');
    b.textContent = i;
    if (i === currentPage) b.classList.add('active');
    b.addEventListener('click', () => {
      currentPage = i;
      renderCurrentPage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    pagination.appendChild(b);
  }

  // Next Button
  const next = document.createElement('button');
  next.textContent = 'Next';
  next.disabled = currentPage === totalPages;
  next.addEventListener('click', () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderCurrentPage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  pagination.appendChild(next);
}

function displayProducts(product) {
  grid.innerHTML = product
    .map((pro, index) => {
      return `<div class="card">
      <img src="${pro.image}" alt="${pro.title}">
      <h3>${pro.title}</h3>
      <div class="price">$${pro.price}</div>
      <div class="card-actions">
        <button class="btn btn-details" data-id="${pro.id}">Details</button>
        <button class="btn btn-add" data-index="${index}">Add to Cart</button>
      </div>
    </div>`;
    })
    .join('');

  // add and remove buttons
  function addRemoveCartBtns() {
    let addButtons = document.querySelectorAll('.btn-add');
    let cartEmpty = document.getElementById('cartEmpty');
    const createRemoveButton = document.createElement('button');

    // add event listener to the grid to handle button clicks
    addButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        let index = btn.getAttribute('data-index');
        let selectedProduct = product[index];
        cartEmpty.style.display = 'none';
        cartEmpty.insertAdjacentHTML(
          'afterend',
          `
                  <div class="cart-item">
                  <p>${selectedProduct.title} - $${selectedProduct.price}</p>
                      <button class="btn btn-remove" onclick="removeFromCart(this, ${cart.length - 1})">Remove</button>
                      </div>`,
        );
        cart.push(selectedProduct);
        updateCartCount();
      });
    });
  }
  addRemoveCartBtns();
}

fetchProducts();

// remove from cart
function removeFromCart(btnElement, index) {
  btnElement.parentElement.remove();
  cart.splice(index, 1);
  updateCartCount();
}

// category filter
const categorySelect = document.getElementById('category');
if (categorySelect) {
  categorySelect.addEventListener('change', () => {
    const selectedCategory = categorySelect.value;
    if (selectedCategory === 'all') {
      displayProducts(products);
    } else if (selectedCategory === 'electronics') {
      const filteredProducts = products.filter(
        (product) => product.category === 'electronics',
      );
      displayProducts(filteredProducts);
    } else if (selectedCategory === 'jewelery') {
      const filteredProducts = products.filter(
        (product) => product.category === 'jewelery',
      );
      displayProducts(filteredProducts);
    } else if (selectedCategory === "women's clothing") {
      const filteredProducts = products.filter(
        (product) => product.category === "women's clothing",
      );
      displayProducts(filteredProducts);
    } else if (selectedCategory === "men's clothing") {
      const filteredProducts = products.filter(
        (product) => product.category === "men's clothing",
      );
      displayProducts(filteredProducts);
    }
  });
}

// search filter min and max price
const applyFilters = document.getElementById('applyFilters');
applyFilters.addEventListener('click', () => {
  const minPriceInput = document.getElementById('minPrice').value;
  const maxPriceInput = document.getElementById('maxPrice').value;

  if (maxPriceInput < minPriceInput || minPriceInput > maxPriceInput) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Check the price inputs',
    });
  } else {
    const filteredProducts = products.filter((prc) => {
      return (
        prc.price >= Number(minPriceInput) && prc.price <= Number(maxPriceInput)
      );
    });

    displayProducts(filteredProducts);
  }
});

// search bar
let search = document.getElementById('search');

search.addEventListener('input', () => {
  let searchInput = search.value.trim().toLowerCase();
  const filterSearch = products.filter((pro) => {
    return pro.title.toLowerCase().includes(searchInput);
  });

  if (filterSearch.length > 0) {
    displayProducts(filterSearch);
  } else {
    grid.innerHTML = '<p class="no-products">Not available</p>';
  }
});

// cart count

const cart = [];
function updateCartCount() {
  let totalPrice = document.getElementById('totalPrice');
  let totalQty = document.getElementById('totalQty');
  let quantity = cart.length;
  let total = 0;
  cart.forEach((item) => {
    total += item.price;
  });

  totalQty.textContent = quantity;
  totalPrice.textContent = total.toFixed(2);
}

// sort

sortPrice.addEventListener('change', () => {
  const sortPriceValue = document.getElementById('sortPrice').value;
  // let selectedValue = sortPrice.value;
  let copyProducts = [...products];
  
  if (sortPriceValue === 'asc') {
    copyProducts.sort((a, b) => a.price - b.price);
    displayProducts(copyProducts);
  } else if (sortPriceValue === 'desc') {
    copyProducts.sort((a, b) => b.price - a.price);
    displayProducts(copyProducts);
  } else {
    displayProducts(products);
  }
});

// details button

const modalOverlay = document.getElementById('modalOverlay');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-details')) {
    const productId = Number(e.target.getAttribute('data-id'));
    const selectedProduct = products.find((p) => p.id === productId);

    if (selectedProduct) {
      showModal(selectedProduct);
    }
  }
});

// close
function closeModal() {
  modalOverlay.classList.remove('open');
}

// Modal
function showModal(product) {
  modalBody.innerHTML = `
    <img src="${product.image}" alt="${product.title}">
    <h2>${product.title}</h2>
    <p style="margin: 10px 0; color: #555; font-size: 0.9rem;">${product.description}</p>
    <div class="price" style="font-weight: bold; font-size: 1.2rem; color: #2ecc71;">$${product.price}</div>
    
    <div class="modal-actions" style="margin-top: 15px; display: flex; gap: 10px; justify-content: center;">
      <button class="btn btn-add" id="modalAddToCartBtn">Add to Cart</button>
      <button class="btn btn-cancel" id="modalCancelBtn" style="background-color: #e74c3c; color: white;">Cancel</button>
    </div>
  `;

  modalOverlay.classList.add('open'); 

  // Add to Cart 
  document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
    cart.push(product);
    let cartEmpty = document.getElementById('cartEmpty');
    if (cartEmpty) cartEmpty.style.display = 'none';

    cartEmpty.insertAdjacentHTML(
      'afterend',
      `<div class="cart-item">
        <p>${product.title} - $${product.price}</p>
        <button class="btn btn-remove" onclick="removeFromCart(this, ${cart.length - 1})">Remove</button>
      </div>`
    );

    updateCartCount();
    closeModal();
  });

  // Cancel 
  document.getElementById('modalCancelBtn').addEventListener('click', closeModal);
}

// exit btn (X)
if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

// outside click
window.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});