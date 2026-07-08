import productArray from "./productarray.js";
let productParent = document.querySelector(".productCards");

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

let searchBtn = document.querySelector(".searchIcon");
let searchInput = document.querySelector(".searchInput");

searchBtn.addEventListener("click", () => {
  let search = searchInput.value.toLowerCase();
  let result = search.replaceAll(" ", "");
  console.log(result);
});


let productSuggestions = document.querySelector("#productSuggestions");

productArray.forEach((product)=>{
    
    let option = document.createElement("option");

    option.value = product.title;

    productSuggestions.appendChild(option);

});