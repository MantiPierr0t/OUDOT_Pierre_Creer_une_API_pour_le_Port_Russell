const usersBody = document.getElementById("users-table");
const userMessage = document.getElementById("user-message");
let usersCache = [];
function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }
async function loadUsers() {
  try {
    usersCache = await api("/users");
    usersBody.innerHTML = usersCache.length ? usersCache.map(u => `<tr><td>${escapeHtml(u.username)}</td><td>${escapeHtml(u.email)}</td><td><button class="btn btn-edit btn-small" data-edit="${encodeURIComponent(u.email)}">Modifier</button><button class="btn btn-danger btn-small" data-delete="${encodeURIComponent(u.email)}">Supprimer</button></td></tr>`).join("") : '<tr><td colspan="3" class="empty">Aucun utilisateur.</td></tr>';
  } catch (e) { showMessage(userMessage, e.message, true); }
}
document.getElementById("user-form").addEventListener("submit", async e => {
  e.preventDefault();
  try {
    await api("/users", { method: "POST", body: JSON.stringify({
      username: document.getElementById("username").value.trim(),
      email: document.getElementById("user-email").value.trim(),
      password: document.getElementById("user-password").value
    }) });
    e.target.reset(); showMessage(userMessage, "Utilisateur créé."); loadUsers();
  } catch (err) { showMessage(userMessage, err.message, true); }
});
usersBody.addEventListener("click", async e => {
  const encoded = e.target.dataset.edit || e.target.dataset.delete;
  if (!encoded) return;
  const email = decodeURIComponent(encoded);
  const user = usersCache.find(u => u.email === email);
  if (e.target.dataset.edit) {
    const username = prompt("Nom d'utilisateur :", user.username);
    if (username === null) return;
    const newEmail = prompt("Adresse email :", user.email);
    if (newEmail === null) return;
    const password = prompt("Nouveau mot de passe (laisser vide pour ne pas changer) :");
    const payload = { username, email: newEmail };
    if (password) payload.password = password;
    try { await api(`/users/${encodeURIComponent(email)}`, { method: "PUT", body: JSON.stringify(payload) }); showMessage(userMessage, "Utilisateur modifié."); loadUsers(); }
    catch (err) { showMessage(userMessage, err.message, true); }
  } else if (confirm(`Supprimer le compte ${email} ?`)) {
    try { await api(`/users/${encodeURIComponent(email)}`, { method: "DELETE" }); showMessage(userMessage, "Utilisateur supprimé."); loadUsers(); }
    catch (err) { showMessage(userMessage, err.message, true); }
  }
});
document.getElementById("refresh-users").addEventListener("click", loadUsers);
protectPage().then(user => { if (user) loadUsers(); });
