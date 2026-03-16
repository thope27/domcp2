// SELECT ELEMENTS
let plusBtns = document.querySelectorAll(".plus");
let minusBtns = document.querySelectorAll(".minus");
let deleteBtns = document.querySelectorAll(".delete");
let likeBtns = document.querySelectorAll(".like");

let total = document.getElementById("total");


// FUNCTION TO UPDATE TOTAL PRICE
function updateTotal() {
  let prices = document.querySelectorAll(".price");
  let quantities = document.querySelectorAll(".quantity");

  let sum = 0;

  for (let i = 0; i < prices.length; i++) {
    let price = parseInt(prices[i].textContent);
    let quantity = parseInt(quantities[i].textContent);
    sum += price * quantity;
  }

  total.textContent = sum + " $";
}



// INCREASE QUANTITY
plusBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantity = btn.nextElementSibling;
    quantity.textContent = parseInt(quantity.textContent) + 1;

    updateTotal();
  });
});



// DECREASE QUANTITY
minusBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantity = btn.previousElementSibling;

    if (parseInt(quantity.textContent) > 0) {
      quantity.textContent = parseInt(quantity.textContent) - 1;
    }

    updateTotal();
  });
});



// DELETE PRODUCT
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    let card = btn.closest(".card");
    card.remove();

    updateTotal();
  });
});



// LIKE / FAVORITE BUTTON
likeBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    btn.classList.toggle("text-danger");
  });
});