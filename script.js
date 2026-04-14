const products = [
  {
    name:"Shoes",
    price:50,
    category:"men",
    img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80"
  },
  {
    name:"Dress",
    price:45,
    category:"women",
    img:"https://images.unsplash.com/photo-1520962918287-7448c2878f65?auto=format&fit=crop&w=400&q=80"
  },
  {
    name:"Laptop",
    price:1000,
    category:"electronics",
    img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80"
  },
  {
    name:"Camera",
    price:500,
    category:"electronics",
    img:"https://images.unsplash.com/photo-1519183071298-a2962be96a0b?auto=format&fit=crop&w=400&q=80"
  },
  {
    name:"Sofa",
    price:300,
    category:"household",
    img:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80"
  }
];

let cart = [];

function displayProducts(list) {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <div class="rating">⭐⭐⭐⭐☆</div>
        <button onclick="addToCart('${p.name}')">Add to Cart</button>
      </div>
    `;
  });
}

displayProducts(products);

function searchProducts() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let filtered = products.filter(p => p.name.toLowerCase().includes(input));
  displayProducts(filtered);
}

function filterCategory(cat) {
  if (cat === "all") {
    displayProducts(products);
  } else {
    let filtered = products.filter(p => p.category === cat);
    displayProducts(filtered);
  }
}

function addToCart(item) {
  cart.push(item);
  document.getElementById("cart-count").innerText = cart.length;
}

function showCart() {
  document.getElementById("cart").classList.remove("hidden");
  let list = document.getElementById("cart-items");
  list.innerHTML = "";

  cart.forEach(i => {
    list.innerHTML += `<li>${i}</li>`;
  });
}

function closeCart() {
  document.getElementById("cart").classList.add("hidden");
}