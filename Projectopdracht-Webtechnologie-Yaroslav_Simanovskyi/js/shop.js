const shopItems = [
  {
    id: 1,
    name: "RGB Gaming Muismat",
    price: 149,
    img: "./assets/images/RGBGamingMuismat.png",
    page: "./product-GamingMuismat.html",
  },

  {
    id: 2,
    name: "Gaming Controller Houder",
    price: 50,
    img: "./assets/images/GamingControllerHouder.png",
    page: "./product-GamingControllerHouder.html",
  },

  {
    id: 3,
    name: "Headphones",
    price: 199,
    img: "./assets/images/Headphones.png",
    page: "./product-Headphones.html",
  },

  {
    id: 4,
    name: "Gaming Mouse",
    price: 170,
    img: "./assets/images/GamingMuis.png",
    page: "./product-GamingMuis.html",
  },

  {
    id: 5,
    name: "Gaming Wheel",
    price: 199,
    img: "./assets/images/Rul.png",
    page: "./product-Stuur.html",
  },

  {
    id: 6,
    name: "LED Gaming Light Bars",
    price: 99,
    img: "./assets/images/LEDGamingLightBars.png",
    page: "./product-LEDGamingLightBars.html",
  },
];

const productsGrid = document.querySelector(".products-grid");

const cart = JSON.parse(localStorage.getItem("cart")) || [];
const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function saveData() {
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

shopItems.forEach((item) => {
  productsGrid.innerHTML += `
    <article class="product-card">

      <img src="${item.img}" alt="${item.name}" />

      <button class="favorite-btn" data-id="${item.id}">
        ❤️
      </button>

      <button class="cart-btn" data-id="${item.id}">
        Add to cart 🛒
      </button>

      <div class="product-info">

        <div>
          <h2 class="namebold">
            <a href="${item.page}">
              ${item.name}
            </a>
          </h2>

          <h3 class="descriptionsmall">
            Accessory
          </h3>
        </div>

        <span class="price">
          $${item.price}
        </span>

      </div>

    </article>
  `;
});

function updateCart() {
  const cartContainer = document.querySelector(".cart-items");

  let total = 0;

  cartContainer.innerHTML = `
    <h3>🛒 Shopping Cart</h3>
  `;

  if (cart.length === 0) {
    cartContainer.innerHTML += `<p>(empty)</p>`;
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    cartContainer.innerHTML += `
      <div class="item-box">

        <img src="${item.img}" class="item-image" />

        <div class="item-info-cart">

          <h4>${item.name} (${item.quantity})</h4>

          <div class="item-bottom">

            <span>
              $${item.price} x ${item.quantity}
            </span>

            <button
              class="remove-btn"
              data-index="${index}"
              data-type="cart"
            >
              ❌
            </button>

          </div>

        </div>

      </div>
    `;
  });

  cartContainer.innerHTML += `
    <h3>Total: $${total.toFixed(2)}</h3>
  `;
}

function updateWishlist() {
  const wishlistContainer = document.querySelector(".wishlist-items");

  let total = 0;

  wishlistContainer.innerHTML = `
    <h3>❤️ Wishlist</h3>
  `;

  if (wishlist.length === 0) {
    wishlistContainer.innerHTML += `<p>(empty)</p>`;
    return;
  }

  wishlist.forEach((item, index) => {
    total += item.price;

    wishlistContainer.innerHTML += `
      <div class="item-box">

        <img src="${item.img}" class="item-image" />

        <div class="item-info-cart">

          <h4>${item.name}</h4>

          <div class="item-bottom">

            <span>$${item.price}</span>

            <button
              class="remove-btn"
              data-index="${index}"
              data-type="wishlist"
            >
              ❌
            </button>

          </div>

        </div>

      </div>
    `;
  });

  wishlistContainer.innerHTML += `
    <h3>Total: $${total.toFixed(2)}</h3>
  `;
}

document.addEventListener("click", (event) => {
  const id = Number(event.target.dataset.id);

  const product = shopItems.find((item) => item.id === id);

  if (event.target.classList.contains("cart-btn")) {
    const existing = cart.find((item) => item.id === id);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    saveData();
    updateCart();
  }

  if (event.target.classList.contains("favorite-btn")) {
    const existingIndex = wishlist.findIndex((item) => item.id === id);

    if (existingIndex !== -1) {
      wishlist.splice(existingIndex, 1);

      event.target.classList.remove("active");
    } else {
      wishlist.push(product);

      event.target.classList.add("active");
    }

    saveData();
    updateWishlist();
  }

  if (event.target.classList.contains("remove-btn")) {
    const index = Number(event.target.dataset.index);

    const type = event.target.dataset.type;

    if (type === "cart") {
      cart.splice(index, 1);

      updateCart();
    }

    if (type === "wishlist") {
      wishlist.splice(index, 1);

      updateWishlist();
    }

    saveData();
  }
});

updateCart();
updateWishlist();
