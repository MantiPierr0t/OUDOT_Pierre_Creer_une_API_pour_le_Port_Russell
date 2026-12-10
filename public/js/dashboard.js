(async function initDashboard() {
  const user = await protectPage();
  if (!user) return;
  document.getElementById("username").textContent = user.username;
  document.getElementById("user-email").textContent = user.email;
  const now = new Date();
  document.getElementById("today").textContent = now.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  try {
    const [catways, users] = await Promise.all([api("/catways"), api("/users")]);
    const allReservations = (await Promise.all(catways.map(c => api(`/catways/${c.catwayNumber}/reservations`)))).flat();
    const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    const current = allReservations.filter(r => new Date(r.startDate) <= today && new Date(r.endDate) >= today);
    document.getElementById("catway-count").textContent = catways.length;
    document.getElementById("reservation-count").textContent = current.length;
    document.getElementById("user-count").textContent = users.length;
    const tbody = document.getElementById("current-reservations");
    tbody.innerHTML = current.length ? current.map(r => `<tr><td>${r.catwayNumber}</td><td>${escapeHtml(r.clientName)}</td><td>${escapeHtml(r.boatName)}</td><td>${formatDate(r.startDate)}</td><td>${formatDate(r.endDate)}</td></tr>`).join("") : '<tr><td colspan="5" class="empty">Aucune réservation en cours.</td></tr>';
  } catch (error) { console.error(error); }
})();
function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }
