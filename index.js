// get the products from the API and display them in the grid

let products = [];
const status = document.getElementById('status');
const grid = document.getElementById('grid');
async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) {
      throw new Error("Can't conect to the server");
    }
    products = await response.json();
    status.style.display = 'none';
    displayProducts(products);

    // grid.innerHTML = products.push(response.json());
  } catch (error) {
    console.error('Error fetching products:', error);
    status.innerHTML =
      '<p>Error fetching products. Please try again later.</p>';
  }
}

function displayProducts(product) {
  grid.innerHTML = product
    .map((pro, index) => {
      return `<div class="card">
      <img src="${pro.image}" alt="${pro.title}">
      <h3>${pro.title}</h3>
      <div class="price">$${pro.price}</div>
      <div class="card-actions">
        <button class="btn btn-details">Details</button>
        <button class="btn btn-add" data-index="${index}">Add to Cart</button>
      </div>
    </div>`;
    })
    .join('');

  // add event listener to the grid to handle button clicks

  // add button
  let addButtons = document.querySelectorAll('.btn-add');
  let cartEmpty = document.getElementById('cartEmpty');
  const createRemoveButton = document.createElement('button');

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
                    <button class="btn btn-remove" onclick="removeFromCart(this)">Remove</button>
                    </div>`,
      );
    });
  });
}

fetchProducts();

function removeFromCart(btnElement) {
  btnElement.parentElement.remove();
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

