const API_URL = "http://localhost:5000/api";

async function loadRequests() {
  const res = await fetch(`${API_URL}/requests`);
  const data = await res.json();
  const tbody = document.querySelector("#requestsTable tbody");
  tbody.innerHTML = "";

  data.forEach(r => {
    tbody.innerHTML += `
      <tr>
        <td>${r.id}</td>
        <td>${r.name}</td>
        <td>${r.email}</td>
        <td>${r.service_type}</td>
        <td>${r.status}</td>
        <td>
          <button class="action-btn complete" onclick="updateStatus(${r.id}, 'Completed')">Completed</button>
          <button class="action-btn delete" onclick="deleteRequest(${r.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

document.querySelector("#requestForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const request = {
    name: name.value,
    email: email.value,
    service_type: service_type.value,
    description: description.value,
  };

  await fetch(`${API_URL}/request`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  e.target.reset();
  loadRequests();
});

async function updateStatus(id, status) {
  await fetch(`${API_URL}/request/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  loadRequests();
}

async function deleteRequest(id) {
  await fetch(`${API_URL}/request/${id}`, { method: "DELETE" });
  loadRequests();
}

loadRequests();

