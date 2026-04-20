import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CyoIsdjr.js';

await importShared('react');
const Button = ({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  onClick,
  type = "button",
  className = "",
  ...props
}) => {
  const baseClass = "shared-button";
  const variantClass = `shared-button--${variant}`;
  const sizeClass = `shared-button--${size}`;
  const disabledClass = disabled ? "shared-button--disabled" : "";
  const loadingClass = loading ? "shared-button--loading" : "";
  const classes = [
    baseClass,
    variantClass,
    sizeClass,
    disabledClass,
    loadingClass,
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type,
      className: classes,
      onClick,
      disabled: disabled || loading,
      ...props,
      children: [
        loading && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shared-button__spinner" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shared-button__content", children })
      ]
    }
  );
};

export { Button as default };
