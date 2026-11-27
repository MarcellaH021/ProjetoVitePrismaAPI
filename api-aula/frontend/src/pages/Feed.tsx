import { useEffect, useState } from 'react';
import { Link } from '../Router';
import { api } from '../services/api';
import type { Post } from '../types';

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api<Post[]>('/posts/all').then(setPosts).catch(err => setError((err as Error).message)).finally(() => setLoading(false));
  }, []);

  return <section className="feed-page">
    <div className="feed-hero"><div><span className="eyebrow">IDEIAS EM MOVIMENTO</span><h1>Um mural para <span>boas ideias.</span></h1><p>Leia, descubra e compartilhe pensamentos com a comunidade.</p><Link className="hero-link" to="/register">Faça parte do Mural <span>→</span></Link></div><div className="hero-art" aria-hidden="true"><div className="art-card art-card-back">✧</div><div className="art-card art-card-front"><span>✦</span><strong>Ideias<br/>conectam.</strong><small>publique algo hoje</small></div><div className="art-spark">✳</div></div></div>
    <div className="section-heading"><div><span className="eyebrow">COMUNIDADE</span><h2>Publicações recentes</h2></div><span className="post-count">{posts.length} {posts.length === 1 ? 'publicação' : 'publicações'}</span></div>
    {loading && <p className="info">Carregando publicações...</p>}
    {error && <p className="error" role="alert">{error}</p>}
    {!loading && !error && posts.length === 0 && <div className="empty-state"><span>✧</span><h3>O mural está esperando por você</h3><p>Ainda não há publicações. Que tal ser a primeira pessoa a compartilhar uma ideia?</p><Link to="/register">Criar minha conta</Link></div>}
    <div className="post-list">{posts.map((post, index) => <article key={post.id} className="post-card"><div className="post-card-top"><span className={`post-symbol symbol-${index % 4}`}>{['✦','✧','✳','◇'][index % 4]}</span><span className="post-tag">PUBLICAÇÃO</span></div><h3>{post.title}</h3><p>{post.content || 'Esta publicação não possui conteúdo adicional.'}</p><div className="post-meta"><span className="avatar">{(post.author?.name || 'A').charAt(0).toUpperCase()}</span><span>por <strong>{post.author?.name || 'Anônimo'}</strong></span></div></article>)}</div>
  </section>;
}
