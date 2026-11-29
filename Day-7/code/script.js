let products = [
    {id:1, name:"Water Lily", price:8999, category:"Purifier", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST7Svu4aoPtt7Fr1kwngqVvjQHTJN4qXVf6_p2nwvyVQ&s=10"},
    {id:2, name:"RO Water Filter", price:799, category:"Filter", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvhfx53ubLBtje3yI4KuePKk_oqWtUH0I-8mRpMrb8Pw&s=10"},
    {id:3, name:"RO Membrane", price:1499, category:"Spare Parts", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK0lWDp1HBOyzinV_ZJ5okLPndElqR6bycVv9vlfQI3w&s=10"},
    {id:4, name:"RO Water Pump", price:1199, category:"Spare Parts", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQwnC4cZ4SvcT0Xe5vM_cIJG5Nt4sXFSL95DXOQkCEKA&s=10"},
    {id:5, name:"Carbon Filter", price:599, category:"Filter", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxNI_ZyLlX_VNcNTmyWDEspZ38f5-Dj6Pnh42KzF1rvg&s=10"},
    {id:6, name:"clean water", price:12999, category:"Purifier", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeMslEZ925GtfIGQZbZ4_5Oi8W3G361kpN0_3njTo_VA&s=10"}
];
let productList = document.getElementById("product-list");
function displayProducts(list) {
    if (!productList) return;
    productList.innerHTML = "";
    list.forEach(function(p) {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${p.image}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>Price: ₹${p.price}</p>
                <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
                <a href="productD.html?id=${p.id}">View Details</a>
            </div>`;
    });
}
displayProducts(products);
let search = document.getElementById("search");
let category = document.getElementById("category");
if (search && category) {
    function filterProducts() {
        let result = products.filter(function(p) {
            return p.name.toLowerCase().includes(search.value.toLowerCase()) &&
                (category.value == "all" || p.category == category.value);
        });
        displayProducts(result);
    }
    search.oninput = filterProducts;
    category.onchange = filterProducts;
}
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let p = products.find(function(item) { return item.id == id; });
    let item = cart.find(function(item) { return item.id == id; });
    if (!p) return;
    if (item) item.quantity++;
    else cart.push({...p, quantity:1});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
    updateCartCount();
}
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = 0;
    cart.forEach(function(p) { count += Number(p.quantity) || 0; });
    document.querySelectorAll(".cart-count").forEach(function(item) {
        item.innerText = count;
    });
}
updateCartCount();
let cartItems = document.getElementById("cart-items");
if (cartItems) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;
    cartItems.innerHTML = "";
    cart.forEach(function(p) {
        let quantity = Number(p.quantity) || 1;
        let subtotal = p.price * quantity;
        total += subtotal;
        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${p.image}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>Price: ₹${p.price}</p>
                <p>Quantity: ${quantity}</p>
                <p>Subtotal: ₹${subtotal}</p>
            </div>`;
    });

    document.getElementById("cart-total").innerText = total;
    if (cart.length == 0) cartItems.innerHTML = "<p>Your cart is empty!</p>";
}
let productDetail = document.getElementById("product-detail");
if (productDetail) {
    let id = new URLSearchParams(window.location.search).get("id");
    let p = products.find(function(item) { return item.id == id; });
    if (p) {
        productDetail.innerHTML = `
            <div class="detail-card">
                <img src="${p.image}" alt="${p.name}">
                <div class="detail-info">
                    <h2>${p.name}</h2>
                    <p>High quality ${p.name} for clean drinking water.</p>
                    <h3>Price: ₹${p.price}</h3>
                    <p>Features:</p>
                    <ul>
                        <li>High quality product</li>
                        <li>Easy installation</li>
                        <li>Durable design</li>
                        <li>Suitable for home use</li>
                    </ul>
                    <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
                    <a href="productL.html" class="btn">Back to Products</a>
                </div>
            </div>`;
    } else {
        productDetail.innerHTML = "<h2>Product not found!</h2>";
    }
}
let signup = document.getElementById("signup-form");
if (signup) {
    signup.onsubmit = function(e) {
        e.preventDefault();
        let pass = document.getElementById("signup-password").value;
        let confirm = document.getElementById("confirm-password").value;
        let msg = document.getElementById("signup-message");

        msg.innerText = pass == confirm ? "Signup successful" : "Password does not match";
        msg.style.color = pass == confirm ? "green" : "red";
    };
}
let login = document.getElementById("login-form");
if (login) {
    login.onsubmit = function(e) {
        e.preventDefault();
        let email = document.getElementById("login-email").value;
        let password = document.getElementById("login-password").value;
        if (email == "" || password == "") alert("Please enter all details");
        else {
            alert("Login successful");
            window.location.href = "home.html";
        }
    };
}
function checkout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length == 0) alert("Your cart is empty!");
    else {
        alert("Order placed successfully!");
        localStorage.removeItem("cart");
        updateCartCount();
        window.location.href = "home.html";
    }
}
