var products = [
  { id: 1, name: "Linen Button Shirt", price: 35, oldPrice: 62, category: "Shirts", image: "photo_2026-11-19_23-25-27.jpg" },
  { id: 2, name: "Midi Wrap Dress", price: 42, category: "Dresses", image: "photo_2026-11-19_23-25-19.jpg" },
  { id: 3, name: "Classic Denim Jacket", price: 50, oldPrice: 140, category: "Jackets", image: "photo_2026-11-19_23-25-25.jpg" },
  { id: 4, name: "Leather Tote Bag", price: 24, oldPrice: 170, category: "Accessories", image: "photo_2026-11-19_23-24-16.jpg" },
  { id: 5, name: "Oversized Cotton Shirt", price: 38, category: "Shirts", image: "photo_2026-11-19_23-25-16.jpg" },
  { id: 6, name: "Summer Slip Dress", price: 44, oldPrice: 100, category: "Dresses", image: "images.jpg" }
];
var christmasOffers = [
  {
    id: 101,
    name: "Red Velvet Holiday Dress",
    oldPrice: 32,
    discount: 30,
    image: "./photo_2026-11-19_23-24-19.jpg",
  },
  {
    id: 102,
    name: "Winter Wool Trench Coat",
    oldPrice: 35,
    discount: 30,
    image: "./photo_2026-11-19_23-24-24.jpg"
  },
  {
    id: 103,
    name: "Festive Satin Midi Skirt",
    oldPrice: 45,
    discount: 30,
    image: "./photo_2026-11-19_23-24-43.jpg"
  }
];

function getOfferNewPrice(offer) {
  return Number((offer.oldPrice * (1 - offer.discount / 100)).toFixed(2));
}

function renderChristmasOffers() {
  var offersGrid = document.getElementById("offers-grid");
  if (!offersGrid) return;

  offersGrid.innerHTML = "";

  for (var i = 0; i < christmasOffers.length; i++) {
    var offer = christmasOffers[i];
    var newPrice = getOfferNewPrice(offer);

    var card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML =
      '<div class="product-image">' +
        '<img src="' + offer.image + '" alt="' + offer.name + '" loading="lazy">' +
        '<span class="badge">-' + offer.discount + '%</span>' +
      '</div>' +
      '<div class="product-info">' +
        '<h3>' + offer.name + '</h3>' +
        '<span class="product-price"><span class="old-price">$' + offer.oldPrice.toFixed(2) + '</span>$' + newPrice.toFixed(2) + '</span>' +
      '</div>' +
      '<button class="add-btn offer-add-btn" data-offer-id="' + offer.id + '">Add to Cart</button>';

    offersGrid.appendChild(card);
  }
}

function addOfferToCart(offerId) {
  for (var i = 0; i < christmasOffers.length; i++) {
    if (christmasOffers[i].id === offerId) {
      cart.push({
        id: christmasOffers[i].id,
        name: christmasOffers[i].name,
        price: getOfferNewPrice(christmasOffers[i])
      });
      updateCart();
      break;
    }
  }
}

var offersGridEl = document.getElementById("offers-grid");
if (offersGridEl) {
  offersGridEl.addEventListener("click", function (event) {
    var button = event.target.closest(".offer-add-btn");
    if (!button) return;

    addOfferToCart(Number(button.dataset.offerId));
    button.classList.add("added");
    button.textContent = "Added \u2713";
    setTimeout(function () {
      button.classList.remove("added");
      button.textContent = "Add to Cart";
    }, 1000);
  });
}

renderChristmasOffers();
var cart = [];

var productGrid = document.getElementById("product-grid");
var filterButtons = document.querySelectorAll(".filter-btn");
var categoryCards = document.querySelectorAll(".category-card");
var cartCount = document.getElementById("cart-count");
var cartItems = document.getElementById("cart-items");
var cartTotal = document.getElementById("cart-total");
var cartPanel = document.getElementById("cart-panel");
var overlay = document.getElementById("overlay");
var navLinks = document.getElementById("nav-links");

function showProducts(category) {
  productGrid.innerHTML = "";

  for (var i = 0; i < products.length; i++) {
    var product = products[i];

    if (category !== "All" && product.category !== category) {
      continue;
    }

    var card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML =
      '<div class="product-image"><img src="' + product.image + '" alt="' + product.name + '" loading="lazy"></div>' +
      '<div class="product-info"><h3>' + product.name + '</h3><span class="product-price">$' + product.price + '</span></div>' +
      '<button class="add-btn" data-id="' + product.id + '">Add to Cart</button>';

    productGrid.appendChild(card);
  }
}

function setActiveFilter(category) {
  for (var i = 0; i < filterButtons.length; i++) {
    var button = filterButtons[i];
    if (button.dataset.filter === category) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  }
  showProducts(category);
}

function updateCart() {
  var total = 0;
  cartItems.innerHTML = "";

  for (var i = 0; i < cart.length; i++) {
    total = total + cart[i].price;

    var item = document.createElement("li");
    item.innerHTML =
      '<span>' + cart[i].name + ' - $' + cart[i].price + '</span>' +
      '<button class="remove-btn" data-index="' + i + '">Remove</button>';
    cartItems.appendChild(item);
  }

  if (cart.length === 0) {
    cartItems.innerHTML = '<li class="empty">Your cart is empty. Add something you like.</li>';
  }

  cartCount.textContent = cart.length;
  cartTotal.textContent = "$" + total.toFixed(2);
}

function addToCart(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      cart.push(products[i]);
    }
  }
  updateCart();
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
}

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    setActiveFilter(this.dataset.filter);
  });
}

for (var j = 0; j < categoryCards.length; j++) {
  categoryCards[j].addEventListener("click", function () {
    setActiveFilter(this.dataset.category);
    document.getElementById("shop").scrollIntoView();
  });
}

productGrid.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-btn")) {
    addToCart(Number(event.target.dataset.id));
  }
});

cartItems.addEventListener("click", function (event) {
  if (event.target.classList.contains("remove-btn")) {
    cart.splice(Number(event.target.dataset.index), 1);
    updateCart();
  }
});

document.getElementById("cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.getElementById("menu-btn").addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

navLinks.addEventListener("click", function () {
  navLinks.classList.remove("open");
});

showProducts("All");
updateCart();
