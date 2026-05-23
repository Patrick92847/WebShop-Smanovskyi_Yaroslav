const cart =
  JSON.parse(localStorage.getItem("cart")) || [];

const wishlist =
  JSON.parse(localStorage.getItem("wishlist")) || [];

const productTitle =
  document.querySelector(".product-title");

const productImage =
  document.querySelector(".product-image");

const product = {
  name: productTitle.textContent.trim(),

  price: parseFloat(
    productTitle.dataset.price,
  ),

  img: productImage.src,
};

const cartButton =
  document.querySelector(".cart-button");

const wishlistButton =
  document.querySelector(".wishlist-button");

function saveData() {
  localStorage.setItem(
    "cart",
    JSON.stringify(cart),
  );

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist),
  );
}

cartButton.addEventListener("click", () => {
  const existing = cart.find(
    (item) => item.name === product.name,
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,

      quantity: 1,
    });
  }

  saveData();

  alert("Added to cart!");
});

const existsInWishlist = wishlist.find(
  (item) => item.name === product.name,
);

if (existsInWishlist) {
  wishlistButton.classList.add("active");
}

wishlistButton.addEventListener("click", () => {
  const existingIndex = wishlist.findIndex(
    (item) => item.name === product.name,
  );

  if (existingIndex !== -1) {
    wishlist.splice(existingIndex, 1);

    wishlistButton.classList.remove("active");

    alert("Removed from wishlist!");
  } else {
    wishlist.push(product);

    wishlistButton.classList.add("active");

    alert("Added to wishlist!");
  }

  saveData();
});