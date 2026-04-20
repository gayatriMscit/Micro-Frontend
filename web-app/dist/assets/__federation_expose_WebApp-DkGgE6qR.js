import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CyoIsdjr.js';

const scriptRel = (function detectScriptRel() {
  const relList = typeof document !== "undefined" && document.createElement("link").relList;
  return relList && relList.supports && relList.supports("modulepreload") ? "modulepreload" : "preload";
})();const assetsURL = function(dep) { return "/"+dep };const seen = {};const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (true && deps && deps.length > 0) {
    document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
    promise = Promise.allSettled(
      deps.map((dep) => {
        dep = assetsURL(dep);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e = new Event("vite:preloadError", {
      cancelable: true
    });
    e.payload = err;
    window.dispatchEvent(e);
    if (!e.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};

const React = await importShared('react');
const {useState,Suspense,lazy} = React;
const Dashboard = lazy(() => __vitePreload(() => import('./__federation_expose_Dashboard-DWqE52pg.js'),true?[]:void 0));
const UserList = lazy(() => __vitePreload(() => import('./__federation_expose_UserList-bPR08rhT.js'),true?[]:void 0));
const ProductList = lazy(() => __vitePreload(() => import('./__federation_expose_ProductList-lGtwFrlZ.js'),true?[]:void 0));
const WebApp = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "loading", children: "Loading Dashboard..." }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Dashboard, {}) });
      case "users":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "loading", children: "Loading Users..." }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserList, {}) });
      case "products":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "loading", children: "Loading Products..." }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductList, {}) });
      default:
        return null;
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "web-app", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "web-app-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Web Application" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "User-facing dashboard with data visualization" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tab-navigation", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: `tab-button ${activeTab === "dashboard" ? "active" : ""}`,
          onClick: () => setActiveTab("dashboard"),
          children: "Dashboard"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: `tab-button ${activeTab === "users" ? "active" : ""}`,
          onClick: () => setActiveTab("users"),
          children: "Users"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: `tab-button ${activeTab === "products" ? "active" : ""}`,
          onClick: () => setActiveTab("products"),
          children: "Products"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tab-content", children: renderContent() })
  ] });
};

export { WebApp as default };
