import productArray from "./productarray.js";
let productParent = document.querySelector(".productCards");

// productCard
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

      console.log("targetimg", targetImg);
      console.log("targetTitle", targetTitle);
      console.log("targetTitle", targetPrice);

      cartProduct(targetImg, targetTitle, targetPrice);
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

  newproduct.appendChild(newheart);
  newproduct.appendChild(newimg);
  newproduct.appendChild(newDetails);
  newproduct.appendChild(newcart);

  productParent.appendChild(newproduct);
};

for (let i = 0; i < productArray.length; i++) {
  product(
    productArray[i].img,
    productArray[i].title,
    productArray[i].price,
    productArray[i].rating,
  );
}

// SearchButton
let searchBtn = document.querySelector(".searchIcon");
let searchInput = document.querySelector(".searchInput");

searchBtn.addEventListener("click", () => {
  let search = searchInput.value.toLowerCase();
  let result = search.replaceAll(" ", "");
  console.log(result);
});

let productSuggestions = document.querySelector("#productSuggestions");
productArray.forEach((product) => {
  let option = document.createElement("option");

  option.value = product.title;

  productSuggestions.appendChild(option);
});

// cartList
let cartList = document.querySelector(".cart-products-list");
let cartProduct = (img = "", title = "", price = 0) => {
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
  newPrice.textContent = ` ${price}`;
  newPrice.className = "price";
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

  iconDec.addEventListener("click", () => {
    if (count > 0) {
      count--;
    }
    console.log("decrease", count);
    span.textContent = count;
  });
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

  iconInc.addEventListener("click", () => {
    count++;
    console.log("increase", count);
    span.textContent = count;
  });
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

  removeBtn.addEventListener("click", () => {
    removeBtn.closest(".cart-card").remove();
    console.log("removed");
  });

  cartCardRight.appendChild(productAction);
  newCard.appendChild(cartCardRight);

  cartList.appendChild(newCard);
};

// cartSummary
let cartSummaryFunc = (price) => {
  let cartSummary = document.querySelector(".cart-summary");
  let charges = 10;
  price = price.replaceAll("$", "");
  price = price.replaceAll(" ", "");
  price = Number(price);
  let calculation = document.createElement("div");
  calculation.className = "calculation";

  //subTotal
  let subTotal = document.createElement("div");
  subTotal.className = "calc-row";

  let heading = document.createElement("span");
  heading.innerText = "Subtotal";
  subTotal.appendChild(heading);

  let subTotalPrice = document.createElement("span");
  subTotalPrice.className = "value";
  subTotalPrice.innerText = price;
  subTotal.appendChild(subTotalPrice);

  calculation.appendChild(subTotal);

  // Shipping
  let shipping = document.createElement("div");
  shipping.className = "calc-row";

  let shippingHeading = document.createElement("span");
  shippingHeading.innerText = "Shipping";
  shipping.appendChild(shippingHeading);

  let shippingPrice = document.createElement("span");
  shippingPrice.className = "value";
  shippingPrice.innerText = `$ ${charges}`;

  shipping.appendChild(shippingPrice);

  calculation.appendChild(shipping);

  cartSummary.appendChild(calculation);

  // totalAmount
  let totalAmount = document.createElement("div");
  totalAmount.className = "total-amount";

  let totalAmountHeading = document.createElement("h2");
  totalAmountHeading.innerText = "Total";
  totalAmount.appendChild(totalAmountHeading);

  let totalAmountPrice = document.createElement("h2");
  totalAmountPrice.className = "final-price";
  totalAmountPrice.innerText = `$ ${price + charges}`;
  totalAmount.appendChild(totalAmountPrice);

  cartSummary.appendChild(totalAmount);

  // button
  let checkoutButton = document.createElement("button");
  checkoutButton.className = "checkout-btn";

  let icon = document.createElement("i");
  icon.className = "fa-solid fa-lock";
  checkoutButton.appendChild(icon);

  let iconspan = document.createElement("span");
  iconspan.innerText = "Secure Checkout";
  checkoutButton.appendChild(iconspan);

  cartSummary.appendChild(checkoutButton);
};

let cartIcon = document.querySelector(".cartIcon");
let cartDrawer = document.querySelector(".cart-drawer");

cartIcon.addEventListener("click", () => {
  cartDrawer.classList.add("active");
});
