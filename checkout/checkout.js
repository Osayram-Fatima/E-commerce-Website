
// ==================== DOM Elements ====================

let cartItemsContainer = document.getElementById("cartItems");
let summarySubtotal = document.getElementById("summarySubtotal");
let summaryShipping = document.getElementById("summaryShipping");
let summaryTax = document.getElementById("summaryTax");
let summaryDiscount = document.getElementById("summaryDiscount");
let discountRow = document.getElementById("discountRow");
let summaryTotal = document.getElementById("summaryTotal");
let promoInput = document.getElementById("promoInput");
let applyPromoBtn = document.getElementById("applyPromo");
let placeOrderBtn = document.getElementById("placeOrderBtn");
let successModal = document.getElementById("successModal");
let orderIdSpan = document.getElementById("orderId");

// Payment tabs
let paymentTabs = document.querySelectorAll(".payment-tab");
let paymentForms = document.querySelectorAll(".payment-form");

// ==================== GLOBAL VARIABLES ====================

let cartData = [];
let subtotal = 0;
let shipping = 10;
let tax = 0;
let discount = 0;
let total = 0;
let currentPaymentMethod = "card";

// Promo codes
let validPromos = {
    "SAVE10": 0.10,
    "WELCOME20": 0.20,
    "FREESHIP": 0
};

// ==================== INIT ====================

function init() {
    loadCartData();
    renderCartItems();
    calculateTotals();
    setupPaymentTabs();
    setupPromoCode();
    setupPlaceOrder();
    formatInputs();
}

// ==================== LOAD CART DATA ====================

function loadCartData() {
    // Try localStorage first
    let storedCart = localStorage.getItem("shopEaseCart");

    if (storedCart) {
        cartData = JSON.parse(storedCart);
    } else {
        // Sample data for testing
        cartData = [
            {
                id: 1,
                title: "Essence Mascara Lash Princess",
                price: 9.99,
                quantity: 2,
                image: "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png"
            },
            {
                id: 2,
                title: "Eyeshadow Palette with Mirror",
                price: 19.99,
                quantity: 1,
                image: "https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%20Mirror/1.png"
            }
        ];
    }
}

// ==================== RENDER CART ITEMS ====================

function renderCartItems() {
    cartItemsContainer.innerHTML = "";

    if (cartData.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-item" style="justify-content: center; padding: 2rem 0;">
                <p style="color: #9ca3af;">Your cart is empty</p>
            </div>
        `;
        return;
    }

    cartData.forEach(item => {
        let cartItem = document.createElement("div");
        cartItem.className = "cart-item";
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/60x60?text=Product'">
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p>Qty: ${item.quantity}</p>
            </div>
            <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
}

// ==================== CALCULATE TOTALS ====================

function calculateTotals() {
    subtotal = cartData.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    tax = subtotal * 0.08;

    let discountAmount = subtotal * discount;

    // Free shipping promo
    if (discount === 0 && promoInput.value.toUpperCase() === "FREESHIP") {
        shipping = 0;
    } else {
        shipping = 10;
    }

    total = subtotal + shipping + tax - discountAmount;

    summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
    summaryShipping.textContent = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
    summaryTax.textContent = `$${tax.toFixed(2)}`;

    if (discount > 0) {
        discountRow.style.display = "flex";
        summaryDiscount.textContent = `-$${discountAmount.toFixed(2)}`;
    } else {
        discountRow.style.display = "none";
    }

    summaryTotal.textContent = `$${total.toFixed(2)}`;
}

// ==================== PAYMENT TABS ====================

function setupPaymentTabs() {
    paymentTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            paymentTabs.forEach(t => t.classList.remove("active"));
            paymentForms.forEach(f => f.classList.remove("active"));

            tab.classList.add("active");
            currentPaymentMethod = tab.dataset.method;

            document.getElementById(`${currentPaymentMethod}-form`).classList.add("active");
        });
    });
}

// ==================== PROMO CODE ====================

function setupPromoCode() {
    applyPromoBtn.addEventListener("click", () => {
        let code = promoInput.value.toUpperCase().trim();

        if (!code) {
            promoInput.style.borderColor = "#ef4444";
            setTimeout(() => promoInput.style.borderColor = "#e5e7eb", 2000);
            return;
        }

        if (validPromos.hasOwnProperty(code)) {
            if (code === "FREESHIP") {
                discount = 0;
                shipping = 0;
                applyPromoBtn.textContent = "Applied!";
            } else {
                discount = validPromos[code];
                applyPromoBtn.textContent = "Applied!";
            }
            calculateTotals();
            promoInput.style.borderColor = "#22c55e";
            setTimeout(() => applyPromoBtn.textContent = "Apply", 2000);
        } else {
            promoInput.style.borderColor = "#ef4444";
            discount = 0;
            setTimeout(() => promoInput.style.borderColor = "#e5e7eb", 2000);
        }
    });
}

// ==================== INPUT FORMATTING ====================

function formatInputs() {
    // Card number - add spaces every 4 digits
    let cardNumberInput = document.getElementById("cardNumber");
    cardNumberInput.addEventListener("input", (e) => {
        let value = e.target.value.replace(/\s/g, "").replace(/\D/g, "");
        let formatted = "";
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) formatted += " ";
            formatted += value[i];
        }
        e.target.value = formatted.substring(0, 19);
    });

    // Expiry date - MM/YY
    let expiryInput = document.getElementById("expiry");
    expiryInput.addEventListener("input", (e) => {
        let value = e.target.value.replace(/\D/g, "");
        if (value.length >= 2) {
            value = value.substring(0, 2) + "/" + value.substring(2, 4);
        }
        e.target.value = value;
    });

    // CVV - numbers only
    let cvvInput = document.getElementById("cvv");
    cvvInput.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "").substring(0, 4);
    });

    // Phone formatting
    let phoneInput = document.getElementById("phone");
    phoneInput.addEventListener("input", (e) => {
        let value = e.target.value.replace(/\D/g, "");
        if (value.length > 0) {
            if (value.length <= 3) value = `+${value}`;
            else if (value.length <= 6) value = `+${value.slice(0, 3)} ${value.slice(3)}`;
            else value = `+${value.slice(0, 3)} ${value.slice(3, 6)} ${value.slice(6, 10)}`;
        }
        e.target.value = value;
    });

    // ZIP - numbers only
    let zipInput = document.getElementById("zip");
    zipInput.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "").substring(0, 10);
    });
}

// ==================== VALIDATION ====================

function validateForm() {
    let isValid = true;
    let requiredFields = [
        { el: document.getElementById("email"), name: "Email" },
        { el: document.getElementById("phone"), name: "Phone" },
        { el: document.getElementById("fullname"), name: "Full Name" },
        { el: document.getElementById("address"), name: "Address" },
        { el: document.getElementById("city"), name: "City" },
        { el: document.getElementById("state"), name: "State" },
        { el: document.getElementById("zip"), name: "ZIP" },
        { el: document.getElementById("country"), name: "Country" }
    ];

    requiredFields.forEach(field => {
        if (!field.el.value.trim()) {
            field.el.classList.add("error");
            isValid = false;
        } else {
            field.el.classList.remove("error");
        }
    });

    // Email check
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(document.getElementById("email").value)) {
        document.getElementById("email").classList.add("error");
        isValid = false;
    }

    // Card validation
    if (currentPaymentMethod === "card") {
        let cardFields = [
            document.getElementById("cardName"),
            document.getElementById("cardNumber"),
            document.getElementById("expiry"),
            document.getElementById("cvv")
        ];

        cardFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add("error");
                isValid = false;
            } else {
                field.classList.remove("error");
            }
        });

        let cardNum = document.getElementById("cardNumber").value.replace(/\s/g, "");
        if (cardNum.length < 13) {
            document.getElementById("cardNumber").classList.add("error");
            isValid = false;
        }
    }

    return isValid;
}

// Remove error on input
let allInputs = document.querySelectorAll("input, select");
allInputs.forEach(input => {
    input.addEventListener("input", () => {
        input.classList.remove("error");
    });
});

// ==================== PLACE ORDER ====================

function setupPlaceOrder() {
    placeOrderBtn.addEventListener("click", async () => {
        if (!validateForm()) {
            placeOrderBtn.style.animation = "shake 0.5s ease";
            setTimeout(() => placeOrderBtn.style.animation = "", 500);
            return;
        }

        // Loading state
        placeOrderBtn.classList.add("loading");
        placeOrderBtn.disabled = true;

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Generate order ID
        let orderId = "#ORD-" + Date.now().toString().slice(-6);
        orderIdSpan.textContent = orderId;

        // Clear cart
        localStorage.removeItem("shopEaseCart");

        // Show success
        placeOrderBtn.classList.remove("loading");
        placeOrderBtn.disabled = false;
        successModal.classList.add("active");
    });
}

// Close modal on overlay click
successModal.addEventListener("click", (e) => {
    if (e.target === successModal) {
        successModal.classList.remove("active");
    }
});

// ==================== SHAKE ANIMATION ====================

let shakeStyle = document.createElement("style");
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// ==================== SAVE CART FUNCTION (for other pages) ====================

// Call this function from your product detail page to save cart
function saveCartToStorage(cartItems) {
    localStorage.setItem("shopEaseCart", JSON.stringify(cartItems));
}

// ==================== RUN INIT ====================

init();