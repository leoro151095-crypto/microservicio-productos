const createForm = document.getElementById("createForm");
const createMessage = document.getElementById("createMessage");
const searchForm = document.getElementById("searchForm");
const searchResult = document.getElementById("searchResult");
const productsTableBody = document.getElementById("productsTableBody");
const reloadBtn = document.getElementById("reloadBtn");

async function loadProducts() {
  productsTableBody.innerHTML = "";

  try {
    const response = await fetch("/products");
    const products = await response.json();

    if (!Array.isArray(products) || products.length === 0) {
      const row = document.createElement("tr");
      row.innerHTML = '<td colspan="5">No hay productos registrados.</td>';
      productsTableBody.appendChild(row);
      return;
    }

    products.forEach((product) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.description}</td>
        <td>${product.price}</td>
        <td>${product.created_at}</td>
      `;
      productsTableBody.appendChild(row);
    });
  } catch (error) {
    const row = document.createElement("tr");
    row.innerHTML = '<td colspan="5">Error al cargar productos.</td>';
    productsTableBody.appendChild(row);
  }
}

createForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  createMessage.textContent = "";

  const formData = new FormData(createForm);
  const payload = {
    name: formData.get("name"),
    description: formData.get("description"),
    price: Number(formData.get("price"))
  };

  try {
    const response = await fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      createMessage.textContent = `Error: ${data.error || "No se pudo crear"}`;
      return;
    }

    createMessage.textContent = `Producto creado con ID ${data.id}`;
    createForm.reset();
    loadProducts();
  } catch (error) {
    createMessage.textContent = "Error de red al crear producto.";
  }
});

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const id = document.getElementById("productId").value;

  try {
    const response = await fetch(`/products/${id}`);
    const data = await response.json();

    searchResult.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    searchResult.textContent = "Error al consultar producto.";
  }
});

reloadBtn.addEventListener("click", loadProducts);

loadProducts();
