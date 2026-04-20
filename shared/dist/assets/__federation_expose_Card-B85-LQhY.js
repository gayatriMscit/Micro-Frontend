import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CyoIsdjr.js';

await importShared('react');
const Card = ({
  children,
  title,
  subtitle,
  footer,
  variant = "default",
  hover = false,
  className = "",
  ...props
}) => {
  const baseClass = "shared-card";
  const variantClass = `shared-card--${variant}`;
  const hoverClass = hover ? "shared-card--hover" : "";
  const classes = [
    baseClass,
    variantClass,
    hoverClass,
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: classes, ...props, children: [
    (title || subtitle) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shared-card__header", children: [
      title && /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "shared-card__title", children: title }),
      subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "shared-card__subtitle", children: subtitle })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shared-card__content", children }),
    footer && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shared-card__footer", children: footer })
  ] });
};

export { Card as default };
