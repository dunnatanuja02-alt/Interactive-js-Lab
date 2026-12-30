
// CAMPUS CANTEEN - SHOPPING CART

let cart = [];

// ADD ITEM TO CART
function addToCart(name, price) {
    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}

// DISPLAY CART ITEMS
function displayCart() {
    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cart.forEach((item, index) => {
            cartItems.innerHTML += `
                <div class="cart-item">
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>
                    <p>Quantity: ${item.quantity}</p>

                    <button onclick="decreaseQuantity(${index})">-</button>
                    <button onclick="increaseQuantity(${index})">+</button>
                    <button onclick="removeItem(${index})">Remove</button>

                    <p>Total: ₹${item.price * item.quantity}</p>
                </div>
            `;
        });
    }

    calculateBill();
}

// INCREASE QUANTITY
function increaseQuantity(index) {
    cart[index].quantity++;
    displayCart();
}

// DECREASE QUANTITY
function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    displayCart();
}

// REMOVE ITEM
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

// CALCULATE BILL
function calculateBill() {
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    let gst = subtotal * 0.05;

    const calculateDiscount = amount =>
        amount >= 300 ? amount * 0.10 : 0;

    let discount = calculateDiscount(subtotal);
    let grandTotal = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("grandTotal").textContent =
        grandTotal.toFixed(2);
}

// PLACE ORDER
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add food items.");
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    let gst = subtotal * 0.05;

    const discount = subtotal >= 300 ? subtotal * 0.10 : 0;

    let grandTotal = subtotal + gst - discount;

    let confirmation = confirm(
        "Your total bill is ₹" + grandTotal.toFixed(2) +
        ". Do you want to place your order?"
    );

    if (!confirmation) {
        alert("Order cancelled!");
        return;
    }

    let customerName = prompt("Please enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter a valid name.");
        return;
    }

    let bill = "CAMPUS CANTEEN - FINAL BILL\n\n";

    bill += "Customer Name: " + customerName.trim() + "\n\n";
    bill += "Ordered Items:\n";

    cart.forEach(item => {
        bill += item.name + " x " + item.quantity +
            " = ₹" + (item.price * item.quantity) + "\n";
    });

    bill += "\nSubtotal: ₹" + subtotal.toFixed(2);
    bill += "\nGST: ₹" + gst.toFixed(2);
    bill += "\nDiscount: ₹" + discount.toFixed(2);
    bill += "\nFinal Total: ₹" + grandTotal.toFixed(2);

    alert(bill);
    alert("Thank you, " + customerName.trim() +
        "! Your order has been placed successfully.");

    cart = [];
    displayCart();
}

// INITIAL BILL DISPLAY
displayCart();
// TYPEWRITER.JS ANIMATION

const typingText = document.getElementById("typing-text");

const typewriter = new Typewriter(typingText, {
    loop: true,
    delay: 75
});

typewriter
    .typeString("Welcome to RGUKT Canteen!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Order Your Favourite Food!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Eat well,Study well!")
    .pauseFor(1500)
    .deleteAll()
    .start();
// PARTICLES.JS BACKGROUND

particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 50,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },

        "color": {
            "value": "#713b2e"
        },

        "shape": {
            "type": "circle"
        },

        "opacity": {
            "value": 0.5
        },

        "size": {
            "value": 4,
            "random": true
        },

        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#b87950",
            "opacity": 0.4,
            "width": 1
        },

        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out"
        }
    },

    "interactivity": {
        "detect_on": "canvas",

        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab"
            },

            "onclick": {
                "enable": true,
                "mode": "push"
            }
        },

        "modes": {
            "grab": {
                "distance": 140,
                "line_linked": {
                    "opacity": 1
                }
            },

            "push": {
                "particles_nb": 4
            }
        }
    },

    "retina_detect": true
});
// VANILLA TILT.JS - 3D FOOD CARD EFFECT

VanillaTilt.init(document.querySelectorAll(".food-card"), {
    max: 12,
    speed: 600,
    glare: true,
    "max-glare": 0.2,
    scale: 1.03,
    perspective: 1000,
    transition: true
});