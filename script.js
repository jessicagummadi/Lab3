
const canteenName = "Campus Canteen";
const gstRate = 0.05;
const discountRate = 0.10;

let cart = [];

const foodItems = [
    { name: "Veg Fried Rice", price: 80 },
    { name: "Chicken Biryani", price: 150 },
    { name: "Masala Dosa", price: 60 },
    { name: "Sandwich", price: 50 },
    { name: "Fresh Juice", price: 40 },
    { name: "Croissant", price: 60 },
    { name: "Ice Cream", price: 50 },
    { name: "Pasta", price: 180 }
];

const money = (amount) => `₹${amount.toFixed(2)}`;

function writeOutput(id, message) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = message;
    }
}

document.addEventListener("DOMContentLoaded", function () {

    // MODULE 1: VARIABLES AND SCOPE

    document.getElementById("variableBtn")?.addEventListener("click", function () {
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

        console.log("VARIABLE DECLARATIONS", {
            oldStyle,
            cartItems,
            fixedGST
        });
    });

    document.getElementById("scopeBtn")?.addEventListener("click", function () {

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

        const message = [
            globalMessage,
            functionScopeDemo(),
            blockMessage,
            lexicalScopeDemo()
        ].join("\n");

        writeOutput("variableOutput", message);

        console.log("SCOPE DEMONSTRATION", message);
    });


    // MODULE 2: FUNCTIONS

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

    document.getElementById("declarationBtn")?.addEventListener("click", function () {
        showFunctionResult(
            `Function declaration\ncalculateTotal(100, 2) = ₹${calculateTotal(100, 2)}`
        );
    });

    document.getElementById("expressionBtn")?.addEventListener("click", function () {
        showFunctionResult(
            `Function expression\ncalculateGST(500) = ₹${calculateGST(500).toFixed(2)}`
        );
    });

    document.getElementById("arrowBtn")?.addEventListener("click", function () {
        showFunctionResult(
            `Arrow function\ncalculateDiscount(500) = ₹${calculateDiscount(500).toFixed(2)}`
        );
    });

    document.getElementById("anonymousBtn")?.addEventListener("click", function () {
        showFunctionResult(
            "Anonymous function\nThis anonymous callback runs when its button is clicked."
        );
    });

    document.getElementById("iifeBtn")?.addEventListener("click", function () {

        const result = (function () {
            return "IIFE: Canteen application initialization code executed immediately.";
        })();

        showFunctionResult(result);
    });

    document.getElementById("parameterBtn")?.addEventListener("click", function () {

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


    // MODULE 3: EVENTS

    const mousePlayground = document.getElementById("mousePlayground");
    const mouseStatus = document.getElementById("mouseStatus");

    if (mousePlayground && mouseStatus) {

        mousePlayground.addEventListener("click", function () {
            mouseStatus.textContent = "click event detected";
        });

        mousePlayground.addEventListener("dblclick", function () {
            mouseStatus.textContent = "dblclick event detected";
        });

        mousePlayground.addEventListener("mouseover", function () {
            mousePlayground.classList.add("active");
            mouseStatus.textContent = "mouseover event detected";
        });

        mousePlayground.addEventListener("mouseout", function () {
            mousePlayground.classList.remove("active");
            mouseStatus.textContent = "mouseout event detected";
        });

        mousePlayground.addEventListener("mousedown", function () {
            mouseStatus.textContent = "mousedown event detected";
        });

        mousePlayground.addEventListener("mouseup", function () {
            mouseStatus.textContent = "mouseup event detected";
        });

        mousePlayground.addEventListener("mousemove", function (event) {
            mousePlayground.title = `Pointer: ${event.offsetX}, ${event.offsetY}`;
        });
    }

    const keyInput = document.getElementById("keyInput");
    const keyStatus = document.getElementById("keyStatus");

    if (keyInput && keyStatus) {

        keyInput.addEventListener("keydown", function (event) {
            keyStatus.textContent = `keydown: "${event.key}"`;
        });

        keyInput.addEventListener("keyup", function (event) {
            keyStatus.textContent = `keyup: "${event.key}"`;
        });
    }

    const searchInput = document.getElementById("searchInput");
    const searchStatus = document.getElementById("searchStatus");

    if (searchInput && searchStatus) {

        searchInput.addEventListener("input", function () {
            const query = this.value.trim();

            searchStatus.textContent = query
                ? `Input event: you entered "${query}".`
                : "Start typing to see the input event.";
        });
    }

    const demoName = document.getElementById("demoName");
    const formStatus = document.getElementById("formStatus");

    if (demoName && formStatus) {

        demoName.addEventListener("focus", function () {
            demoName.style.backgroundColor = "#f0f5ec";
        });

        demoName.addEventListener("blur", function () {
            demoName.style.backgroundColor = "#fffefa";
            formStatus.textContent = "Blur event: name field lost focus.";
        });
    }

    document.getElementById("demoForm")?.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = demoName?.value.trim();

        if (!name) {
            writeOutput("formStatus", "Please enter your name.");
            return;
        }

        writeOutput("formStatus", `Submit event: Hello, ${name}!`);
    });


    // MODULE 4: EVENT HANDLING AND PROGRAMMATIC TRIGGERS

    function inlineDemo() {
        writeOutput(
            "triggerStatus",
            "Inline event handling: onclick called inlineDemo()."
        );
    }

    window.inlineDemo = inlineDemo;

    const domPropertyButton = document.getElementById("domPropertyBtn");

    if (domPropertyButton) {
        domPropertyButton.onclick = function () {
            writeOutput(
                "triggerStatus",
                "DOM event property: onclick function executed."
            );
        };
    }

    const listenerButton = document.getElementById("listenerBtn");

    function listenerDemo() {
        writeOutput(
            "triggerStatus",
            "addEventListener(): registered event handler executed."
        );
    }

    if (listenerButton) {
        listenerButton.addEventListener("click", listenerDemo);
    }

    document.getElementById("removeListenerBtn")?.addEventListener("click", function () {

        if (listenerButton) {
            listenerButton.removeEventListener("click", listenerDemo);
        }

        writeOutput(
            "triggerStatus",
            "The addEventListener handler has been removed. Click its button to test."
        );
    });

    const cartDemoButton = document.getElementById("cartDemoBtn");

    cartDemoButton?.addEventListener("click", function () {
        writeOutput("customEventStatus", "Cart demo button was clicked.");
    });

    document.getElementById("autoClickBtn")?.addEventListener("click", function () {

        if (cartDemoButton) {
            cartDemoButton.click();

            writeOutput(
                "customEventStatus",
                "click(): JavaScript automatically clicked the cart demo button."
            );
        }
    });

    const cartItemsElement = document.getElementById("cartItems");

    if (cartItemsElement) {
        cartItemsElement.addEventListener("cartUpdated", function () {
            writeOutput(
                "customEventStatus",
                "dispatchEvent(): custom cartUpdated event received. Cart updated!"
            );
        });
    }

    document.getElementById("dispatchBtn")?.addEventListener("click", function () {

        if (cartItemsElement) {
            cartItemsElement.dispatchEvent(new Event("cartUpdated"));
        }
    });

    document.addEventListener("orderPlaced", function (event) {

        const details = event.detail;

        writeOutput(
            "customEventStatus",
            `CustomEvent received: Order #${details.orderId} — ${details.status}`
        );
    });

    document.getElementById("customEventBtn")?.addEventListener("click", function () {

        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: Math.floor(100 + Math.random() * 900),
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);
    });


    // MODULE 5: POPUP BOXES

    document.getElementById("alertBtn")?.addEventListener("click", function () {
        alert("Welcome to Campus Canteen!");

        writeOutput("popupStatus", "Alert box was displayed.");
    });

    document.getElementById("confirmBtn")?.addEventListener("click", function () {

        const result = confirm("Do you want to place a sample order?");

        writeOutput(
            "popupStatus",
            result
                ? "Confirm returned true: Order Confirmed."
                : "Confirm returned false: Order Cancelled."
        );
    });

    document.getElementById("promptBtn")?.addEventListener("click", function () {

        const customerName = prompt("Enter your name:");

        writeOutput(
            "popupStatus",
            customerName === null
                ? "Prompt was cancelled."
                : `Welcome, ${customerName.trim() || "Customer"}!`
        );
    });


    // MINI APPLICATION: FOOD MENU AND SHOPPING CART

    function dispatchCartUpdated() {
        if (cartItemsElement) {
            cartItemsElement.dispatchEvent(new Event("cartUpdated"));
        }
    }

    function addToCart(itemName) {

        const item = foodItems.find((food) => food.name === itemName);

        if (!item) return;

        const existingItem = cart.find(
            (cartItem) => cartItem.name === itemName
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...item,
                quantity: 1
            });
        }

        renderCart();
        dispatchCartUpdated();
    }

    function changeQuantity(itemName, change) {

        const item = cart.find(
            (cartItem) => cartItem.name === itemName
        );

        if (!item) return;

        item.quantity += change;

        if (item.quantity <= 0) {
            cart = cart.filter(
                (cartItem) => cartItem.name !== itemName
            );
        }

        renderCart();
        dispatchCartUpdated();
    }

    function removeItem(itemName) {

        cart = cart.filter(
            (item) => item.name !== itemName
        );

        renderCart();
        dispatchCartUpdated();
    }

    function calculateCartBill() {

        const subtotal = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const gst = calculateGST(subtotal);

        const discount = subtotal >= 200
            ? calculateDiscount(subtotal)
            : 0;

        const total = subtotal + gst - discount;

        return {
            subtotal,
            gst,
            discount,
            total
        };
    }

    function renderCart() {

        const cartItemsContainer = document.getElementById("cartItems");

        if (!cartItemsContainer) return;

        const totalQuantity = cart.reduce(
            (sum, item) => sum + item.quantity,
            0
        );

        const cartCount = document.getElementById("cartCount");

        if (cartCount) {
            cartCount.textContent =
                `${totalQuantity} item${totalQuantity === 1 ? "" : "s"}`;
        }

        if (cart.length === 0) {

            cartItemsContainer.innerHTML = `
                <p class="empty-cart">
                    Your cart is empty. Add something tasty!
                </p>
            `;

        } else {

            cartItemsContainer.innerHTML = cart.map((item) => `

                <div class="cart-row">

                    <div>
                        <strong>${item.name}</strong>
                        <small>
                            ${money(item.price)} each ·
                            Subtotal: ${money(item.price * item.quantity)}
                        </small>
                    </div>

                    <div class="quantity-controls">

                        <button
                            type="button"
                            data-action="decrease"
                            data-name="${item.name}"
                            aria-label="Decrease ${item.name} quantity">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            type="button"
                            data-action="increase"
                            data-name="${item.name}"
                            aria-label="Increase ${item.name} quantity">
                            +
                        </button>

                    </div>

                    <button
                        type="button"
                        class="remove-btn"
                        data-action="remove"
                        data-name="${item.name}">
                        Remove
                    </button>

                </div>

            `).join("");
        }

        const bill = calculateCartBill();

        const subtotalElement = document.getElementById("subtotal");
        const gstElement = document.getElementById("gst");
        const discountElement = document.getElementById("discount");
        const grandTotalElement = document.getElementById("grandTotal");

        if (subtotalElement) {
            subtotalElement.textContent = money(bill.subtotal);
        }

        if (gstElement) {
            gstElement.textContent = money(bill.gst);
        }

        if (discountElement) {
            discountElement.textContent = `−${money(bill.discount)}`;
        }

        if (grandTotalElement) {
            grandTotalElement.textContent = money(bill.total);
        }
    }


    // ADD FOOD ITEMS TO CART

    document.getElementById("foodGrid")?.addEventListener("click", function (event) {

        const button = event.target.closest("[data-food]");

        if (!button) return;

        addToCart(button.dataset.food);
    });


    // CHANGE QUANTITY OR REMOVE ITEMS

    cartItemsElement?.addEventListener("click", function (event) {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const itemName = button.dataset.name;

        if (action === "increase") {
            changeQuantity(itemName, 1);
        }

        if (action === "decrease") {
            changeQuantity(itemName, -1);
        }

        if (action === "remove") {
            removeItem(itemName);
        }
    });


    // FOOD SEARCH

    document.getElementById("foodSearch")?.addEventListener("input", function () {

        const query = this.value.toLowerCase().trim();

        const cards = document.querySelectorAll(".food-card");

        let visibleCount = 0;

        cards.forEach((card) => {

            const foodName = card.dataset.name || "";

            const matches = foodName.includes(query);

            card.hidden = !matches;

            if (matches) {
                visibleCount++;
            }
        });

        const menuCount = document.getElementById("menuCount");

        if (menuCount) {
            menuCount.textContent =
                `${visibleCount} choice${visibleCount === 1 ? "" : "s"} found`;
        }
    });


    // PLACE ORDER

    document.getElementById("placeOrderBtn")?.addEventListener("click", function () {

        if (cart.length === 0) {
            alert("Your cart is empty. Please add food items first.");
            return;
        }

        const bill = calculateCartBill();

        const confirmed = confirm(
            `Your total is ${money(bill.total)}. Do you want to place the order?`
        );

        if (!confirmed) {
            writeOutput(
                "orderMessage",
                "Order cancelled. Your cart is unchanged."
            );
            return;
        }

        const customerName = prompt("Please enter your name:");

        if (customerName === null || !customerName.trim()) {

            writeOutput(
                "orderMessage",
                "Order not placed. A customer name is required."
            );

            return;
        }

        const orderId = Math.floor(1000 + Math.random() * 9000);

        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId,
                status: "Success",
                customer: customerName.trim(),
                total: bill.total
            }
        });

        document.dispatchEvent(orderEvent);

        writeOutput(
            "orderMessage",
            `Thank you, ${customerName.trim()}! Your order #${orderId} is confirmed.`
        );

        alert(
            `Order placed successfully, ${customerName.trim()}! Your total is ${money(bill.total)}.`
        );

        cart = [];

        renderCart();
        dispatchCartUpdated();
    });


    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");
        });

        mainNav.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", function () {
                mainNav.classList.remove("open");
            });

        });
    }


    // TYPEWRITER EFFECT

    if (typeof Typewriter !== "undefined" &&
        document.getElementById("typewriter")) {

        new Typewriter("#typewriter", {
            strings: [
                "Good food.",
                "Smart ordering.",
                "Happy campus!"
            ],
            autoStart: true,
            loop: true,
            delay: 70,
            deleteSpeed: 40
        });
    }


    // PARTICLES BACKGROUND

    if (typeof particlesJS !== "undefined" &&
        document.getElementById("particles-js")) {

        particlesJS("particles-js", {

            particles: {
                number: {
                    value: 35,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },

                color: {
                    value: "#C9A46A"
                },

                shape: {
                    type: "circle"
                },

                opacity: {
                    value: 0.35,
                    random: true
                },

                size: {
                    value: 3,
                    random: true
                },

                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#A66B58",
                    opacity: 0.2,
                    width: 1
                },

                move: {
                    enable: true,
                    speed: 1.5,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out"
                }
            },

            interactivity: {
                detect_on: "canvas",

                events: {
                    onhover: {
                        enable: true,
                        mode: "grab"
                    },

                    onclick: {
                        enable: true,
                        mode: "push"
                    },

                    resize: true
                },

                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.4
                        }
                    },

                    push: {
                        particles_nb: 3
                    }
                }
            },

            retina_detect: true
        });
    }


    // VANILLA TILT EFFECT

    if (typeof VanillaTilt !== "undefined") {

        VanillaTilt.init(
            document.querySelectorAll(".food-card"),
            {
                max: 5,
                speed: 400,
                glare: true,
                "max-glare": 0.15
            }
        );
    }


    // INITIALIZE APPLICATION

    console.log(`${canteenName} application initialized.`);
    console.log("GST rate:", gstRate * 100 + "%");
    console.log("Available food items:", foodItems);

    renderCart();

});
