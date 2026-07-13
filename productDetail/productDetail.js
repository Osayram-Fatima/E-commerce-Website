// ==================== DOM Elements ====================

const productImg = document.querySelector(".productLeft .up img");
const thumbnailContainer = document.querySelector(".productLeft .mid");
const descriptionText = document.querySelector(".description p");

const brandLabel = document.querySelector(".brandLabel");
const productTitle = document.querySelector(".productHeader h1");
const stockText = document.querySelector(".stockText");
const stockCount = document.querySelector(".stockCount");
const stockDot = document.querySelector(".stockDot");

const starsContainer = document.querySelector(".stars");
const ratingNumber = document.querySelector(".ratingNumber");
const reviewCount = document.querySelector(".reviewCount");

const currentPrice = document.querySelector(".currentPrice");
const originalPrice = document.querySelector(".originalPrice");
const discountBadge = document.querySelector(".discountBadge");
const productDesc = document.querySelector(".productDesc");

const detailsLeft = document.querySelector(".detailsLeft");
const detailsRight = document.querySelector(".detailsRight");

const qtyCount = document.querySelector(".quantity-selector .count");
const decreaseBtn = document.querySelector(".qty-btn.decrease");
const increaseBtn = document.querySelector(".qty-btn.increase");
const addToCartBtn = document.querySelector(".addToCart button");
const addToWishlistBtn = document.querySelector(".addToWishlist");

// Cart Drawer Elements
let cartList = document.querySelector(".cart-products-list");
let subTotal = document.querySelector(".subTotal");
let totalAmount = document.querySelector(".final-price");
let cartIcon = document.querySelector(".cartIcon");
let cartDrawer = document.querySelector(".cart-drawer");
let cartExitBtn = document.querySelector(".fa-xmark");

// Global Variables
let totalPrice = 0;
let charges = 10;
let finalAmount = 0;
let productData = null;
let currentQty = 1;

// ==================== GET PRODUCT ID FROM URL ====================

let urlString = window.location.href;
console.log("Full URL:", urlString);

let urlObj = new URL(urlString);
let productId = urlObj.searchParams.get("id");

console.log("Product ID from URL:", productId);

// ==================== API URL ====================

let apiUrl = "https://dummyjson.com/products";

// ==================== FETCH PRODUCT DETAIL ====================

async function fetchProductDetail() {
    if (!productId) {
        console.log("No product ID found in URL");
        productTitle.textContent = "Product Not Found - Please click a product from the listing page";
        return;
    }

    console.log("Fetching product with ID:", productId);

    try {
        let response = await fetch(`${apiUrl}/${productId}`);
        console.log("Response status:", response.status);

        if (response.ok) {
            let data = await response.json();
            console.log("Product data received:", data);
            productData = data;
            renderProductDetail(data);
            renderThumbnails(data.images);
        } else {
            console.log("Error fetching product, status:", response.status);
            productTitle.textContent = "Error Loading Product";
        }
    } catch (error) {
        console.log("Fetch error:", error);
        productTitle.textContent = "Network Error";
    }
}

// ==================== RENDER PRODUCT DETAIL ====================

function renderProductDetail(data) {
    // Images
    productImg.src = data.images[0];
    productImg.alt = data.title;

    // Brand & Title
    brandLabel.textContent = data.brand || data.category;
    productTitle.textContent = data.title;

    // Stock Status
    if (data.stock > 0) {
        stockText.textContent = "In Stock";
        stockCount.textContent = `(${data.stock} available)`;
        stockDot.style.backgroundColor = "#22c55e";
    } else {
        stockText.textContent = "Out of Stock";
        stockCount.textContent = "(0 available)";
        stockDot.style.backgroundColor = "#ef4444";
    }

    // Rating Stars
    renderStars(data.rating);
    ratingNumber.textContent = data.rating;
    reviewCount.textContent = `(${data.reviews?.length || 0} Reviews)`;

    // Price
    let discountPercent = Math.round(data.discountPercentage);
    let original = (data.price / (1 - discountPercent / 100)).toFixed(2);

    currentPrice.textContent = `$${data.price}`;
    originalPrice.textContent = `$${original}`;
    discountBadge.textContent = `${discountPercent}% OFF`;

    // Description
    descriptionText.textContent = data.description;
    productDesc.textContent = data.description;

    // Details Left
    detailsLeft.innerHTML = `
        <span><h4>Brand:</h4><h4>${data.brand || "N/A"}</h4></span>
        <span><h4>SKU:</h4><h4>${data.sku || "N/A"}</h4></span>
        <span><h4>Category:</h4><h4>${data.category}</h4></span>
        <span><h4>Tags:</h4><h4>${data.tags?.join(", ") || data.category}</h4></span>
        <span><h4>Weight:</h4><h4>${data.weight || "N/A"}</h4></span>
        <span><h4>Dimensions:</h4><h4>${data.dimensions ?
            `${data.dimensions.width} x ${data.dimensions.height} x ${data.dimensions.depth} cm`
            : "N/A"}</h4></span>
        <span><h4>Warranty:</h4><h4>${data.warrantyInformation || "N/A"}</h4></span>
        <span><h4>Shipping:</h4><h4>${data.shippingInformation || "Ships in 3-5 business days"}</h4></span>
    `;

    // Details Right
    let detailsRightHTML = `
        <span><h4>Availability:</h4><h4 class="${data.stock > 0 ? 'inStock' : 'outStock'}">${data.stock > 0 ? 'In Stock' : 'Out of Stock'}</h4></span>
        <span><h4>Minimum Order:</h4><h4>${data.minimumOrderQuantity || 1}</h4></span>
        <span><h4>Return Policy:</h4><h4>${data.returnPolicy || "No return policy"}</h4></span>
        <span><h4>Rating:</h4><h4>${data.rating}</h4></span>
        <span><h4>Stock:</h4><h4>${data.stock}</h4></span>
    `;

    if (data.meta && data.meta.barcode) {
        detailsRightHTML += `<span><h4>Barcode:</h4><h4>${data.meta.barcode}</h4></span>`;
    }

    detailsRightHTML += `
        <span class="qrRow"><h4>QR Code:</h4><div class="qrCode"><img src="https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(data.title)}" alt="QR Code"></div></span>
    `;

    detailsRight.innerHTML = detailsRightHTML;
}

// ==================== RENDER STARS ====================

function renderStars(rating) {
    starsContainer.innerHTML = "";
    let fullStars = Math.floor(rating);
    let hasHalfStar = rating % 1 >= 0.5;
    let emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    for (let i = 0; i < fullStars; i++) {
        let star = document.createElement("i");
        star.className = "fa-solid fa-star";
        starsContainer.appendChild(star);
    }

    if (hasHalfStar) {
        let halfStar = document.createElement("i");
        halfStar.className = "fa-solid fa-star-half-stroke";
        starsContainer.appendChild(halfStar);
    }

    for (let i = 0; i < emptyStars; i++) {
        let emptyStar = document.createElement("i");
        emptyStar.className = "fa-regular fa-star";
        starsContainer.appendChild(emptyStar);
    }
}

// ==================== RENDER THUMBNAILS ====================

function renderThumbnails(images) {
    thumbnailContainer.innerHTML = "";
    images.forEach((imgSrc, index) => {
        let thumb = document.createElement("img");
        thumb.src = imgSrc;
        thumb.alt = `Thumbnail ${index + 1}`;
        thumb.style.cursor = "pointer";
        thumb.style.width = "80px";
        thumb.style.height = "80px";
        thumb.style.objectFit = "cover";
        thumb.style.borderRadius = "8px";
        thumb.style.border = index === 0 ? "2px solid #3b82f6" : "2px solid transparent";
        thumb.style.transition = "all 0.3s ease";
        thumb.style.margin = "5px";

        thumb.addEventListener("click", () => {
            productImg.src = imgSrc;
            thumbnailContainer.querySelectorAll("img").forEach(t => {
                t.style.border = "2px solid transparent";
            });
            thumb.style.border = "2px solid #3b82f6";
        });

        thumbnailContainer.appendChild(thumb);
    });
}

// ==================== QUANTITY SELECTOR ====================

decreaseBtn.addEventListener("click", () => {
    if (currentQty > 1) {
        currentQty--;
        qtyCount.textContent = currentQty;
    }
});

increaseBtn.addEventListener("click", () => {
    if (productData && currentQty < productData.stock) {
        currentQty++;
        qtyCount.textContent = currentQty;
    }
});

// ==================== ADD TO CART ====================

addToCartBtn.addEventListener("click", () => {
    if (!productData) return;

    let totalItemPrice = productData.price * currentQty;

    cartProduct(
        productData.images[0],
        productData.title,
        productData.price,
        currentQty,
        totalItemPrice
    );

    cartDrawer.classList.add("active");

    // ===== SAVE CART TO LOCALSTORAGE =====
    saveCartToStorage();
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

        // Unit price calculate karein (total price / quantity)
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

// ==================== CART PRODUCT ====================

let cartProduct = (img = "", title = "", unitPrice = 0, qty = 1, totalPriceItem = 0) => {
    let count = qty;
    let itemTotal = totalPriceItem;
    let unitPriceNum = unitPrice;

    totalPrice = totalPrice + itemTotal;
    finalAmount = totalPrice + charges;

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
    newPrice.textContent = `$ ${itemTotal.toFixed(2)}`;
    newPrice.className = "price";
    productInfo.appendChild(newPrice);

    const quantitySelector = document.createElement("div");
    quantitySelector.className = "quantity-selector";
    productInfo.appendChild(quantitySelector);

    const decreaseBtnCart = document.createElement("button");
    decreaseBtnCart.className = "qty-btn decrease";
    const iconDec = document.createElement("i");
    iconDec.className = "fa-solid fa-minus";
    decreaseBtnCart.appendChild(iconDec);
    quantitySelector.appendChild(decreaseBtnCart);

    const span = document.createElement("span");
    span.className = "count";
    quantitySelector.appendChild(span);
    span.textContent = count;

    const increaseBtnCart = document.createElement("button");
    increaseBtnCart.className = "qty-btn increase";
    const iconInc = document.createElement("i");
    iconInc.className = "fa-solid fa-plus";
    increaseBtnCart.appendChild(iconInc);
    quantitySelector.appendChild(increaseBtnCart);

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

    subTotal.innerHTML = `$ ${totalPrice.toFixed(2)}`;
    totalAmount.innerHTML = `$ ${finalAmount.toFixed(2)}`;

    // ===== DECREASE QTY =====
    iconDec.addEventListener("click", () => {
        if (count > 1) {
            count--;
            span.textContent = count;
            itemTotal = itemTotal - unitPriceNum;
            totalPrice = totalPrice - unitPriceNum;
            finalAmount = totalPrice + charges;

            newPrice.textContent = `$ ${itemTotal.toFixed(2)}`;
            subTotal.innerHTML = `$ ${totalPrice.toFixed(2)}`;
            totalAmount.innerHTML = `$ ${finalAmount.toFixed(2)}`;

            // SAVE CART
            saveCartToStorage();
        }
    });

    // ===== INCREASE QTY =====
    iconInc.addEventListener("click", () => {
        count++;
        span.textContent = count;
        itemTotal = itemTotal + unitPriceNum;
        totalPrice = totalPrice + unitPriceNum;
        finalAmount = totalPrice + charges;

        newPrice.textContent = `$ ${itemTotal.toFixed(2)}`;
        subTotal.innerHTML = `$ ${totalPrice.toFixed(2)}`;
        totalAmount.innerHTML = `$ ${finalAmount.toFixed(2)}`;

        // SAVE CART
        saveCartToStorage();
    });

    // ===== REMOVE ITEM =====
    removeBtn.addEventListener("click", () => {
        removeBtn.closest(".cart-card").remove();
        totalPrice = totalPrice - itemTotal;
        finalAmount = totalPrice + charges;

        subTotal.innerHTML = `$ ${totalPrice.toFixed(2)}`;
        totalAmount.innerHTML = `$ ${finalAmount.toFixed(2)}`;

        // SAVE CART
        saveCartToStorage();
    });
};

// ==================== CART DRAWER TOGGLE ====================

cartExitBtn.addEventListener("click", () => {
    cartDrawer.classList.remove("active");
});

cartIcon.addEventListener("click", () => {
    cartDrawer.classList.add("active");
});



fetchProductDetail();