import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { api } from '../services/api';
import type { Post } from '../types';

export default function MyPosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadPosts = useCallback(async () => {
    try { setPosts(await api<Post[]>('/posts')); setError(''); }
    catch (err) { setError((err as Error).message); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void loadPosts(); }, [loadPosts]);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setSaving(true);
    try { await api('/posts', { method: 'POST', body: JSON.stringify({ title, content }) }); setTitle(''); setContent(''); await loadPosts(); }
    catch (err) { setError((err as Error).message); }
    finally { setSaving(false); }
  }
  function startEdit(post: Post) { setEditingId(post.id); setEditTitle(post.title); setEditContent(post.content ?? ''); }
  async function handleSave(id: number) {
    setSaving(true); setError('');
    try { await api(`/posts/${id}`, { method: 'PATCH', body: JSON.stringify({ title: editTitle, content: editContent }) }); setEditingId(null); await loadPosts(); }
    catch (err) { setError((err as Error).message); }
    finally { setSaving(false); }
  }
  async function togglePublished(post: Post) {
    try { await api(`/posts/${post.id}`, { method: 'PATCH', body: JSON.stringify({ published: !post.published }) }); await loadPosts(); }
    catch (err) { setError((err as Error).message); }
  }
  async function handleDelete(id: number) {
    if (!window.confirm('Deseja realmente excluir esta publicação?')) return;
    try { await api(`/posts/${id}`, { method: 'DELETE' }); await loadPosts(); }
    catch (err) { setError((err as Error).message); }
  }

  return <section className="my-posts-page">
    <div className="page-heading"><div><span className="eyebrow">SEU ESPAÇO CRIATIVO</span><h1>Minhas publicações</h1><p>Organize suas ideias e compartilhe suas melhores palavras.</p></div><span className="heading-decoration">✦</span></div>
    <div className="composer"><div className="composer-heading"><span className="composer-icon">＋</span><div><h2>Nova publicação</h2><p>O que você gostaria de compartilhar?</p></div></div>
      <form className="form" onSubmit={handleCreate}><label htmlFor="post-title">Título</label><input id="post-title" placeholder="Dê um título à sua ideia" value={title} onChange={e => setTitle(e.target.value)} required maxLength={120}/><label htmlFor="post-content">Conteúdo</label><textarea id="post-content" placeholder="Comece a escrever aqui..." rows={4} value={content} onChange={e => setContent(e.target.value)}/><div className="composer-footer"><span>✧ Sua voz merece ser ouvida.</span><button type="submit" disabled={saving}>{saving ? 'Salvando...' : 'Publicar ideia'} <span>→</span></button></div></form>
    </div>
    {error && <p className="error" role="alert">{error}</p>}
    <div className="section-heading"><div><span className="eyebrow">SEU HISTÓRICO</span><h2>Suas ideias</h2></div><span className="post-count">{posts.length} {posts.length === 1 ? 'post' : 'posts'}</span></div>
    {loading && <p className="info">Carregando seus posts...</p>}
    {!loading && posts.length === 0 && !error && <div className="empty-state"><span>✧</span><h3>Sua primeira ideia começa aqui</h3><p>Use o formulário acima para criar sua primeira publicação.</p></div>}
    <div className="post-list">{posts.map(post => <article className="post-card managed-card" key={post.id}>{editingId === post.id ? <><label htmlFor={`edit-title-${post.id}`}>Título</label><input id={`edit-title-${post.id}`} value={editTitle} onChange={e => setEditTitle(e.target.value)}/><label htmlFor={`edit-content-${post.id}`}>Conteúdo</label><textarea id={`edit-content-${post.id}`} rows={4} value={editContent} onChange={e => setEditContent(e.target.value)}/><div className="actions"><button onClick={() => void handleSave(post.id)} disabled={saving}>Salvar alterações</button><button className="button-quiet" onClick={() => setEditingId(null)}>Cancelar</button></div></> : <><div className="post-card-top"><span className="post-symbol">✦</span><span className={post.published ? 'status published' : 'status'}>{post.published ? 'Publicado' : 'Rascunho'}</span></div><h3>{post.title}</h3><p>{post.content || 'Sem conteúdo adicional.'}</p><div className="actions"><button onClick={() => startEdit(post)}>Editar</button><button className="button-quiet" onClick={() => void togglePublished(post)}>{post.published ? 'Despublicar' : 'Publicar'}</button><button className="button-danger" onClick={() => void handleDelete(post.id)}>Excluir</button></div></>}</article>)}</div>
  </section>;
}
