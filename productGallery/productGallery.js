let productParent = document.querySelector(".productCards");
let subTotalPrice = 0;
let a = "https://dummyjson.com/products?limit=1000"; //API-Call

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

// Product card
let product = (id = 0, img = "", title = "", price = 0, rating) => {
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
  newimg.addEventListener("click", () => {
    console.log("Navigating to product ID:", id);
    window.location.href = `../productDetail/productDetail.html?id=${id}`;
  });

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

// ==================== SEARCH FUNCTIONALITY ====================
let searchBtn = document.querySelector(".searchIcon");
let searchInput = document.querySelector(".searchInput");
let allProductsData = []; // Store all products for search

function performSearch() {
  let searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === "") {
    // If empty, re-render current category or all products
    productParent.innerHTML = "";
    allProductsData.forEach((item) => {
      product(item.id, item.images[0], item.title, item.price, item.rating);
    });
    return;
  }

  // Filter products
  let filteredProducts = allProductsData.filter((item) => {
    return item.title.toLowerCase().includes(searchTerm) ||
           item.category?.toLowerCase().includes(searchTerm) ||
           item.brand?.toLowerCase().includes(searchTerm);
  });

  console.log("Search result:", filteredProducts);

  // Show filtered products
  productParent.innerHTML = "";
  if (filteredProducts.length > 0) {
    filteredProducts.forEach((item) => {
      product(item.id, item.images[0], item.title, item.price, item.rating);
    });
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

let productSuggestions = document.querySelector("#productSuggestions");

// Cart
let cartList = document.querySelector(".cart-products-list");
let totalPrice = 0; //subtotal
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

  // product info
  const productInfo = document.createElement("div");
  productInfo.className = "product-info";

  // h2 title
  const newMainHeading = document.createElement("h2");
  newMainHeading.textContent = title;
  productInfo.appendChild(newMainHeading);

  // h2 price
  const newPrice = document.createElement("h2");
  newPrice.textContent = `$ ${updatedPrice}`;
  newPrice.className = "price";
  console.log(updatedPrice);
  productInfo.appendChild(newPrice);

  // quantity selector division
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

  let shipping = document.querySelector(".shipping");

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

let cartIcon = document.querySelector(".cartIcon");
let cartDrawer = document.querySelector(".cart-drawer");
let cartExitBtn = document.querySelector(".fa-xmark");
cartExitBtn.addEventListener("click", () => {
  cartDrawer.classList.remove("active");
});
cartIcon.addEventListener("click", () => {
  cartDrawer.classList.add("active");
});

// categories
let categories = document.querySelectorAll(".optionList li");

// API Call
async function productCardMain(params) {
  let title, img, price, rating, category;

  try {
    let response = await fetch(params);
    if (response.ok) {
      let data = await response.json();
      let dataLength = data.products.length;

      // Store all products for search
      allProductsData = data.products;

      // searchBar Options
      data.products.forEach((product) => {
        let option = document.createElement("option");
        option.value = product.title;
        productSuggestions.appendChild(option);
      });

      categories.forEach((item) => {
        item.addEventListener("click", () => {
          console.log(item.innerText);
          let productTitle = document.querySelector(".gallery h1");
          productTitle.innerText = item.innerText;
          let cat;

          cat = item.innerText;
          cat = cat.replaceAll(" ", "");
          cat = cat.replaceAll("-", "");
          cat = cat.toLowerCase();
          const catFilter = data.products.filter((product) => {
            return product.category.replaceAll("-", "").toLowerCase() === cat;
          });
          productParent.innerHTML = "";

          catFilter.forEach((a) => {
            product(a.id, a.images[0], a.title, a.price, a.rating);
          });
        });
      });

      // productCardLoop
      for (let i = 0; i < dataLength; i++) {
        let id = data.products[i].id;
        title = `${data.products[i].title}`;
        price = `${data.products[i].price}`;
        img = `${data.products[i].images[0]}`;
        rating = `${data.products[i].rating}`;
        category = `${data.products[i].category}`;
        product(id, img, title, price, rating);
      }
    } else {
      console.log("Error Hi Errorss");
    }
  } catch {
    console.log("Error ye hai :>", Error);
  }
}

productCardMain(a);