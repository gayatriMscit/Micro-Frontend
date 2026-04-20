import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { useAuth, j as jsxRuntimeExports } from './__federation_expose_AuthContext-CrX5CtBW.js';

const React = await importShared('react');
const {useState,useEffect} = React;
const AdminDashboard = () => {
  const { isAuthenticated, user, login, logout } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    recentUsers: 0,
    recentProducts: 0
  });
  const [loading, setLoading] = useState(true);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");
  useEffect(() => {
    if (isAuthenticated) {
      fetchAdminStats();
    }
  }, [isAuthenticated]);
  const fetchAdminStats = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1e3));
    setStats({
      totalUsers: 1247,
      totalProducts: 89,
      recentUsers: 23,
      recentProducts: 5
    });
    setLoading(false);
  };
  const handleLogin = (e) => {
    e.preventDefault();
    const result = login(loginForm.username, loginForm.password);
    if (!result.success) {
      setLoginError(result.error);
    } else {
      setLoginError("");
    }
  };
  const handleLogout = () => {
    logout();
    setLoginForm({ username: "", password: "" });
  };
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "login-container", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-status", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Admin Authentication Required" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Please log in to access the admin dashboard" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleLogin, className: "form-container", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Admin Login" }),
        loginError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "error-message", children: loginError }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Username:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: loginForm.username,
              onChange: (e) => setLoginForm({ ...loginForm, username: e.target.value }),
              placeholder: "Enter username",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { children: "Password:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "password",
              value: loginForm.password,
              onChange: (e) => setLoginForm({ ...loginForm, password: e.target.value }),
              placeholder: "Enter password",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "form-actions", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn btn-primary", children: "Login" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: "1rem", fontSize: "0.875rem", color: "#6b7280" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Demo credentials: admin / admin123" }) })
      ] })
    ] });
  }
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "loading", children: "Loading admin dashboard..." });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-dashboard", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-status authenticated", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Logged in as: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: user?.name }),
        " (",
        user?.role,
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleLogout, children: "Logout" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Admin Dashboard" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "System overview and management interface" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-stats", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-stat-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "admin-stat-value", children: stats.totalUsers.toLocaleString() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "admin-stat-label", children: "Total Users" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-stat-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "admin-stat-value", children: stats.totalProducts }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "admin-stat-label", children: "Total Products" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-stat-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "admin-stat-value", children: stats.recentUsers }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "admin-stat-label", children: "New Users (7 days)" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-stat-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "admin-stat-value", children: stats.recentProducts }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "admin-stat-label", children: "New Products (7 days)" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-actions", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { children: "Quick Actions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-stat-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h5", { children: "User Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Add, edit, or remove users" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-stat-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h5", { children: "Product Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Manage product inventory" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-stat-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h5", { children: "System Settings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Configure system options" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-stat-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h5", { children: "Reports" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "View analytics and reports" })
        ] })
      ] })
    ] })
  ] });
};

export { AdminDashboard as default };
