const reservationBody = document.getElementById("reservations-table");
const reservationMessage = document.getElementById("reservation-message");
let reservationsCache = [];
function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }

async function loadReservations() {
  try {
    const catways = await api("/catways");
    const select = document.getElementById("reservation-catway");
    const previous = select.value;
    select.replaceChildren(new Option("Sélectionner un catway", ""), ...catways.map(c => new Option(`Catway ${c.catwayNumber} — ${c.catwayType}`, c.catwayNumber)));
    if (catways.some(c => String(c.catwayNumber) === previous)) select.value = previous;
    reservationsCache = (await Promise.all(catways.map(c => api(`/catways/${c.catwayNumber}/reservations`)))).flat();
    reservationsCache.sort((a,b) => new Date(a.startDate)-new Date(b.startDate));
    reservationBody.innerHTML = reservationsCache.length ? reservationsCache.map(r => `<tr><td>${r.catwayNumber}</td><td>${escapeHtml(r.clientName)}</td><td>${escapeHtml(r.boatName)}</td><td>${formatDate(r.startDate)}</td><td>${formatDate(r.endDate)}</td><td class="action-cell"><button class="btn btn-edit btn-small" data-edit="${r._id}">Modifier</button><button class="btn btn-danger btn-small" data-delete="${r._id}">Supprimer</button></td></tr>`).join("") : '<tr><td colspan="6" class="empty">Aucune réservation enregistrée.</td></tr>';
  } catch (e) { showMessage(reservationMessage, e.message, true); }
}
document.getElementById("reservation-form").addEventListener("submit", async e => {
  e.preventDefault();
  const number = Number(document.getElementById("reservation-catway").value);
  const payload = {
    clientName: document.getElementById("clientName").value.trim(),
    boatName: document.getElementById("boatName").value.trim(),
    startDate: document.getElementById("startDate").value,
    endDate: document.getElementById("endDate").value
  };
  if (payload.endDate <= payload.startDate) return showMessage(reservationMessage, "La date de fin doit être après la date de début.", true);
  try {
    await api(`/catways/${number}/reservations`, { method: "POST", body: JSON.stringify(payload) });
    e.target.reset(); showMessage(reservationMessage, "Réservation créée."); loadReservations();
  } catch (err) { showMessage(reservationMessage, err.message, true); }
});
reservationBody.addEventListener("click", async e => {
  const id = e.target.dataset.edit || e.target.dataset.delete;
  if (!id) return;
  const r = reservationsCache.find(item => item._id === id);
  const number = r.catwayNumber;
  if (e.target.dataset.edit) {
    const clientName = prompt("Nom du client :", r.clientName);
    if (clientName === null) return;
    const boatName = prompt("Nom du bateau :", r.boatName);
    if (boatName === null) return;
    const startDate = prompt("Date de début (AAAA-MM-JJ) :", String(r.startDate).slice(0,10));
    if (startDate === null) return;
    const endDate = prompt("Date de fin (AAAA-MM-JJ) :", String(r.endDate).slice(0,10));
    if (endDate === null) return;
    try {
      await api(`/catways/${number}/reservations/${id}`, { method: "PUT", body: JSON.stringify({ clientName, boatName, startDate, endDate }) });
      showMessage(reservationMessage, "Réservation modifiée."); loadReservations();
    } catch (err) { showMessage(reservationMessage, err.message, true); }
  } else if (confirm("Supprimer cette réservation ?")) {
    try { await api(`/catways/${number}/reservations/${id}`, { method: "DELETE" }); showMessage(reservationMessage, "Réservation supprimée."); loadReservations(); }
    catch (err) { showMessage(reservationMessage, err.message, true); }
  }
});
document.getElementById("refresh-reservations").addEventListener("click", loadReservations);
protectPage().then(user => { if (user) loadReservations(); });
