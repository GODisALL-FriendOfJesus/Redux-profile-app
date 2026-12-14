import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login, logout } from "../features/user";

function Login() {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    dispatch(
      login({
        name,
        age: Number(age) || 0,
        email,
      })
    );

    setName("");
    setAge("");
    setEmail("");
  };

  return (
    <div className="Container">
      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="name">Name: </label>
          <input
            id="name"
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="age">Age: </label>
          <input
            id="age"
            type="number"
            placeholder="Enter age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            min="0"
            required
          />
        </div>

        <div>
          <label htmlFor="email">Email: </label>
          <input
            id="email"
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>

      <button type="button" onClick={() => dispatch(logout())}>
        Logout
      </button>
    </div>
  );
}

export default Login;