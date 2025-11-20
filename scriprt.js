const BASE_URL = "http://localhost:3000/services";

function show(data) {
  document.getElementById("output").textContent = JSON.stringify(data, null, 2);
}

async function getServices() {
  const res = await fetch(BASE_URL);
  show(await res.json());
}

async function getServiceById() {
  const id = prompt("Введіть ID:");
  const res = await fetch(`${BASE_URL}/${id}`);
  show(await res.json());
}

async function createService() {
  const name = prompt("Назва послуги:");
  const price = prompt("Ціна:");

  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price: Number(price) })
  });

  show(await res.json());
}

async function updateService() {
  const id = prompt("ID для оновлення:");
  const name = prompt("Нова назва:");
  const price = prompt("Нова ціна:");

  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price: Number(price) })
  });

  show(await res.json());
}

async function deleteService() {
  const id = prompt("ID для видалення:");

  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });

  show(await res.json());
}
 