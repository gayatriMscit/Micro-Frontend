import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CyoIsdjr.js';

await importShared('react');
const LoadingSpinner = ({
  size = "medium",
  color = "primary",
  text = "",
  className = "",
  ...props
}) => {
  const baseClass = "shared-loading-spinner";
  const sizeClass = `shared-loading-spinner--${size}`;
  const colorClass = `shared-loading-spinner--${color}`;
  const classes = [
    baseClass,
    sizeClass,
    colorClass,
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: classes, ...props, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shared-loading-spinner__circle" }),
    text && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shared-loading-spinner__text", children: text })
  ] });
};

export { LoadingSpinner as default };
