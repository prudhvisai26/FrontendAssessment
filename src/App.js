import React, { useEffect, useMemo, useState } from "react";
import UserList from "./components/UserList";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControl";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [openUserId, setOpenUserId] = useState(null);

  const fetchUsers = async () => {
    const API="https://jsonplaceholder.typicode.com/users";
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      console.log(data)
      setUsers(data);
    } catch (err) {
      setError("Unable to load users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    const filtered = users.filter((user) => {
      const name = String(user.name ?? "").toLowerCase();
      const email = String(user.email ?? "").toLowerCase();

      return name.includes(searchValue) || email.includes(searchValue);
    });

    return [...filtered].sort((a, b) => {
      const first = String(a[sortField] ?? "").toLowerCase();
      const second = String(b[sortField] ?? "").toLowerCase();

      if (first < second) return sortOrder === "asc" ? -1 : 1;
      if (first > second) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [users, search, sortField, sortOrder]);

  const handleToggleUser = (id) => {
    setOpenUserId((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>User Directory</h1>
          <p>Search, sort, and view user details.</p>
        </header>

        <div className="toolbar">
          <SearchBar search={search} setSearch={setSearch} />
          <SortControls
            sortField={sortField}
            setSortField={setSortField}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
          />
        </div>

        {loading && <p className="status-message">Loading users...</p>}

        {!loading && error && <p className="error-message">{error}</p>}

        {!loading && !error && (
          <UserList
            users={filteredUsers}
            openUserId={openUserId}
            onToggleUser={handleToggleUser}
          />
        )}
      </div>
    </div>
  );
}

export default App;