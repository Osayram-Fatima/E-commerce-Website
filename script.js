import productArray from "./productarray.js";
let productParent = document.querySelector(".productCards");
let subTotalPrice = 0;

// ==================== PRODUCT CARD ====================
let product = (img = "", title = "", price = 0, rating) => {
  const newproduct = document.createElement("div");
  newproduct.className = "product";

  const newheart = document.createElement("button");
  newheart.className = "heartBtn";
  newheart.textContent = "♡";

  newheart.addEventListener("click", () => {
    newheart.classList.toggle("active");
    console.log("heart clicked");
    newheart.textContent = newheart.classList.contains("active") ? "♥" : "♡";

    if (newheart.classList.contains("active")) {
      var targetImg = newheart.closest(".product").children[1].src;
      var targetTitle =
        newheart.closest(".product").children[2].children[0].innerText;
      var targetPrice =
        newheart.closest(".product").children[2].children[1].innerText;

      let newtargetPrice = targetPrice.replaceAll("$", "");
      newtargetPrice = newtargetPrice.replaceAll(" ", "");
      newtargetPrice = Number(newtargetPrice);

      subTotalPrice = subTotalPrice + newtargetPrice;

      cartProduct(targetImg, targetTitle, targetPrice, newheart);
      saveCartToStorage();
    }
  });

  const newimg = document.createElement("img");
  newimg.src = img;

  const newDetails = document.createElement("div");
  newDetails.className = "details";

  const newMainHeading = document.createElement("h2");
  newMainHeading.textContent = title;
  newDetails.appendChild(newMainHeading);

  const newPrice = document.createElement("h2");
  newPrice.textContent = `$ ${price}`;
  newDetails.appendChild(newPrice);

  const newspan = document.createElement("span");
  newspan.textContent = "★★★★★";
  newspan.className = "rating";

  const newSmall = document.createElement("small");
  newSmall.textContent = `(${rating})`;
  newspan.appendChild(newSmall);
  newDetails.appendChild(newspan);

  const newcart = document.createElement("div");
  newcart.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h12V6.375c0-1.036-.84-1.875-1.875-1.875h-8.25ZM13.5 15h-12v2.625c0 1.035.84 1.875 1.875 1.875h.375a3 3 0 1 1 6 0h3a.75.75 0 0 0 .75-.75V15Z"></path>
    <path d="M8.25 19.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0ZM15.75 6.75a.75.75 0 0 0-.75.75v11.25c0 .087.015.17.042.248a3 3 0 0 1 5.958.464c.853-.175 1.522-.935 1.464-1.883a18.659 18.659 0 0 0-3.732-10.104 1.837 1.837 0 0 0-1.47-.725H15.75Z"></path>
    <path d="M19.5 19.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"></path></svg>`;
  newcart.className = "addToCart";

  const newcartbtn = document.createElement("button");
  newcartbtn.innerText = "Add to Cart";
  newcart.appendChild(newcartbtn);

  newcart.addEventListener("click", () => {
    var targetImg = newheart.closest(".product").children[1].src;
    var targetTitle =
      newcart.closest(".product").children[2].children[0].innerText;
    var targetPrice =
      newcart.closest(".product").children[2].children[1].innerText;

    let newtargetPrice = targetPrice.replaceAll("$", "");
    newtargetPrice = newtargetPrice.replaceAll(" ", "");
    newtargetPrice = Number(newtargetPrice);

    subTotalPrice = subTotalPrice + newtargetPrice;

    cartProduct(targetImg, targetTitle, targetPrice);
    saveCartToStorage();
  });

  newproduct.appendChild(newheart);
  newproduct.appendChild(newimg);
  newproduct.appendChild(newDetails);
  newproduct.appendChild(newcart);

  productParent.appendChild(newproduct);
};

// ==================== RENDER ALL PRODUCTS ====================
function renderProducts(products) {
  productParent.innerHTML = "";
  products.forEach((item) => {
    product(item.img, item.title, item.price, item.rating);
  });
}

// Initial render
renderProducts(productArray);

// ==================== SEARCH FUNCTIONALITY ====================
let searchBtn = document.querySelector(".searchIcon");
let searchInput = document.querySelector(".searchInput");

function performSearch() {
  let searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === "") {
    renderProducts(productArray);
    return;
  }

  let filteredProducts = productArray.filter((item) => {
    return item.title.toLowerCase().includes(searchTerm);
  });

  console.log("Search result:", filteredProducts);

  if (filteredProducts.length > 0) {
    renderProducts(filteredProducts);
  } else {
    productParent.innerHTML = `
      <div style="text-align: center; padding: 3rem; grid-column: 1/-1;">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 3rem; color: #d1d5db; margin-bottom: 1rem;"></i>
        <h3 style="color: #6b7280; margin-bottom: 0.5rem;">No products found</h3>
        <p style="color: #9ca3af;">Try searching with different keywords</p>
      </div>
    `;
  }
}

// Search button click
searchBtn.addEventListener("click", () => {
  performSearch();
});

// Search on Enter key press
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    performSearch();
  }
});

// ==================== PRODUCT SUGGESTIONS (DATALIST) ====================
let productSuggestions = document.querySelector("#productSuggestions");
productArray.forEach((product) => {
  let option = document.createElement("option");
  option.value = product.title;
  productSuggestions.appendChild(option);
});

// ==================== SAVE CART TO LOCALSTORAGE ====================
function saveCartToStorage() {
  let cartItems = [];
  let cartCards = document.querySelectorAll(".cart-card");

  cartCards.forEach(card => {
    let img = card.querySelector(".cart-card-left img").src;
    let title = card.querySelector(".product-info h2").textContent;
    let priceText = card.querySelector(".price").textContent;
    let qty = parseInt(card.querySelector(".count").textContent);

    let totalPriceValue = parseFloat(priceText.replace("$", "").trim());
    let unitPrice = totalPriceValue / qty;

    cartItems.push({
      id: Date.now() + Math.random(),
      title: title,
      price: unitPrice,
      quantity: qty,
      image: img
    });
  });

  localStorage.setItem("shopEaseCart", JSON.stringify(cartItems));
  console.log("Cart saved to storage:", cartItems);
}

// ==================== CART ====================
let cartList = document.querySelector(".cart-products-list");
let totalPrice = 0;
let charges = 10;
let finalAmount = 0;

let cartProduct = (img = "", title = "", price = 0, heart = "") => {
  let updatedPrice = 0;
  let newUpdatedPrice = 0;
  updatedPrice = price.replaceAll("$", "");
  updatedPrice = updatedPrice.replaceAll(" ", "");
  updatedPrice = Number(updatedPrice);

  newUpdatedPrice = updatedPrice;
  totalPrice = totalPrice + updatedPrice;
  finalAmount = totalPrice + 10;
  let count = 1;

  const newCard = document.createElement("div");
  newCard.className = "cart-card";

  const cartCardLeft = document.createElement("div");
  cartCardLeft.className = "cart-card-left";

  const productImage = document.createElement("img");
  productImage.src = img;
  cartCardLeft.appendChild(productImage);
  newCard.appendChild(cartCardLeft);

  const cartCardRight = document.createElement("div");
  cartCardRight.className = "cart-card-right";

  const productInfo = document.createElement("div");
  productInfo.className = "product-info";

  const newMainHeading = document.createElement("h2");
  newMainHeading.textContent = title;
  productInfo.appendChild(newMainHeading);

  const newPrice = document.createElement("h2");
  newPrice.textContent = `$ ${updatedPrice}`;
  newPrice.className = "price";
  console.log(updatedPrice);
  productInfo.appendChild(newPrice);

  const quantitySelector = document.createElement("div");
  quantitySelector.className = "quantity-selector";
  productInfo.appendChild(quantitySelector);

  const decreaseBtn = document.createElement("button");
  decreaseBtn.className = "qty-btn decrease";
  const iconDec = document.createElement("i");
  iconDec.className = "fa-solid fa-minus";
  decreaseBtn.appendChild(iconDec);
  quantitySelector.appendChild(decreaseBtn);

  const span = document.createElement("span");
  span.className = "count";
  quantitySelector.appendChild(span);
  span.textContent = count;

  const increaseBtn = document.createElement("button");
  increaseBtn.className = "qty-btn increase";
  const iconInc = document.createElement("i");
  iconInc.className = "fa-solid fa-plus";
  increaseBtn.appendChild(iconInc);
  quantitySelector.appendChild(increaseBtn);

  productInfo.appendChild(quantitySelector);
  cartCardRight.appendChild(productInfo);

  const productAction = document.createElement("div");
  productAction.className = "product-actions";

  const removeBtn = document.createElement("button");
  removeBtn.className = "remove-btn";

  const iconRemove = document.createElement("i");
  iconRemove.className = "fa-solid fa-trash-can";

  removeBtn.appendChild(iconRemove);
  removeBtn.append(" Remove");
  productAction.appendChild(removeBtn);

  cartCardRight.appendChild(productAction);
  newCard.appendChild(cartCardRight);
  cartList.appendChild(newCard);

  let subTotal = document.querySelector(".subTotal");
  subTotal.innerHTML = `$ ${totalPrice}`;

  let totalAmount = document.querySelector(".final-price");
  totalAmount.innerHTML = `$ ${finalAmount}`;

  iconDec.addEventListener("click", () => {
    if (count > 0) {
      count--;
    }
    console.log("decrease", count);
    span.textContent = count;
    finalAmount = finalAmount - newUpdatedPrice;
    console.log("befor", updatedPrice);
    updatedPrice = updatedPrice - newUpdatedPrice;
    totalPrice = totalPrice - newUpdatedPrice;
    console.log(updatedPrice);

    newPrice.textContent = `$ ${updatedPrice}`;
    subTotal.innerHTML = `$ ${totalPrice}`;
    totalAmount.innerHTML = `$ ${finalAmount}`;

    // SAVE CART
    saveCartToStorage();
  });

  iconInc.addEventListener("click", () => {
    count++;
    console.log("increase", count);
    span.textContent = count;
    finalAmount = finalAmount + newUpdatedPrice;
    console.log("befor", updatedPrice);
    updatedPrice = updatedPrice + newUpdatedPrice;
    totalPrice = totalPrice + newUpdatedPrice;
    console.log(updatedPrice);

    newPrice.textContent = `$ ${updatedPrice}`;
    subTotal.innerHTML = `$ ${totalPrice}`;
    totalAmount.innerHTML = `$ ${finalAmount}`;

    // SAVE CART
    saveCartToStorage();
  });

  removeBtn.addEventListener("click", () => {
    removeBtn.closest(".cart-card").remove();
    console.log("removed");
    finalAmount = finalAmount - updatedPrice;
    totalPrice = totalPrice - updatedPrice;
    subTotal.innerHTML = `$ ${totalPrice}`;
    totalAmount.innerHTML = `$ ${finalAmount}`;
    heart.classList.remove("active");

    // SAVE CART
    saveCartToStorage();
  });
};

// ==================== CART DRAWER ====================
let cartIcon = document.querySelector(".cartIcon");
let cartDrawer = document.querySelector(".cart-drawer");
let cartExitBtn = document.querySelector(".fa-xmark");

cartExitBtn.addEventListener("click", () => {
  cartDrawer.classList.remove("active");
});

cartIcon.addEventListener("click", () => {
  cartDrawer.classList.add("active");
});

let viewBtn = document.querySelector(".viewBtn");
viewBtn.addEventListener("click", () => {
  window.location.href = "productGallery/productGallery.html";
});