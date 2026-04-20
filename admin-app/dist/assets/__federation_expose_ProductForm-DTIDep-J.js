import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { useAuth, j as jsxRuntimeExports } from './__federation_expose_AuthContext-CrX5CtBW.js';

const React = await importShared('react');
const {useState} = React;
const ProductForm = () => {
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    category: "Electronics",
    price: "",
    stock: "",
    description: "",
    status: "active"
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
    console.log("Creating product:", formData);
    setMessage("Product created successfully!");
    setFormData({
      name: "",
      category: "Electronics",
      price: "",
      stock: "",
      description: "",
      status: "active"
    });
    setTimeout(() => setMessage(""), 3e3);
  };
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Authentication Required" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Please log in to access product management" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "product-form", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Add New Product" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Add a new product to the inventory system" }),
    message && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "success-message", children: message }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "form-container", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "name", children: "Product Name:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            id: "name",
            name: "name",
            value: formData.name,
            onChange: handleChange,
            placeholder: "Enter product name",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "category", children: "Category:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            id: "category",
            name: "category",
            value: formData.category,
            onChange: handleChange,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Electronics", children: "Electronics" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Furniture", children: "Furniture" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Clothing", children: "Clothing" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Books", children: "Books" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Sports", children: "Sports" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Other", children: "Other" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "price", children: "Price ($):" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            id: "price",
            name: "price",
            value: formData.price,
            onChange: handleChange,
            placeholder: "Enter price",
            step: "0.01",
            min: "0",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "stock", children: "Stock Quantity:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            id: "stock",
            name: "stock",
            value: formData.stock,
            onChange: handleChange,
            placeholder: "Enter stock quantity",
            min: "0",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "description", children: "Description:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            id: "description",
            name: "description",
            value: formData.description,
            onChange: handleChange,
            placeholder: "Enter product description"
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
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => setFormData({
          name: "",
          category: "Electronics",
          price: "",
          stock: "",
          description: "",
          status: "active"
        }), children: "Clear" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "btn btn-primary", children: "Create Product" })
      ] })
    ] })
  ] });
};

export { ProductForm as default };
