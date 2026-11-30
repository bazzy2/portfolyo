import { useCallback, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const EMPTY_FORM = {
  title: '',
  category: 'built',
  excerpt: '',
  content: '',
  cover_url: '',
  published: true,
};

const CATEGORY_OPTIONS = [
  { value: 'built', label: 'Yaptıklarım' },
  { value: 'planning', label: 'Yapmak İstediklerim' },
  { value: 'notes', label: 'Notlar' },
];

/**
 * Converts raster images (PNG/JPG) to WebP in-browser before uploading. Keeps GIFs intact.
 */
async function convertFileToWebpIfNeeded(file) {
  if (!file || file.type === 'image/gif' || file.type === 'image/webp') {
    return { blob: file, ext: file.name.split('.').pop()?.toLowerCase() || 'webp' };
  }

  const bitmap = await createImageBitmap(file);
  const maxDim = 1600;
  const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/webp', 0.84)
  );
  return { blob: blob || file, ext: blob ? 'webp' : 'jpg' };
}

export default function AdminPanel({ theme, onToggleTheme }) {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState('posts');
  const [posts, setPosts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [copiedMsgId, setCopiedMsgId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const fetchPosts = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && Array.isArray(data)) {
      setPosts(data);
    }
  }, []);

  const fetchMessages = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && Array.isArray(data)) {
      setMessages(data);
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session || null);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchPosts();
      fetchMessages();
    }
  }, [session, fetchPosts, fetchMessages]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError('');
    setSigningIn(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSigningIn(false);
    if (error) {
      setAuthError('Giriş başarısız. E-posta veya şifreni kontrol et.');
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setPosts([]);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !supabase) return;
    setUploading(true);
    setStatusMsg('');
    try {
      const { blob, ext } = await convertFileToWebpIfNeeded(file);
      const filePath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error: uploadErr } = await supabase.storage
        .from('blog-images')
        .upload(filePath, blob, {
          contentType: ext === 'webp' ? 'image/webp' : file.type,
          upsert: false,
        });
      if (uploadErr) throw uploadErr;

      const { data: pub } = supabase.storage.from('blog-images').getPublicUrl(filePath);
      setForm((prev) => ({ ...prev, cover_url: pub.publicUrl }));
      setStatusMsg('Görsel WebP olarak yüklendi ✓');
    } catch (err) {
      setStatusMsg(`Görsel yüklenemedi: ${err.message || 'Bilinmeyen hata'}`);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase || !form.title.trim()) return;
    setSaving(true);
    setStatusMsg('');

    const payload = {
      title: form.title.trim(),
      category: form.category,
      excerpt: form.excerpt.trim(),
      content: form.content.trim(),
      cover_url: form.cover_url.trim() || null,
      published: form.published,
    };

    try {
      if (editingId) {
        const { error } = await supabase.from('posts').update(payload).eq('id', editingId);
        if (error) throw error;
        setStatusMsg('Yazı güncellendi ✓');
      } else {
        const { error } = await supabase.from('posts').insert(payload);
        if (error) throw error;
        setStatusMsg('Yeni yazı yayınlandı ✓');
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await fetchPosts();
    } catch (err) {
      setStatusMsg(`Kaydedilemedi: ${err.message || 'Hata'}`);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (post) => {
    setEditingId(post.id);
    setForm({
      title: post.title || '',
      category: post.category || 'built',
      excerpt: post.excerpt || '',
      content: post.content || '',
      cover_url: post.cover_url || '',
      published: Boolean(post.published),
    });
    setStatusMsg('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTogglePublish = async (post) => {
    if (!supabase) return;
    await supabase
      .from('posts')
      .update({ published: !post.published })
      .eq('id', post.id);
    await fetchPosts();
  };

  const handleDelete = async (post) => {
    if (!supabase) return;
    if (!window.confirm(`"${post.title}" yazısını silmek istediğine emin misin?`)) return;
    await supabase.from('posts').delete().eq('id', post.id);
    if (editingId === post.id) {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
    await fetchPosts();
  };

  const handleToggleRead = async (msg) => {
    if (!supabase) return;
    await supabase.from('messages').update({ read: !msg.read }).eq('id', msg.id);
    await fetchMessages();
  };

  const handleDeleteMessage = async (msg) => {
    if (!supabase) return;
    if (!window.confirm(`${msg.name} tarafından gelen mesajı silmek istediğine emin misin?`)) return;
    await supabase.from('messages').delete().eq('id', msg.id);
    await fetchMessages();
  };

  const handleCopySenderEmail = async (msg) => {
    try {
      await navigator.clipboard.writeText(msg.email);
      setCopiedMsgId(msg.id);
      setTimeout(() => setCopiedMsgId((cur) => (cur === msg.id ? null : cur)), 2000);
    } catch {
      window.prompt('E-posta adresi:', msg.email);
    }
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div className="container admin-header-inner">
          <div className="admin-brand">
            <a href="#/" className="editorial-link">
              ← Siteye Dön
            </a>
            <span className="mono-label">ADMIN PANEL</span>
          </div>

          <div className="admin-header-actions">
            <button type="button" className="header-pill" onClick={onToggleTheme}>
              {theme === 'light' ? 'Koyu' : 'Açık'}
            </button>
            {session && (
              <button type="button" className="header-pill" onClick={handleLogout}>
                Çıkış Yap
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="container admin-main">
        {!isSupabaseConfigured ? (
          <div className="admin-card admin-setup-card">
            <h1 className="admin-title">Supabase Bağlantısı Bekleniyor</h1>
            <p className="admin-lead">
              Admin paneli ve blog altyapısı hazır. Canlıya almak için ücretsiz bir Supabase
              projesi oluşturup şu 3 adımı tamamlaman yeterli:
            </p>
            <ol className="admin-setup-steps">
              <li>
                <strong>Tablo &amp; Depolama Kurulumu:</strong> Supabase Dashboard →{' '}
                <code>SQL Editor</code> bölümüne projedeki <code>supabase/schema.sql</code>{' '}
                dosyasını yapıştırıp <strong>Run</strong> butonuna bas.
              </li>
              <li>
                <strong>Admin Kullanıcısı Oluştur:</strong> Supabase Dashboard →{' '}
                <code>Authentication → Users → Add user</code> kısmından kendi e-posta ve
                şifreni ekle.
              </li>
              <li>
                <strong>Anahtarları Tanımla:</strong> <code>Project Settings → API</code>{' '}
                ekranındaki <code>VITE_SUPABASE_URL</code> ve{' '}
                <code>VITE_SUPABASE_ANON_KEY</code> değerlerini yerel <code>.env.local</code>{' '}
                dosyana ve GitHub Repo → <code>Settings → Secrets → Actions</code> kısmına ekle.
              </li>
            </ol>
          </div>
        ) : authLoading ? (
          <p className="mono-label">Yükleniyor...</p>
        ) : !session ? (
          <form className="admin-card admin-login-card" onSubmit={handleLogin}>
            <h1 className="admin-title">Yönetici Girişi</h1>
            <p className="admin-lead">
              Yaptığın ve planladığın işleri paylaşmak için Supabase hesabınla giriş yap.
            </p>

            <label className="admin-label">
              <span>E-posta</span>
              <input
                type="email"
                className="admin-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="info@bariskiymetli.com"
              />
            </label>

            <label className="admin-label">
              <span>Şifre</span>
              <input
                type="password"
                className="admin-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </label>

            {authError && <p className="admin-error">{authError}</p>}

            <button type="submit" className="admin-submit-btn" disabled={signingIn}>
              {signingIn ? 'Giriş yapılıyor...' : 'Giriş Yap'}
            </button>
          </form>
        ) : (
          <>
            <div className="admin-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'posts'}
                className={`blog-filter-btn ${activeTab === 'posts' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('posts')}
              >
                Blog Yazıları ({posts.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'messages'}
                className={`blog-filter-btn ${activeTab === 'messages' ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveTab('messages');
                  fetchMessages();
                }}
              >
                Gelen Mesajlar ({messages.length}
                {unreadCount > 0 ? ` · ${unreadCount} yeni` : ''})
              </button>
            </div>

            {activeTab === 'messages' ? (
              <section className="admin-card">
                <div className="admin-card-head">
                  <h1 className="admin-title">Gelen Mesajlar</h1>
                  <button type="button" className="header-pill" onClick={fetchMessages}>
                    Yenile
                  </button>
                </div>

                {messages.length === 0 ? (
                  <p className="admin-lead">Henüz iletişim formundan gelen bir mesaj yok.</p>
                ) : (
                  <div className="admin-post-list">
                    {messages.map((msg) => (
                      <div key={msg.id} className="admin-post-item">
                        <div className="admin-post-badges">
                          <span className={`admin-badge ${msg.read ? 'is-draft' : 'is-live'}`}>
                            {msg.read ? 'Okundu' : 'Yeni'}
                          </span>
                          <span className="mono-label">
                            {new Intl.DateTimeFormat('tr-TR', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            }).format(new Date(msg.created_at))}
                          </span>
                        </div>
                        <h3 className="admin-post-title">
                          {msg.name}{' '}
                          <a href={`mailto:${msg.email}`} className="direct-link">
                            ({msg.email})
                          </a>
                        </h3>
                        <p className="admin-lead" style={{ whiteSpace: 'pre-wrap' }}>
                          {msg.message}
                        </p>
                        <div className="admin-post-actions">
                          <a
                            href={`https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
                              msg.email
                            )}&subject=${encodeURIComponent(`Re: bariskiymetli.com — ${msg.name}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="header-pill"
                          >
                            Outlook ile Yanıtla ↗
                          </a>
                          <button
                            type="button"
                            className="header-pill"
                            onClick={() => handleCopySenderEmail(msg)}
                          >
                            {copiedMsgId === msg.id ? 'Kopyalandı ✓' : 'E-postayı Kopyala'}
                          </button>
                          <button
                            type="button"
                            className="header-pill"
                            onClick={() => handleToggleRead(msg)}
                          >
                            {msg.read ? 'Okunmadı İşaretle' : 'Okundu İşaretle'}
                          </button>
                          <button
                            type="button"
                            className="header-pill admin-delete-btn"
                            onClick={() => handleDeleteMessage(msg)}
                          >
                            Sil
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ) : (
              <div className="admin-grid">
            <form className="admin-card" onSubmit={handleSubmit}>
              <div className="admin-card-head">
                <h1 className="admin-title">
                  {editingId ? 'Yazıyı Düzenle' : 'Yeni Paylaşım'}
                </h1>
                {editingId && (
                  <button
                    type="button"
                    className="header-pill"
                    onClick={() => {
                      setEditingId(null);
                      setForm(EMPTY_FORM);
                    }}
                  >
                    Vazgeç
                  </button>
                )}
              </div>

              <label className="admin-label">
                <span>Başlık</span>
                <input
                  type="text"
                  className="admin-input"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                  placeholder="Örn: Yeni WebGL Deneyimi"
                />
              </label>

              <div className="admin-row-2">
                <label className="admin-label">
                  <span>Kategori</span>
                  <select
                    className="admin-input"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="admin-label">
                  <span>Kapak Görseli (otomatik WebP)</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="admin-input admin-file-input"
                    onChange={handleCoverUpload}
                    disabled={uploading}
                  />
                </label>
              </div>

              <label className="admin-label">
                <span>Kapak URL (opsiyonel)</span>
                <input
                  type="url"
                  className="admin-input"
                  value={form.cover_url}
                  onChange={(e) => setForm({ ...form, cover_url: e.target.value })}
                  placeholder="https://..."
                />
              </label>

              {form.cover_url && (
                <div className="admin-cover-preview">
                  <img src={form.cover_url} alt="Kapak önizleme" />
                </div>
              )}

              <label className="admin-label">
                <span>Kısa Özet</span>
                <input
                  type="text"
                  className="admin-input"
                  value={form.excerpt}
                  onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                  placeholder="Kart üzerinde görünecek 1-2 cümlelik özet"
                />
              </label>

              <label className="admin-label">
                <span>İçerik</span>
                <textarea
                  className="admin-input admin-textarea"
                  rows={8}
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  placeholder="Detayları, süreci veya fikirlerini buraya yaz..."
                />
              </label>

              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm({ ...form, published: e.target.checked })}
                />
                <span>Hemen yayında göster (işaretli değilse taslak olarak kaydedilir)</span>
              </label>

              {statusMsg && <p className="admin-status">{statusMsg}</p>}

              <button
                type="submit"
                className="admin-submit-btn"
                disabled={saving || uploading}
              >
                {saving
                  ? 'Kaydediliyor...'
                  : editingId
                    ? 'Değişiklikleri Kaydet'
                    : 'Yayınla'}
              </button>
            </form>

            <section className="admin-card">
              <h2 className="admin-subtitle">Tüm Paylaşımlar ({posts.length})</h2>
              {posts.length === 0 ? (
                <p className="admin-lead">Henüz bir paylaşım eklemedin.</p>
              ) : (
                <div className="admin-post-list">
                  {posts.map((post) => (
                    <div key={post.id} className="admin-post-item">
                      <div className="admin-post-info">
                        <div className="admin-post-badges">
                          <span className="blog-card-cat">
                            {CATEGORY_OPTIONS.find((c) => c.value === post.category)?.label ||
                              post.category}
                          </span>
                          <span
                            className={`admin-badge ${
                              post.published ? 'is-live' : 'is-draft'
                            }`}
                          >
                            {post.published ? 'Yayında' : 'Taslak'}
                          </span>
                        </div>
                        <h3 className="admin-post-title">{post.title}</h3>
                      </div>

                      <div className="admin-post-actions">
                        <button
                          type="button"
                          className="header-pill"
                          onClick={() => handleEdit(post)}
                        >
                          Düzenle
                        </button>
                        <button
                          type="button"
                          className="header-pill"
                          onClick={() => handleTogglePublish(post)}
                        >
                          {post.published ? 'Taslağa Çek' : 'Yayınla'}
                        </button>
                        <button
                          type="button"
                          className="header-pill admin-delete-btn"
                          onClick={() => handleDelete(post)}
                        >
                          Sil
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
