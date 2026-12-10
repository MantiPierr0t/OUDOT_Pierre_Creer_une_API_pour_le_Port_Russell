document.getElementById("login-form").addEventListener("submit", async (event) => {

  event.preventDefault();

  const message = document.getElementById("login-message");

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  try {
    await api("/login", { method: "POST", body: JSON.stringify({ email, password }) });
    location.href = "/dashboard.html";
  } 
  
  catch (error) { 
    showMessage(message, error.message, true); 
  }
});
