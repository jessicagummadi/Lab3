
const canteenName = "Campus Canteen";
const gstRate = 0.05;
const discountRate = 0.10;
let cart = [];

const foodItems = [
  { name: "Veg Fried Rice", price: 80 },
  { name: "Chicken Biryani", price: 150 },
  { name: "Masala Dosa", price: 60 },
  { name: "Sandwich", price: 50 },
  { name: "Fresh Juice", price: 40 }
];

const money = (amount) => `₹${amount.toFixed(2)}`;

function writeOutput(id, message) {
  const element = document.getElementById(id);
  if (element) element.textContent = message;
}

document.getElementById("variableBtn").addEventListener("click", function () {
  var oldStyle = "var can be reassigned and redeclared in its scope";
  let cartItems = 2;
  const fixedGST = 5;
  cartItems = 3;

  const message = [
    `Canteen: ${canteenName}`,
    `var example: ${oldStyle}`,
    `let cartItems after reassignment: ${cartItems}`,
    `const GST rate: ${fixedGST}% (cannot be reassigned)`
  ].join("\n");

  writeOutput("variableOutput", message);
  console.log("VARIABLE DECLARATIONS", { oldStyle, cartItems, fixedGST });
});

document.getElementById("scopeBtn").addEventListener("click", function () {
  const globalMessage = `Global scope: ${canteenName}`;

  function functionScopeDemo() {
    let billAmount = 500;
    return `Function scope: billAmount = ${billAmount}`;
  }

  let blockMessage = "";
  if (true) {
    let discount = 50;
    const temporaryGST = 5;
    blockMessage = `Block scope: discount = ${discount}, GST = ${temporaryGST}%`;
  }

  function lexicalScopeDemo() {
    const cartTotal = 350;
    function displayCartTotal() {
      return `Lexical scope: inner function can access outer cartTotal = ₹${cartTotal}`;
    }
    return displayCartTotal();
  }

  const message = [globalMessage, functionScopeDemo(), blockMessage, lexicalScopeDemo()].join("\n");
  writeOutput("variableOutput", message);
  console.log("SCOPE DEMONSTRATION", message);
});

function calculateTotal(price, quantity) {
  return price * quantity;
}

const calculateGST = function (amount) {
  return amount * gstRate;
};

const calculateDiscount = (amount) => amount * discountRate;

function showFunctionResult(message) {
  writeOutput("functionOutput", message);
  console.log(message);
}

document.getElementById("declarationBtn").addEventListener("click", function () {
  showFunctionResult(`Function declaration\ncalculateTotal(100, 2) = ₹${calculateTotal(100, 2)}`);
});

document.getElementById("expressionBtn").addEventListener("click", function () {
  showFunctionResult(`Function expression\ncalculateGST(500) = ₹${calculateGST(500).toFixed(2)}`);
});

document.getElementById("arrowBtn").addEventListener("click", function () {
  showFunctionResult(`Arrow function\ncalculateDiscount(500) = ₹${calculateDiscount(500).toFixed(2)}`);
});

document.getElementById("anonymousBtn").addEventListener("click", function () {
  showFunctionResult("Anonymous function\nThis anonymous callback runs when its button is clicked.");
});

document.getElementById("iifeBtn").addEventListener("click", function () {
  const result = (function () {
    return "IIFE: Canteen application initialization code executed immediately.";
  })();
  showFunctionResult(result);
});

document.getElementById("parameterBtn").addEventListener("click", function () {
  function welcome() {
    return "Welcome to RGUKT Canteen (function without parameters).";
  }
  function addToCartExample(item, quantity) {
    return `${item}, quantity ${quantity} (function with parameters).`;
  }
  function showMessage() {
    console.log("Order placed successfully (function without explicit return value).");
  }
  showMessage();
  showFunctionResult(
    `${welcome()}\n${addToCartExample("Biryani", 2)}\ncalculateTotal(100, 3) returns ₹${calculateTotal(100, 3)}.`
  );
});

const mousePlayground = document.getElementById("mousePlayground");
const mouseStatus = document.getElementById("mouseStatus");

mousePlayground.addEventListener("click", () => {
  mouseStatus.textContent = "click event detected";
});
mousePlayground.addEventListener("dblclick", () => {
  mouseStatus.textContent = "dblclick event detected";
});
mousePlayground.addEventListener("mouseover", () => {
  mousePlayground.classList.add("active");
  mouseStatus.textContent = "mouseover event detected";
});
mousePlayground.addEventListener("mouseout", () => {
  mousePlayground.classList.remove("active");
  mouseStatus.textContent = "mouseout event detected";
});
mousePlayground.addEventListener("mousedown", () => {
  mouseStatus.textContent = "mousedown event detected";
});
mousePlayground.addEventListener("mouseup", () => {
  mouseStatus.textContent = "mouseup event detected";
});
mousePlayground.addEventListener("mousemove", (event) => {
  mousePlayground.title = `Pointer: ${event.offsetX}, ${event.offsetY}`;
});

document.getElementById("keyInput").addEventListener("keydown", function (event) {
  document.getElementById("keyStatus").textContent = `keydown: "${event.key}"`;
});
document.getElementById("keyInput").addEventListener("keyup", function (event) {
  document.getElementById("keyStatus").textContent = `keyup: "${event.key}"`;
});

document.getElementById("searchInput").addEventListener("input", function () {
  const query = this.value.trim();
  document.getElementById("searchStatus").textContent =
    query ? `Input event: you entered "${query}".` : "Start typing to see the input event.";
});

const demoName = document.getElementById("demoName");
demoName.addEventListener("focus", () => {
  demoName.style.backgroundColor = "#DCE5EA";
});
demoName.addEventListener("blur", () => {
  demoName.style.backgroundColor = "#FFFCF5";
  document.getElementById("formStatus").textContent = "Blur event: name field lost focus.";
});
document.getElementById("demoForm").addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("formStatus").textContent =
    `Submit event: Hello, ${demoName.value.trim()}!`;
});

function inlineDemo() {
  writeOutput("triggerStatus", "Inline event handling: onclick called inlineDemo().");
}
window.inlineDemo = inlineDemo;

const domPropertyButton = document.getElementById("domPropertyBtn");
domPropertyButton.onclick = function () {
  writeOutput("triggerStatus", "DOM event property: onclick function executed.");
};

const listenerButton = document.getElementById("listenerBtn");
function listenerDemo() {
  writeOutput("triggerStatus", "addEventListener(): registered event handler executed.");
}
listenerButton.addEventListener("click", listenerDemo);

document.getElementById("removeListenerBtn").addEventListener("click", function () {
  listenerButton.removeEventListener("click", listenerDemo);
  writeOutput("triggerStatus", "The addEventListener handler has been removed. Click its button to test.");
});

const cartDemoButton = document.getElementById("cartDemoBtn");
cartDemoButton.addEventListener("click", function () {
  writeOutput("customEventStatus", "Cart demo button was clicked.");
});
document.getElementById("autoClickBtn").addEventListener("click", function () {
  cartDemoButton.click();
  writeOutput("customEventStatus", "click(): JavaScript automatically clicked the cart demo button.");
});

const cartItemsElement = document.getElementById("cartItems");
cartItemsElement.addEventListener("cartUpdated", function () {
  writeOutput("customEventStatus", "dispatchEvent(): custom cartUpdated event received. Cart updated!");
});
document.getElementById("dispatchBtn").addEventListener("click", function () {
  cartItemsElement.dispatchEvent(new Event("cartUpdated"));
});

document.addEventListener("orderPlaced", function (event) {
  const details = event.detail;
  writeOutput("customEventStatus", `CustomEvent received: Order #${details.orderId} — ${details.status}`);
});
document.getElementById("customEventBtn").addEventListener("click", function () {
  const orderEvent = new CustomEvent("orderPlaced", {
    detail: { orderId: Math.floor(100 + Math.random() * 900), status: "Success" }
  });
  document.dispatchEvent(orderEvent);
});

document.getElementById("alertBtn").addEventListener("click", function () {
  alert("Welcome to Campus Canteen!");
  writeOutput("popupStatus", "Alert box was displayed.");
});

document.getElementById("confirmBtn").addEventListener("click", function () {
  const result = confirm("Do you want to place a sample order?");
  writeOutput("popupStatus", result ? "Confirm returned true: Order Confirmed." : "Confirm returned false: Order Cancelled.");
});

document.getElementById("promptBtn").addEventListener("click", function () {
  const customerName = prompt("Enter your name:");
  writeOutput("popupStatus", customerName === null
    ? "Prompt was cancelled."
    : `Welcome, ${customerName.trim() || "Customer"}!`);
});

function addToCart(itemName) {
  const item = foodItems.find((food) => food.name === itemName);
  if (!item) return;

  const existingItem = cart.find((cartItem) => cartItem.name === itemName);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  renderCart();
  cartItemsElement.dispatchEvent(new Event("cartUpdated"));
}

function changeQuantity(itemName, change) {
  const item = cart.find((cartItem) => cartItem.name === itemName);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.name !== itemName);
  }
  renderCart();
}

function removeItem(itemName) {
  cart = cart.filter((item) => item.name !== itemName);
  renderCart();
}

function calculateCartBill() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = calculateGST(subtotal);
  const discount = subtotal >= 200 ? calculateDiscount(subtotal) : 0;
  const total = subtotal + gst - discount;
  return { subtotal, gst, discount, total };
}

function renderCart() {
  const cartItemsContainer = document.getElementById("cartItems");
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cartCount").textContent = `${totalQuantity} item${totalQuantity === 1 ? "" : "s"}`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty. Add something tasty!</p>';
  } else {
    cartItemsContainer.innerHTML = cart.map((item) => `
      <div class="cart-row">
        <div><strong>${item.name}</strong><small>${money(item.price)} each · Subtotal: ${money(item.price * item.quantity)}</small></div>
        <div class="quantity-controls">
          <button type="button" data-action="decrease" data-name="${item.name}" aria-label="Decrease ${item.name}">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="increase" data-name="${item.name}" aria-label="Increase ${item.name}">+</button>
        </div>
        <button type="button" class="remove-btn" data-action="remove" data-name="${item.name}">Remove</button>
      </div>
    `).join("");
  }

  const bill = calculateCartBill();
  document.getElementById("subtotal").textContent = money(bill.subtotal);
  document.getElementById("gst").textContent = money(bill.gst);
  document.getElementById("discount").textContent = `−${money(bill.discount)}`;
  document.getElementById("grandTotal").textContent = money(bill.total);
}

document.getElementById("foodGrid").addEventListener("click", function (event) {
  const button = event.target.closest("[data-food]");
  if (button) addToCart(button.dataset.food);
});

cartItemsElement.addEventListener("click", function (event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, name } = button.dataset;
  if (action === "increase") changeQuantity(name, 1);
  if (action === "decrease") changeQuantity(name, -1);
  if (action === "remove") removeItem(name);
});

document.getElementById("foodSearch").addEventListener("input", function () {
  const query = this.value.toLowerCase().trim();
  const cards = document.querySelectorAll(".food-card");
  let visibleCount = 0;
  cards.forEach((card) => {
    const matches = card.dataset.name.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });
  document.getElementById("menuCount").textContent = `${visibleCount} choice${visibleCount === 1 ? "" : "s"} found`;
});

document.getElementById("placeOrderBtn").addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Your cart is empty. Please add food items first.");
    return;
  }

  const bill = calculateCartBill();
  const confirmed = confirm(`Your total is ${money(bill.total)}. Do you want to place the order?`);
  if (!confirmed) {
    document.getElementById("orderMessage").textContent = "Order cancelled. Your cart is unchanged.";
    return;
  }

  const customerName = prompt("Please enter your name:");
  if (customerName === null || !customerName.trim()) {
    document.getElementById("orderMessage").textContent = "Order not placed. A customer name is required.";
    return;
  }

  const orderId = Math.floor(1000 + Math.random() * 9000);
  const orderEvent = new CustomEvent("orderPlaced", {
    detail: { orderId, status: "Success", customer: customerName.trim(), total: bill.total }
  });
  document.dispatchEvent(orderEvent);

  document.getElementById("orderMessage").textContent =
    `Thank you, ${customerName.trim()}! Your order #${orderId} is confirmed.`;
  alert(`Order placed successfully, ${customerName.trim()}! Your total is ${money(bill.total)}.`);
  cart = [];
  renderCart();
});

document.getElementById("menuToggle").addEventListener("click", function () {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll("#mainNav a").forEach((link) => {
  link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});
