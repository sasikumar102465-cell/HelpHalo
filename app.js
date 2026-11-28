const tabs = document.querySelectorAll(".tab");
tabs.forEach(btn => btn.addEventListener("click", () => {
  tabs.forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById(btn.dataset.tab).classList.add("active");
  loadRequests();
}));

document.getElementById("helpForm").addEventListener("submit", async e => {
  e.preventDefault();
  const payload = {
    category: document.getElementById("category").value,
    zone: document.getElementById("zone").value,
    message: document.getElementById("message").value.trim()
  };
  const res = await fetch("/api/requests", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  const data = await res.json();
  const box = document.getElementById("confirmation");
  if (!res.ok) { box.textContent = data.error || "Could not submit request."; box.classList.remove("hidden"); return; }
  box.innerHTML = `<strong>Request submitted successfully!</strong><br>Your temporary ticket: <strong>${data.ticket}</strong><br>Priority assigned: ${data.priority}. Keep this ticket number for reference.`;
  box.classList.remove("hidden");
  e.target.reset();
  loadRequests();
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function card(r, admin=false) {
  const priority = r.priority === "High" ? "high" : "normal";
  let actions = "";
  if (r.status === "Open") actions = `<button onclick="updateStatus(${r.id},'Accepted')">Accept</button>`;
  if (r.status === "Accepted") actions = `<button onclick="updateStatus(${r.id},'Completed')">Complete</button>`;
  return `<article class="request"><div><h3>${escapeHtml(r.category)} · ${escapeHtml(r.ticket)}</h3>
  <p>${escapeHtml(r.message)}</p><p>Zone: ${escapeHtml(r.zone)} · Created: ${escapeHtml(r.created_at)}</p>
  <div class="meta"><span class="chip ${priority}">${escapeHtml(r.priority)} priority</span><span class="chip">${escapeHtml(r.status)}</span></div></div>
  ${admin ? `<div class="actions">${actions || '<span class="chip">Closed</span>'}</div>` : `<div class="actions">${actions || '<span class="chip">Closed</span>'}</div>`}</article>`;
}
async function updateStatus(id, status) {
  await fetch(`/api/requests/${id}`, {method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status})});
  loadRequests();
}
async function loadRequests() {
  const res = await fetch("/api/requests");
  const rows = await res.json();
  const list = rows.length ? rows.map(r => card(r)).join("") : '<div class="empty">No requests yet. Submit a demo request to see it here.</div>';
  document.getElementById("volunteerList").innerHTML = list;
  document.getElementById("adminList").innerHTML = rows.length ? rows.map(r => card(r,true)).join("") : '<div class="empty">No requests to display.</div>';
  document.getElementById("totalCount").textContent = rows.length;
  document.getElementById("highCount").textContent = rows.filter(r => r.priority === "High").length;
  document.getElementById("openCount").textContent = rows.filter(r => r.status === "Open").length;
  document.getElementById("doneCount").textContent = rows.filter(r => r.status === "Completed").length;
}
loadRequests();
