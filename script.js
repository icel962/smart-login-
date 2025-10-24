const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();
    const errorMsg = document.getElementById("registerError");

    if (!validateEmail(email)) {
      errorMsg.textContent = "❌ Please enter a valid email address.";
      return;
    }
    if (password.length < 6) {
      errorMsg.textContent = "❌ Password must be at least 6 characters.";
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some((user) => user.email === email)) {
      errorMsg.textContent = "⚠️ Email already exists. Try another.";
      return;
    }
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("✅ Registration successful! Redirecting to login...");
    window.location.href = "index.html";
  });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const errorMsg = document.getElementById("loginError");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email && u.password === password);

    if (!validateEmail(email)) {
      errorMsg.textContent = "❌ Please enter a valid email.";
      return;
    }
    if (!users.some((u) => u.email === email)) {
      errorMsg.textContent = "❌ Email not found.";
      return;
    }
    if (!user) {
      errorMsg.textContent = "❌ Incorrect password.";
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));
    window.location.href = "home.html";
  });
}

const welcomeMsg = document.getElementById("welcomeMsg");
if (welcomeMsg) {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user) {
    window.location.href = "index.html";
  } else {
    welcomeMsg.textContent = `Welcome, ${user.name}! 🎉`;
  }
}

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}