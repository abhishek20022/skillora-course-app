import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

const Login = () => {
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = await loginUser(email, password);
    if (success) {
      navigate("/");
    } else {
      alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#001313]">
      <form
        onSubmit={handleSubmit}
        className="bg-[#001313] border border-green-300 p-8 rounded-xl w-full max-w-md shadow-lg"
      >
        <h2 className="text-3xl text-center text-green-300 mb-6">
          Login
        </h2>

        <input
          type="email"
          value={email}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full mb-4 px-4 py-2 rounded bg-black text-white border border-green-300"
        />

        <input
          type="password"
          value={password}
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full mb-6 px-4 py-2 rounded bg-black text-white border border-green-300"
        />

        <button
          type="submit"
          className="w-full bg-green-300 text-black py-2 rounded font-bold hover:bg-green-400"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
