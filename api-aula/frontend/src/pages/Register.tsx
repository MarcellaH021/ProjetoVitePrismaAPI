import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from '../Router';
import { api } from '../services/api';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setLoading(true);
    try {
      await api('/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
      navigate('/login', { state: { registered: true } });
    } catch (err) { setError((err as Error).message); }
    finally { setLoading(false); }
  }

  return (
    <section className="auth-layout">
      <div className="auth-intro register-intro"><span className="eyebrow">FAÇA PARTE</span><h1>Uma boa ideia fica melhor <span>quando é compartilhada.</span></h1><p>Crie sua conta e comece a publicar seus pensamentos.</p><div className="orb orb-one" /><div className="orb orb-two" /></div>
      <div className="auth-panel"><div className="panel-heading"><span className="panel-icon">✧</span><div><h2>Criar conta</h2><p>É rápido e gratuito</p></div></div>
        <form className="form" onSubmit={handleSubmit}>
          <label htmlFor="name">Nome</label><input id="name" placeholder="Como podemos te chamar?" value={name} onChange={e => setName(e.target.value)} required autoComplete="name" />
          <label htmlFor="email">E-mail</label><input id="email" type="email" placeholder="voce@email.com" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
          <label htmlFor="password">Senha</label><input id="password" type="password" placeholder="Crie uma senha" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" />
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" disabled={loading}>{loading ? 'Criando conta...' : 'Criar minha conta'} <span>→</span></button>
        </form><p className="auth-switch">Já tem uma conta? <Link to="/login">Entrar</Link></p>
      </div>
    </section>
  );
}
