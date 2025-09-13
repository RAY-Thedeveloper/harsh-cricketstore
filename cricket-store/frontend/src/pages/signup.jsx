import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api.js";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr(""); setMsg("");
    try {
      await api.post("/auth/signup", { name, email, password });
      setMsg("Account created! Please login.");
      setTimeout(() => nav("/login"), 800);
    } catch (e) {
      setErr(e?.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white border rounded p-6">
      <h1 className="text-2xl font-bold mb-4">Sign up</h1>
      {msg && <div className="text-green-600 mb-2">{msg}</div>}
      {err && <div className="text-red-600 mb-2">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full border rounded px-3 py-2" placeholder="Full name" value={name} onChange={(e)=>setName(e.target.value)} />
        <input className="w-full border rounded px-3 py-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="w-full border rounded px-3 py-2" type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="w-full bg-black text-white rounded py-2">Create account</button>
      </form>
      <p className="text-sm mt-3">Already have an account? <Link to="/login" className="underline">Login</Link></p>
    </div>
  );
}
