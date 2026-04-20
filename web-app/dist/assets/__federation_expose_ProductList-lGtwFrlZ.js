import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CyoIsdjr.js';

const React = await importShared('react');
const {useState,useEffect} = React;

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 900));
      const mockProducts = [
        { id: 1, name: "Laptop Pro", category: "Electronics", price: 1299.99, stock: 45, status: "active" },
        { id: 2, name: "Wireless Mouse", category: "Electronics", price: 29.99, stock: 120, status: "active" },
        { id: 3, name: "Office Chair", category: "Furniture", price: 249.99, stock: 15, status: "active" },
        { id: 4, name: "Standing Desk", category: "Furniture", price: 599.99, stock: 8, status: "pending" },
        { id: 5, name: "USB-C Hub", category: "Electronics", price: 49.99, stock: 0, status: "inactive" },
        { id: 6, name: 'Monitor 27"', category: "Electronics", price: 399.99, stock: 32, status: "active" },
        { id: 7, name: "Keyboard Mechanical", category: "Electronics", price: 89.99, stock: 67, status: "active" },
        { id: 8, name: "Desk Lamp", category: "Furniture", price: 34.99, stock: 25, status: "active" },
        { id: 9, name: "Webcam HD", category: "Electronics", price: 79.99, stock: 18, status: "pending" },
        { id: 10, name: "Headphones", category: "Electronics", price: 149.99, stock: 41, status: "active" }
      ];
      setProducts(mockProducts);
      setLoading(false);
    };
    fetchProducts();
  }, []);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "loading", children: "Loading products..." });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "product-list", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Products" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "View and manage product inventory" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "data-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Price" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Stock" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Status" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: products.map((product) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: product.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: product.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: product.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { children: [
          "$",
          product.price.toFixed(2)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: product.stock === 0 ? "#dc2626" : product.stock < 20 ? "#f59e0b" : "#059669" }, children: product.stock }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `status-badge ${product.status}`, children: product.status }) })
      ] }, product.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: "2rem", textAlign: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Total Products:" }),
      " ",
      products.length,
      " |",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: " Low Stock:" }),
      " ",
      products.filter((p) => p.stock > 0 && p.stock < 20).length,
      " |",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: " Out of Stock:" }),
      " ",
      products.filter((p) => p.stock === 0).length
    ] }) })
  ] });
};

export { ProductList as default };
