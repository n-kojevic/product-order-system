"use strict";

const apiUrl = "/products";
// Backend API endpoint

/**
 * Fetch all products from the backend and display them in the list
 */
async function fetchProducts() {
  const res = await fetch(apiUrl);
  const products = await res.json();

  const ul = document.getElementById("products");
  ul.innerHTML = ""; // Clear existing list items

  // Create list item for each product
  products.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = `${p.name} – $${p.price}`;
    ul.appendChild(li);
  });
}

/**
 * Add a new product by sending POST request to the backend
 */
async function addProduct() {
  const name = document.getElementById("product-name").value.trim();
  const price = parseFloat(document.getElementById("product-price").value);

  // Basic input validation
  if (!name || isNaN(price)) {
    return alert("Please enter valid name and price.");
  }

  // Send POST request with new product data
  await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, price }),
  });

  // Reset input fields
  document.getElementById("product-name").value = "";
  document.getElementById("product-price").value = "";

  // Refresh the product list
  fetchProducts();
}

// Initial fetch to populate the list on page load
fetchProducts();
