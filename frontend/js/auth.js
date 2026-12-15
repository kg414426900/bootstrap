/**
 * PROJECTVERSE — Authentication & Session Helper
 * Connects to /api/auth/* when backend is running, with graceful localStorage fallback
 * so static preview or file:// mode also works seamlessly.
 */
(function () {
  const TOKEN_KEY = "pv_auth_token";
  const USER_KEY = "pv_auth_user";
  const LOCAL_USERS_KEY = "pv_local_users";

  const API_BASE =
    window.location.protocol === "file:" ||
    (window.location.hostname && window.location.port && window.location.port !== "5000")
      ? "http://localhost:5000/api"
      : "/api";

  function getDefaultUsers() {
    return [
      {
        id: "user-kajal-01",
        name: "Kajal Gupta",
        email: "kg414426@gmail.com",
        password: "Kajal@2026",
        role: "Software Developer & AI/ML Enthusiast",
        university: "JUET, Guna (B.Tech CSAIML)",
        location: "Indore, Madhya Pradesh, India",
      },
    ];
  }

  function getLocalUsers() {
    try {
      const raw = localStorage.getItem(LOCAL_USERS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const defaults = getDefaultUsers();
    try {
      localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(defaults));
    } catch (_) {}
    return defaults;
  }

  function saveLocalUsers(users) {
    try {
      localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
    } catch (_) {}
  }

  function getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || "";
    } catch (_) {
      return "";
    }
  }

  function getCurrentUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function setSession(token, user) {
    try {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (_) {}
    syncNavbarAuth();
  }

  function clearSession() {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    } catch (_) {}
    syncNavbarAuth();
  }

  async function login(email, password) {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, message: data.message || "Invalid email or password." };
      }
      setSession(data.token, data.user);
      return { ok: true, user: data.user, mode: "server" };
    } catch (_) {
      // Offline / static fallback
      const users = getLocalUsers();
      const found = users.find(
        (u) => u.email.toLowerCase() === String(email).trim().toLowerCase() && u.password === password
      );
      if (!found) {
        return { ok: false, message: "Invalid email or password (demo: kg414426@gmail.com / Kajal@2026)." };
      }
      const safeUser = {
        id: found.id,
        name: found.name,
        email: found.email,
        role: found.role,
        university: found.university,
        location: found.location,
      };
      setSession(`local-demo-${Date.now()}`, safeUser);
      return { ok: true, user: safeUser, mode: "local" };
    }
  }

  async function signup(payload) {
    try {
      const res = await fetch(`${API_BASE}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, message: data.message || "Could not create account." };
      }
      setSession(data.token, data.user);
      return { ok: true, user: data.user, mode: "server" };
    } catch (_) {
      const users = getLocalUsers();
      const exists = users.some(
        (u) => u.email.toLowerCase() === String(payload.email).trim().toLowerCase()
      );
      if (exists) {
        return { ok: false, message: "An account with this email already exists." };
      }
      const newUser = {
        id: `user-${Date.now()}`,
        name: payload.name.trim(),
        email: payload.email.trim(),
        password: payload.password,
        role: payload.role || "Developer & Student",
        university: payload.university || "JUET, Guna",
        location: "India",
      };
      users.push(newUser);
      saveLocalUsers(users);
      const safeUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        university: newUser.university,
        location: newUser.location,
      };
      setSession(`local-demo-${Date.now()}`, safeUser);
      return { ok: true, user: safeUser, mode: "local" };
    }
  }

  function logout(redirectTo) {
    clearSession();
    if (redirectTo) {
      window.location.href = redirectTo;
    }
  }

  function syncNavbarAuth() {
    const authMount = document.getElementById("navAuthMount");
    if (!authMount) return;

    const user = getCurrentUser();
    if (user) {
      const initials = (user.name || "KG")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join("");

      authMount.innerHTML = `
        <a href="dashboard.html" class="btn btn-outline-primary btn-sm rounded-pill d-inline-flex align-items-center gap-2">
          <span class="badge rounded-pill text-bg-primary">${initials}</span>
          <span>Dashboard</span>
        </a>
        <button type="button" id="navLogoutBtn" class="btn btn-outline-danger btn-sm rounded-pill">
          <i class="bi bi-box-arrow-right"></i> Logout
        </button>
      `;

      const logoutBtn = document.getElementById("navLogoutBtn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", () => logout("index.html"));
      }
    } else {
      authMount.innerHTML = `
        <a href="login.html" class="btn btn-outline-secondary btn-sm rounded-pill px-3">Login</a>
        <a href="signup.html" class="btn btn-pv-gradient btn-sm rounded-pill px-3">Sign Up</a>
      `;
    }
  }

  document.addEventListener("DOMContentLoaded", syncNavbarAuth);

  window.PVAuth = {
    API_BASE,
    getToken,
    getCurrentUser,
    login,
    signup,
    logout,
    syncNavbarAuth,
  };
})();
