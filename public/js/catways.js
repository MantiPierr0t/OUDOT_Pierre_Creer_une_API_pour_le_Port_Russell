let catwaysCache = [];
const catwayBody = document.getElementById("catways-table");
const catwayMessage = document.getElementById("catway-message");
function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }

async function loadCatways() {
  try {
    catwaysCache = await api("/catways");
    catwayBody.innerHTML = catwaysCache.length ? catwaysCache.map(c => `<tr><td>${c.catwayNumber}</td><td>${c.catwayType}</td><td>${escapeHtml(c.catwayState)}</td><td class="action-cell"><button class="btn btn-edit btn-small" data-edit="${c.catwayNumber}">Modifier l'état</button><button class="btn btn-danger btn-small" data-delete="${c.catwayNumber}">Supprimer</button></td></tr>`).join("") : '<tr><td colspan="4" class="empty">Aucun catway enregistré.</td></tr>';
  } catch (e) { showMessage(catwayMessage, e.message, true); }
}
document.getElementById("catway-form").addEventListener("submit", async e => {
  e.preventDefault();
  try {
    await api("/catways", { method: "POST", body: JSON.stringify({
      catwayNumber: Number(document.getElementById("catwayNumber").value),
      catwayType: document.getElementById("catwayType").value,
      catwayState: document.getElementById("catwayState").value.trim()
    }) });
    e.target.reset(); showMessage(catwayMessage, "Catway ajouté avec succès."); loadCatways();
  } catch (err) { showMessage(catwayMessage, err.message, true); }
});
catwayBody.addEventListener("click", async e => {
  const edit = e.target.dataset.edit, del = e.target.dataset.delete;
  if (edit) {
    const current = catwaysCache.find(c => c.catwayNumber === Number(edit));
    const state = prompt("Nouvel état du catway :", current.catwayState);
    if (state === null || !state.trim()) return;
    try { await api(`/catways/${edit}`, { method: "PUT", body: JSON.stringify({ catwayState: state.trim() }) }); loadCatways(); }
    catch (err) { showMessage(catwayMessage, err.message, true); }
  }
  if (del && confirm(`Supprimer le catway ${del} ?`)) {
    try { await api(`/catways/${del}`, { method: "DELETE" }); showMessage(catwayMessage, "Catway supprimé."); loadCatways(); }
    catch (err) { showMessage(catwayMessage, err.message, true); }
  }
});
document.getElementById("refresh-catways").addEventListener("click", loadCatways);
protectPage().then(user => { if (user) loadCatways(); });
