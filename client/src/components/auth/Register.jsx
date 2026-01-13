import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });

      if (response.ok) {
        alert("Registration successful!");
        navigate("/login");
      } else {
        const data = await response.json();
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Register error:", error);
      alert("Server error");
    }
  };

  return (
    <div className="flex items-center justify-center px-8 py-32">
      <form
        onSubmit={handleRegister}
        className="bg-[#001313] shadow-green-300 p-8 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl text-gray-100 mb-6 text-center">
          Register
        </h2>

        <div className="mb-4">
          <label className="block text-gray-200 mb-2">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full px-3 py-2 text-gray-800 border rounded-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-200 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 text-gray-800 border rounded-lg"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-200 mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-3 py-2 text-gray-800 border rounded-lg"
          />
        </div>

        <button
          type="submit"
          className="w-full border border-green-300 text-green-300 hover:bg-green-300 hover:text-black py-2 rounded-lg"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
