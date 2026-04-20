import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CyoIsdjr.js';

const React = await importShared('react');
const {useState,useEffect} = React;

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    activeUsers: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1e3));
      setStats({
        totalUsers: 1247,
        totalProducts: 89,
        activeUsers: 324,
        revenue: 45678
      });
      setLoading(false);
    };
    fetchStats();
  }, []);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "loading", children: "Loading dashboard stats..." });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dashboard", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Dashboard Overview" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stats-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stat-value", children: stats.totalUsers.toLocaleString() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stat-label", children: "Total Users" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stat-value", children: stats.totalProducts }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stat-label", children: "Products" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stat-value", children: stats.activeUsers.toLocaleString() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stat-label", children: "Active Users" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat-value", children: [
          "$",
          stats.revenue.toLocaleString()
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stat-label", children: "Revenue" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "chart-container", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { children: "Recent Activity" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "activity-chart", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "chart-bar", style: { height: "60%" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "chart-bar", style: { height: "80%" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "chart-bar", style: { height: "45%" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "chart-bar", style: { height: "90%" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "chart-bar", style: { height: "70%" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "chart-bar", style: { height: "85%" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "chart-bar", style: { height: "65%" } })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "chart-labels", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mon" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Wed" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Thu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Fri" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sat" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sun" })
      ] })
    ] })
  ] });
};

export { Dashboard as default };
