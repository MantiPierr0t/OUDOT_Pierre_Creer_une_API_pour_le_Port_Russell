const API = "/api";

async function api(url, options = {}) {
  const response = await fetch(`${API}${url}`, {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const data = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && !location.pathname.endsWith("index.html") && location.pathname !== "/") {
      location.href = "/";
    }
    throw new Error(data.message || "Une erreur est survenue.");
  }
  return data;
}

function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("fr-FR");
}
function showMessage(element, message, isError = false) {
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("error", isError);
}
async function protectPage() {
  try { return (await api("/me")).user; }
  catch { location.href = "/"; return null; }
}
async function logout() {
  try { await api("/logout"); } finally { location.href = "/"; }
}
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const logoutButton = document.getElementById("logout");
  if (logoutButton) logoutButton.addEventListener("click", logout);
});
