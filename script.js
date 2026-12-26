console.log("Campus Canteen Application Started!");
//variables and scope
console.log("----- VARIABLES -----");
//var-used to declare variables
var studentName = "Tanuja";
console.log("Var:", studentName);
//let-it is used when a variables's value needs to change
let age = 18;
console.log("Let:", age);
//const-used when a variables should not be reassigned
const college = " RGUKT Nuzvid";
console.log("Const:", college);
//global scope
let course = "Computer Science";
function showCourse() {
    console.log("Global Scope:", course);
}
showCourse();
// function scope
function showFunctionScope() {
    var marks = 85;
    console.log("Function Scope:", marks);
}
showFunctionScope();
//block scope
{
    let subject = "JavaScript";
    const topic = "Variables";

    console.log("Block Scope:", subject);
    console.log("Block Topic:", topic);
}
//lexical scope
function outerFunction() {
    let message = "Welcome to JavaScript";

    function innerFunction() {
        console.log("Lexical Scope:", message);
    }

    innerFunction();
}
outerFunction();
// javascript functions

function showFunctionExamples() {
    let result = "";
    // 1. FUNCTION DECLARATION
    function greet() {
        return "Hello, Welcome to Campus Canteen!";
    }
    result += "Function Declaration: " + greet() + "<br>";
    // 2. FUNCTION EXPRESSION
    const add = function(a, b) {
        return a + b;
    };
    result += "Function Expression: 13 + 40 = " + add(13, 40) + "<br>";
    // 3. ARROW FUNCTION
    const multiply = (a, b) => a * b;

    result += "Arrow Function: 15 × 4 = " + multiply(15, 4) + "<br>";
    // 4. ANONYMOUS FUNCTION
    const message = function() {
        return "This is an anonymous function.";
    };
    result += "Anonymous Function: " + message() + "<br>";
    // 5. IIFE
    const iifeResult = (function() {
        return "IIFE executed successfully!";
    })();
    result += "IIFE: " + iifeResult;
    document.getElementById("functionOutput").innerHTML = result;
}
// JAVASCRIPT EVENTS

// 1. MOUSE EVENTS
const clickBtn = document.getElementById("clickBtn");
const mouseArea = document.getElementById("mouseArea");
const mouseOutput = document.getElementById("mouseOutput");

clickBtn.addEventListener("click", function() {
    mouseOutput.textContent = "Click event occurred!";
});

mouseArea.addEventListener("mouseover", function() {
    mouseOutput.textContent = "Mouse Over event occurred!";
});

mouseArea.addEventListener("mouseout", function() {
    mouseOutput.textContent = "Mouse Out event occurred!";
});

mouseArea.addEventListener("dblclick", function() {
    mouseOutput.textContent = "Double Click event occurred!";
});

mouseArea.addEventListener("mousedown", function() {
    mouseOutput.textContent = "Mouse Down event occurred!";
});

mouseArea.addEventListener("mouseup", function() {
    mouseOutput.textContent = "Mouse Up event occurred!";
});

mouseArea.addEventListener("mousemove", function() {
    mouseOutput.textContent = "Mouse Move event occurred!";
});
// 2. KEYBOARD EVENTS
const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function(event) {
    keyboardOutput.textContent =
        "Key Down: " + event.key;
});

keyboardInput.addEventListener("keyup", function(event) {
    keyboardOutput.textContent =
        "Key Up: " + event.key;
});
// 3. FORM EVENTS
const demoForm = document.getElementById("demoForm");
const studentInput = document.getElementById("studentInput");
const courseSelect = document.getElementById("courseSelect");
const formOutput = document.getElementById("formOutput");

studentInput.addEventListener("input", function() {
    formOutput.textContent =
        "You are typing: " + studentInput.value;
});

studentInput.addEventListener("focus", function() {
    formOutput.textContent = "Name input is focused.";
});

studentInput.addEventListener("blur", function() {
    formOutput.textContent = "Name input lost focus.";
});

courseSelect.addEventListener("change", function() {
    formOutput.textContent =
        "Selected course: " + courseSelect.value;
});

demoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formOutput.textContent =
        "Form submitted successfully!";
});
// 4. WINDOW EVENTS
window.addEventListener("resize", function() {

    document.getElementById("windowOutput").textContent =
        "Window resized! Width: " + window.innerWidth +
        "px, Height: " + window.innerHeight + "px";

});
// JAVASCRIPT EVENT TRIGGERS

const triggerOutput = document.getElementById("triggerOutput");


// 1. INLINE EVENT HANDLING

function inlineMessage() {
    triggerOutput.textContent =
        "Inline event handling executed!";
}


// 2. DOM EVENT PROPERTY

const domBtn = document.getElementById("domBtn");

domBtn.onclick = function() {
    triggerOutput.textContent =
        "DOM event property executed!";
};


// 3. addEventListener()

const addBtn = document.getElementById("addBtn");

function addMessage() {
    triggerOutput.textContent =
        "Event listener added successfully!";
}

addBtn.addEventListener("click", addMessage);


// 4. removeEventListener()

const removeBtn = document.getElementById("removeBtn");

function removeMessage() {
    triggerOutput.textContent =
        "Remove button clicked!";
}

removeBtn.addEventListener("click", removeMessage);

removeBtn.addEventListener("dblclick", function() {
    removeBtn.removeEventListener("click", removeMessage);

    triggerOutput.textContent =
        "Click event listener removed!";
});


// 5. PROGRAMMATIC click()

const actualBtn = document.getElementById("actualBtn");
const programBtn = document.getElementById("programBtn");

actualBtn.addEventListener("click", function() {
    triggerOutput.textContent =
        "Actual button was clicked!";
});

programBtn.addEventListener("click", function() {
    actualBtn.click();
});


// 6. CUSTOM EVENT AND dispatchEvent()

const customBtn = document.getElementById("customBtn");

customBtn.addEventListener("campusEvent", function(event) {
    triggerOutput.textContent =
        "Custom Event: " + event.detail.message;
});

customBtn.addEventListener("click", function() {

    const myEvent = new CustomEvent("campusEvent", {
        detail: {
            message: "Welcome to Campus Canteen!"
        }
    });

    customBtn.dispatchEvent(myEvent);

});
// JAVASCRIPT POPUP BOXES


// 1. ALERT BOX

function showAlert() {

    alert("Welcome to Campus Canteen!");

    document.getElementById("popupOutput").textContent =
        "Alert box displayed successfully!";
}


// 2. CONFIRM BOX

function showConfirm() {

    let result = confirm("Do you want to continue?");

    if (result) {

        document.getElementById("popupOutput").textContent =
            "You clicked OK!";

    } else {

        document.getElementById("popupOutput").textContent =
            "You clicked Cancel!";

    }
}


// 3. PROMPT BOX

function showPrompt() {

    let customerName = prompt("Please enter your name:");

    if (customerName === null) {

        document.getElementById("popupOutput").textContent =
            "You cancelled the prompt.";

    } else if (customerName.trim() === "") {

        document.getElementById("popupOutput").textContent =
            "You did not enter a name.";

    } else {

        document.getElementById("popupOutput").textContent =
            "Welcome, " + customerName + "!";

    }
}
// SHOPPING CART FUNCTIONALITY

// Array to store cart items
let cart = [];


// ADD TO CART FUNCTION

function addToCart(name, price) {

    // Check whether item already exists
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


// DISPLAY CART FUNCTION

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

        return;
    }

    cart.forEach((item, index) => {

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <button onclick="decreaseQuantity(${index})">-</button>

                <button onclick="increaseQuantity(${index})">+</button>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

                <p>Total: ₹${item.price * item.quantity}</p>

            </div>
        `;

    });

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
// BILL CALCULATION

function calculateBill() {

    // Calculate subtotal
    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

    });


    // Calculate GST (5%)
    let gst = subtotal * 0.05;


    // DISCOUNT USING ARROW FUNCTION
    const calculateDiscount = (amount) => {

        if (amount >= 300) {
            return amount * 0.10;
        } else {
            return 0;
        }

    };


    let discount = calculateDiscount(subtotal);


    // Calculate final total
    let grandTotal = subtotal + gst - discount;


    // Display bill details
    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("grandTotal").textContent =
        grandTotal.toFixed(2);

}
// PLACE ORDER FUNCTION

function placeOrder() {

    // Check whether cart is empty
    if (cart.length === 0) {

        alert("Your cart is empty! Please add food items.");

        return;
    }


    // Calculate final bill
    calculateBill();


    // Calculate subtotal
    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

    });


    // Calculate GST
    let gst = subtotal * 0.05;


    // Calculate discount
    const calculateDiscount = (amount) => {

        return amount >= 300 ? amount * 0.10 : 0;

    };

    let discount = calculateDiscount(subtotal);


    // Calculate grand total
    let grandTotal = subtotal + gst - discount;


    // Confirm order
    let confirmation = confirm(
        "Your total bill is ₹" + grandTotal.toFixed(2) +
        ". Do you want to place your order?"
    );


    if (!confirmation) {

        alert("Order cancelled!");

        return;
    }


    // Get customer name
    let customerName = prompt("Please enter your name:");


    if (customerName === null || customerName.trim() === "") {

        alert("Please enter a valid name. Order not placed.");

        return;
    }


    // Generate bill
    let bill = "CAMPUS CANTEEN - FINAL BILL\n\n";

    bill += "Customer Name: " + customerName.trim() + "\n\n";

    bill += "Ordered Items:\n";

    cart.forEach(item => {

        bill += item.name + " x " + item.quantity +
            " = ₹" + (item.price * item.quantity) + "\n";

    });

    bill += "\nSubtotal: ₹" + subtotal.toFixed(2);

    bill += "\nGST (5%): ₹" + gst.toFixed(2);

    bill += "\nDiscount: ₹" + discount.toFixed(2);

    bill += "\nFinal Total: ₹" + grandTotal.toFixed(2);


    // Display final bill
    alert(bill);


    // Order success message
    alert(
        "Thank you, " + customerName.trim() +
        "! Your order has been placed successfully."
    );


    // Clear cart
    cart = [];

    displayCart();

}