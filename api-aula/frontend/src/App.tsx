import { Link, useLocation, useNavigate } from './Router';
import { useAuth } from './context/AuthContext';
import Feed from './pages/Feed';
import Login from './pages/Login';
import Register from './pages/Register';
import MyPosts from './pages/MyPosts';

export default function App() {
  const { token, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  return <div className="app-shell">
    <header className="site-header"><Link to="/" className="brand"><span className="brand-mark">m</span><span>mural<span className="brand-dot">.</span></span></Link>
      <nav className="main-nav"><Link className={location.pathname === '/' ? 'nav-link active' : 'nav-link'} to="/">Explorar</Link>{token ? <><Link className={location.pathname === '/meus-posts' ? 'nav-link active' : 'nav-link'} to="/meus-posts">Minhas publicações</Link><div className="user-chip"><span className="user-avatar">{(user?.name || user?.email || 'U').charAt(0).toUpperCase()}</span><span>{user?.name || user?.email}</span></div><button className="logout-button" onClick={() => { logout(); navigate('/'); }}>Sair</button></> : <><Link className="nav-link" to="/login">Entrar</Link><Link className="nav-cta" to="/register">Criar conta <span>↗</span></Link></>}</nav>
    </header>
    <main className={location.pathname === '/login' || location.pathname === '/register' ? 'main-content auth-main' : 'main-content'}>{location.pathname === '/' ? <Feed/> : location.pathname === '/login' ? (token ? <MyPosts/> : <Login/>) : location.pathname === '/register' ? (token ? <MyPosts/> : <Register/>) : location.pathname === '/meus-posts' ? (token ? <MyPosts/> : <Login/>) : <Feed/>}</main>
    <footer className="site-footer"><Link to="/" className="footer-brand">mural<span>.</span></Link><span>Um espaço para ideias que merecem circular.</span><span>Feito para compartilhar <b>✦</b></span></footer>
  </div>;
}
