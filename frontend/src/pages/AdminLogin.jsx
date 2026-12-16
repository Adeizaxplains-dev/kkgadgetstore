import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api.js';
export default function AdminLogin() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState(''); const [busy,setBusy]=useState(false); const navigate=useNavigate();
  async function submit(e){e.preventDefault();setBusy(true);setError('');try{const data=await api('/auth/login',{method:'POST',body:JSON.stringify({email,password})});localStorage.setItem('kk_admin_token',data.token);navigate('/admin/products');}catch(err){setError(err.message);}finally{setBusy(false);}}
  return <main className="admin-wrap"><form className="admin-card" onSubmit={submit}><img src="/public-logo.png" alt="KK logo"/><p className="eyebrow dark">PRIVATE STORE MANAGEMENT</p><h1>Admin sign in</h1><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="username"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></label>{error&&<p className="error">{error}</p>}<button className="btn" disabled={busy}>{busy?'Signing in…':'Sign in'}</button><a href="/">← Back to store</a></form></main>;
}
