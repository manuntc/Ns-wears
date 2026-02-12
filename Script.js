let products = JSON.parse(localStorage.getItem("ns_products")) || [];

const form = document.getElementById("productForm");
const list = document.getElementById("productsList");

function saveProducts() {
  localStorage.setItem("ns_products", JSON.stringify(products));
}

function renderProducts() {
  list.innerHTML = "";

  if (products.length === 0) {
    list.innerHTML = "<p>No products added yet.</p>";
    return;
  }

  products.forEach((p, index) => {
    const div = document.createElement("div");
    div.className = "productCard";

    div.innerHTML = `
      <img src="${p.image || 'https://via.placeholder.com/400x300?text=No+Image'}" alt="product"/>
      <div class="productInfo">
        <h3>${p.name}</h3>
        <p><b>Price:</b> NPR ${p.price}</p>
        <p><b>Cloth ID:</b> ${p.clothId}</p>
        <p><b>Category:</b> ${p.category || "N/A"}</p>

        <div class="badge">Stock: 
          S:${p.stock.S} | M:${p.stock.M} | L:${p.stock.L} | XL:${p.stock.XL} | XXL:${p.stock.XXL}
        </div>

        <div class="actions">
          <button class="editBtn" onclick="editProduct(${index})">Edit</button>
          <button class="delBtn" onclick="deleteProduct(${index})">Delete</button>
        </div>
      </div>
    `;

    list.appendChild(div);
  });
}

function deleteProduct(index) {
  if (confirm("Delete this product?")) {
    products.splice(index, 1);
    saveProducts();
    renderProducts();
  }
}

function editProduct(index) {
  const p = products[index];

  document.getElementById("name").value = p.name;
  document.getElementById("price").value = p.price;
  document.getElementById("category").value = p.category;
  document.getElementById("clothId").value = p.clothId;

  document.getElementById("stockS").value = p.stock.S;
  document.getElementById("stockM").value = p.stock.M;
  document.getElementById("stockL").value = p.stock.L;
  document.getElementById("stockXL").value = p.stock.XL;
  document.getElementById("stockXXL").value = p.stock.XXL;

  // remove old product so new submit updates it
  products.splice(index, 1);
  saveProducts();
  renderProducts();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value;
  const category = document.getElementById("category").value.trim();
  const clothId = document.getElementById("clothId").value.trim();

  const stock = {
    S: Number(document.getElementById("stockS").value),
    M: Number(document.getElementById("stockM").value),
    L: Number(document.getElementById("stockL").value),
    XL: Number(document.getElementById("stockXL").value),
    XXL: Number(document.getElementById("stockXXL").value),
  };

  const imgInput = document.getElementById("image");

  // Read image file as base64
  if (imgInput.files.length > 0) {
    const file = imgInput.files[0];
    const reader = new FileReader();

    reader.onload = function () {
      const product = {
        name,
        price,
        category,
        clothId,
        stock,
        image: ""
      };

      products.push(product);
      saveProducts();
      renderProducts();
      form.reset();
    };

    reader.readAsDataURL(file);
  } else {
    const product = {
      name,
      price,
      category,
      clothId,
      stock,
      image: ""
    };

    products.push(product);
    saveProducts();
    renderProducts();
    form.reset();
  }
});

renderProducts();