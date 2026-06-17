import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useLogin } from "../hooks/useLogin";

export default function LoginPage() {
  const navigate = useNavigate();

  const login = useLogin();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  async function submit() {
    await login.mutateAsync({
      email,
      password,
    });

    navigate("/dashboard");
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <h1>Login</h1>

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />

      <button onClick={submit}>Login</button>
    </div>
  );
}
