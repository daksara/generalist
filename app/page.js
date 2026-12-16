'use client';
import { useEffect, useState } from 'react';
import { lessons } from '../lib/content';

const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const Pair = ({ t, as: Tag = 'p' }) => Array.isArray(t)
  ? <><Tag className="id">{t[0]}</Tag><Tag className="en">{t[1]}</Tag></>
  : <Tag className="id">{t}</Tag>;

export default function Page() {
  const [view, setView] = useState('home');
  const [done, setDone] = useState([]);
  const [cfg, setCfg] = useState({ provider: 'gemini', key: '', model: '' });
  useEffect(() => { setDone(load('jg-done', [])); setCfg(load('jg-cfg', { provider: 'gemini', key: '', model: '' })); }, []);
  const complete = (i) => { const n = [...new Set([...done, i])]; setDone(n); save('jg-done', n); };
  const go = (v) => { setView(v); window.scrollTo(0, 0); };
  const pct = Math.round((done.length / lessons.length) * 100);

  return (
    <main className="shell">
      <header className="top">
        <button className="brand" onClick={() => go('home')}>Jalur Generalist</button>
        <button className="link" onClick={() => go('settings')}>Kunci API</button>
      </header>

      {view === 'home' && (
        <section className="fade">
          <p className="kicker">Persiapan apply, dari nol</p>
          <h1>Siap apply tanpa kaget.</h1>
          <p className="en">Ready to apply, without the surprise.</p>
          <div className="bar" aria-label={`Progres ${pct}%`}><i style={{ width: pct + '%' }} /></div>
          <p className="meta">{done.length} dari {lessons.length} bab selesai</p>
          <ol className="chapters">
            {lessons.map((l, i) => (
              <li key={i}>
                <button onClick={() => go(i)}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ct"><b>{l.title[0]}</b><small>{l.title[1]}</small></span>
                  <span className="st">{done.includes(i) ? 'Selesai' : ''}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      )}

      {typeof view === 'number' && <Lesson key={view} i={view} cfg={cfg} done={done.includes(view)} onDone={() => complete(view)} go={go} />}
      {view === 'settings' && <Settings cfg={cfg} onSave={(c) => { setCfg(c); save('jg-cfg', c); }} />}

      <nav className="pill" aria-label="Navigasi">
        <button className={view !== 'settings' ? 'on' : ''} onClick={() => go('home')}>Bab</button>
        <button className={view === 'settings' ? 'on' : ''} onClick={() => go('settings')}>Kunci API</button>
      </nav>
    </main>
  );
}

function Lesson({ i, cfg, done, onDone, go }) {
  const l = lessons[i];
  const [pick, setPick] = useState(null);
  const [ans, setAns] = useState('');
  const [fb, setFb] = useState('');
  const [busy, setBusy] = useState(false);
  const ask = async () => {
    setBusy(true); setFb('');
    try {
      const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...cfg, task: l.task, answer: ans }) });
      const d = await r.json();
      setFb(d.text || d.error || 'Tidak ada respons.');
    } catch { setFb('Gagal terhubung. Periksa jaringan dan kunci API.'); }
    setBusy(false);
  };
  return (
    <article className="fade">
      <button className="link" onClick={() => go('home')}>Kembali</button>
      <p className="kicker">Bab {String(i + 1).padStart(2, '0')}</p>
      <h1>{l.title[0]}</h1>
      <p className="en">{l.title[1]}</p>
      <div className="prose">{l.blocks.map((b, k) => <div key={k} className="blk"><Pair t={b} /></div>)}</div>

      <h2>Cek pemahaman <small className="en">Check your understanding</small></h2>
      <p className="id">{l.quiz.q[0]}</p><p className="en">{l.quiz.q[1]}</p>
      <div className="opts">
        {l.quiz.o.map((o, k) => (
          <button key={k} disabled={pick !== null} onClick={() => setPick(k)}
            className={pick === null ? '' : k === l.quiz.a ? 'ok' : k === pick ? 'bad' : ''}>
            {Array.isArray(o) ? <><span>{o[0]}</span><small>{o[1]}</small></> : <span>{o}</span>}
          </button>
        ))}
      </div>
      {pick !== null && <div className="note"><Pair t={l.quiz.why} /></div>}

      {l.task && (
        <>
          <h2>Latihan <small className="en">Practice</small></h2>
          <p className="task">{l.task}</p>
          <textarea value={ans} onChange={(e) => setAns(e.target.value)} placeholder="Write your answer in English..." rows={6} />
          {!cfg.key && <p className="meta">Isi kunci API di menu Kunci API untuk umpan balik AI. Tanpa itu, bandingkan jawaban Anda dengan daftar periksa sendiri.</p>}
          <button className="cta" disabled={busy || !ans.trim() || !cfg.key} onClick={ask}>{busy ? 'Menilai...' : 'Minta umpan balik'}</button>
          {fb && <div className="note fbk">{fb}</div>}
        </>
      )}
      <div className="row">
        <button className="cta" onClick={() => { onDone(); go(i + 1 < lessons.length ? i + 1 : 'home'); }}>{done ? 'Lanjut' : i + 1 < lessons.length ? 'Tandai selesai, lanjut' : 'Tandai selesai'}</button>
      </div>
    </article>
  );
}

function Settings({ cfg, onSave }) {
  const [c, setC] = useState(cfg);
  const [ok, setOk] = useState(false);
  useEffect(() => setC(cfg), [cfg]);
  return (
    <section className="fade">
      <p className="kicker">BYOK</p>
      <h1>Kunci API Anda</h1>
      <p className="en">Bring your own key.</p>
      <p className="id">Kunci disimpan hanya di browser ini dan dikirim ke Groq atau Gemini lewat server aplikasi tanpa disimpan.</p>
      <p className="en">The key stays in this browser and is forwarded to Groq or Gemini without being stored.</p>
      <label>Penyedia<select value={c.provider} onChange={(e) => setC({ ...c, provider: e.target.value })}><option value="gemini">Google Gemini</option><option value="groq">Groq</option></select></label>
      <label>Kunci API<input type="password" autoComplete="off" value={c.key} onChange={(e) => setC({ ...c, key: e.target.value })} /></label>
      <label>Model (opsional)<input value={c.model} placeholder={c.provider === 'groq' ? 'llama-3.3-70b-versatile' : 'gemini-2.5-flash'} onChange={(e) => setC({ ...c, model: e.target.value })} /></label>
      <button className="cta" onClick={() => { onSave(c); setOk(true); setTimeout(() => setOk(false), 1800); }}>{ok ? 'Tersimpan' : 'Simpan'}</button>
    </section>
  );
}
