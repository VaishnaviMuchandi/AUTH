import React, { useState } from "react";
import axios from "axios";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");

  const signup = async () => {
    await axios.post("http://localhost:5000/signup", { username, password });
    alert("Signup successful! Now login.");
  };

  const login = async () => {
    const res = await axios.post("http://localhost:5000/login", {
      username,
      password,
    });
    setToken(res.data.token);
    alert("Login successful!");
  };

  const getSecret = async () => {
    const res = await axios.get("http://localhost:5000/secret", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setMessage(res.data.msg);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Simple Auth App</h2>
      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />{" "}
      <br />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />{" "}
      <br />
      <button onClick={signup}>Signup</button>
      <button onClick={login}>Login</button>
      <button onClick={getSecret} disabled={!token}>
        Get Secret Data
      </button>
      <p>{message}</p>
    </div>
  );
}

export default App;
