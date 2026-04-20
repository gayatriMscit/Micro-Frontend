import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CyoIsdjr.js';

const React = await importShared('react');
const {useEffect} = React;
const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = "medium",
  closeOnOverlayClick = true,
  showCloseButton = true,
  className = "",
  ...props
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);
  if (!isOpen) return null;
  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };
  const baseClass = "shared-modal";
  const sizeClass = `shared-modal--${size}`;
  const classes = [
    baseClass,
    sizeClass,
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shared-modal-overlay", onClick: handleOverlayClick, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: classes, ...props, children: [
    (title || showCloseButton) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shared-modal__header", children: [
      title && /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "shared-modal__title", children: title }),
      showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "shared-modal__close",
          onClick: onClose,
          "aria-label": "Close modal",
          children: "×"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shared-modal__content", children })
  ] }) });
};

export { Modal as default };
