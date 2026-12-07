import React, { useState } from 'react';
import { LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from './AuthContext';
import './login.css';

export default function LoginPage() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    const { error: authError } = await signIn(email.trim(), password);
    if (authError) setError(authError.message || 'Sign in failed. Please check your details.');
    setBusy(false);
  }
  return <main className="login-screen"><section className="login-card">
    <div className="login-brand"><div className="login-mark">G</div><div><b>GIRDHAR</b><span>RECRUITMENT PORTAL</span></div></div>
    <div className="login-shield"><ShieldCheck size={23}/></div>
    <h1>Welcome back</h1><p className="login-sub">Sign in to your recruitment workspace.</p>
    <form onSubmit={submit}>
      <label>Email address<div className="login-input"><Mail size={16}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@company.com" required autoComplete="username"/></div></label>
      <label>Password<div className="login-input"><LockKeyhole size={16}/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" required autoComplete="current-password"/></div></label>
      {error&&<div className="login-error" role="alert">{error}</div>}
      <button className="login-submit" disabled={busy}>{busy?'Signing in…':'Sign in securely'}</button>
    </form>
    <div className="login-secure"><LockKeyhole size={13}/> Protected with Supabase Authentication</div>
  </section><p className="login-footer">© 2026 Girdhar Insurance Solutions · Authorized access only</p></main>;
}
