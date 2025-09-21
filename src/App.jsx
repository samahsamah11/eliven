import React, { useState } from "react";

function UserCard({ user }) {
  return (
    <div
      style={{
        border: "1px solid #cfcfcf",
        padding: "20px",
        marginBottom: "16px",
        borderRadius: "4px",
        background: "#fafafa",
      }}
    >
      <h3 style={{ margin: 0 }}>{user.name}</h3>
      <p style={{ marginTop: 8 }}>Email: {user.email}</p>
    </div>
  );
}

function UserList({ users }) {
  return (
    <div>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

function LoginButton({ isLoggedIn, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 12px",
        borderRadius: 4,
        border: "1px solid #999",
        background: "#fff",
        cursor: "pointer",
        marginTop: "12px",
      }}
    >
      {isLoggedIn ? "Logout" : "Login"}
    </button>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const users = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
    { id: 3, name: "Charlie", email: "charlie@example.com" },
  ];

  function toggleLogin() {
    setIsLoggedIn((prev) => !prev);
  }

  return (
    <div style={{ padding: 24, maxWidth: 600, margin: "0 auto" }}>
      <h1> User List</h1>
      <UserList users={users} />

      <hr style={{ margin: "40px 0" }} />

      <h1> Conditional Rendering</h1>
      <h2>Welcome to the website</h2>
      <LoginButton isLoggedIn={isLoggedIn} onClick={toggleLogin} />
    </div>
  );
}