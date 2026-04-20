import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { useAuth, j as jsxRuntimeExports } from './__federation_expose_AuthContext-CrX5CtBW.js';

const React = await importShared('react');
const {useState} = React;
const UserForm = () => {
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "user",
    status: "active",
    joinDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
  });
  const [message, setMessage] = useState("");
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Creating user:", formData);
    setMessage("User created successfully!");
    setFormData({
      name: "",
      email: "",
      role: "user",
      status: "active",
      joinDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    });
    setTimeout(() => setMessage(""), 3e3);
  };
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Authentication Required" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Please log in to access user management" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "user-form", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Add New User" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Create a new user account in the system" }),
    message && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "success-message", children: message }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "form-container", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "name", children: "Full Name:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            id: "name",
            name: "name",
            value: formData.name,
            onChange: handleChange,
            placeholder: "Enter full name",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "email", children: "Email Address:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "email",
            id: "email",
            name: "email",
            value: formData.email,
            onChange: handleChange,
            placeholder: "Enter email address",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "role", children: "Role:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            id: "role",
            name: "role",
            value: formData.role,
            onChange: handleChange,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "user", children: "User" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "moderator", children: "Moderator" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "admin", children: "Administrator" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "status", children: "Status:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            id: "status",
            name: "status",
            value: formData.status,
            onChange: handleChange,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "active", children: "Active" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "inactive", children: "Inactive" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "pending", children: "Pending" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "joinDate", children: "Join Date:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "date",
            id: "joinDate",
            name: "joinDate",
            value: formData.joinDate,
            onChange: handleChange,
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => setFormData({
          name: "",
          email: "",
          role: "user",
          status: "active",
          joinDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
        }), children: "Clear" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn btn-primary", children: "Create User" })
      ] })
    ] })
  ] });
};

export { UserForm as default };
