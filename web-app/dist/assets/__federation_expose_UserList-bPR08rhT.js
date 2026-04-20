import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CyoIsdjr.js';

const React = await importShared('react');
const {useState,useEffect} = React;

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));
      const mockUsers = [
        { id: 1, name: "John Doe", email: "john@example.com", status: "active", joinDate: "2024-01-15" },
        { id: 2, name: "Jane Smith", email: "jane@example.com", status: "active", joinDate: "2024-01-20" },
        { id: 3, name: "Bob Johnson", email: "bob@example.com", status: "inactive", joinDate: "2024-02-01" },
        { id: 4, name: "Alice Brown", email: "alice@example.com", status: "active", joinDate: "2024-02-10" },
        { id: 5, name: "Charlie Wilson", email: "charlie@example.com", status: "pending", joinDate: "2024-02-15" },
        { id: 6, name: "Diana Prince", email: "diana@example.com", status: "active", joinDate: "2024-02-20" },
        { id: 7, name: "Edward Norton", email: "edward@example.com", status: "inactive", joinDate: "2024-03-01" },
        { id: 8, name: "Fiona Green", email: "fiona@example.com", status: "active", joinDate: "2024-03-05" }
      ];
      setUsers(mockUsers);
      setLoading(false);
    };
    fetchUsers();
  }, []);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "loading", children: "Loading users..." });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "user-list", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Users" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Manage and view all registered users" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "data-table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Email" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Join Date" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: users.map((user) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: user.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: user.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: user.email }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `status-badge ${user.status}`, children: user.status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: user.joinDate })
      ] }, user.id)) })
    ] })
  ] });
};

export { UserList as default };
