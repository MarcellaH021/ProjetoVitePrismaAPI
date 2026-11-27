import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from '../Router';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token } = await api<{ token: string }>('/login', {
        method: 'POST', body: JSON.stringify({ email, password }),
      });
      login(token, { id: 0, name: email.split('@')[0], email });
      navigate('/meus-posts');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-layout">
      <div className="auth-intro"><span className="eyebrow">BEM-VINDA(O) DE VOLTA</span><h1>Suas ideias merecem <span>um espaço.</span></h1><p>Entre na sua conta e continue compartilhando o que importa.</p><div className="orb orb-one" /><div className="orb orb-two" /></div>
      <div className="auth-panel"><div className="panel-heading"><span className="panel-icon">✦</span><div><h2>Entrar</h2><p>Acesse sua conta do Mural</p></div></div>
        <form className="form" onSubmit={handleSubmit}>
          <label htmlFor="email">E-mail</label><input id="email" type="email" placeholder="voce@email.com" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
          <label htmlFor="password">Senha</label><input id="password" type="password" placeholder="Digite sua senha" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" />
          {error && <p className="error" role="alert">{error}</p>}
          <button type="submit" disabled={loading}>{loading ? 'Entrando...' : 'Entrar na conta'} <span>→</span></button>
        </form><p className="auth-switch">Ainda não tem uma conta? <Link to="/register">Criar conta</Link></p>
      </div>
    </section>
  );
}
