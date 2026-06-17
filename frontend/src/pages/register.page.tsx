import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useRegister } from "../hooks/useRegister";

export default function RegisterPage() {
  const register = useRegister();

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  async function submit() {
    await register.mutateAsync({
      email,
      password,
    });

    navigate("/dashboard");
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <h1>Register</h1>

      <input value={email} onChange={(e) => setEmail(e.target.value)} />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={submit}>Register</button>
    </div>
  );
}
