import { useState, useEffect, useRef } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');`;

const styles = `
  * { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  
  :root {
    --black: #080808;
    --surface: #111111;
    --surface2: #1a1a1a;
    --border: #2a2a2a;
    --accent: #E8FF47;
    --accent2: #FF4747;
    --text: #F0F0F0;
    --muted: #666;
    --radius: 16px;
  }

  body { background: var(--black); color: var(--text); font-family: 'DM Sans', sans-serif; }

  .app {
    max-width: 430px;
    margin: 0 auto;
    min-height: 100vh;
    background: var(--black);
    position: relative;
    overflow: hidden;
  }

  /* NAV */
  .nav {
    display: flex;
    justify-content: space-around;
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 430px;
    background: rgba(17,17,17,0.95);
    backdrop-filter: blur(20px);
    border-top: 1px solid var(--border);
    padding: 12px 0 20px;
    z-index: 100;
  }

  .nav-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    background: none;
    border: none;
    color: var(--muted);
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.05em;
    cursor: pointer;
    transition: color 0.2s;
    padding: 4px 16px;
  }

  .nav-btn.active { color: var(--accent); }
  .nav-btn svg { width: 22px; height: 22px; }

  /* SCREENS */
  .screen { padding: 60px 20px 100px; animation: fadeIn 0.3s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

  /* HEADER */
  .header { margin-bottom: 28px; }
  .header-tag {
    font-size: 10px;
    letter-spacing: 0.2em;
    color: var(--accent);
    text-transform: uppercase;
    margin-bottom: 6px;
    font-weight: 600;
  }
  .header h1 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 42px;
    line-height: 0.95;
    letter-spacing: 0.02em;
  }
  .header h1 span { color: var(--accent); }

  /* CARDS */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px;
    margin-bottom: 14px;
  }

  .card-label {
    font-size: 10px;
    letter-spacing: 0.15em;
    color: var(--muted);
    text-transform: uppercase;
    margin-bottom: 8px;
    font-weight: 600;
  }

  /* BMI SCREEN */
  .bmi-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }

  .input-field {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 14px 16px;
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    width: 100%;
    outline: none;
    transition: border-color 0.2s;
  }
  .input-field:focus { border-color: var(--accent); }
  .input-label { font-size: 11px; color: var(--muted); margin-bottom: 6px; font-weight: 500; }

  .select-row { display: flex; gap: 8px; margin-bottom: 14px; }
  .select-pill {
    flex: 1;
    padding: 12px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 12px;
    color: var(--muted);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    text-align: center;
  }
  .select-pill.active { background: var(--accent); color: var(--black); border-color: var(--accent); }

  .btn-primary {
    width: 100%;
    padding: 18px;
    background: var(--accent);
    color: var(--black);
    border: none;
    border-radius: var(--radius);
    font-family: 'Bebas Neue', sans-serif;
    font-size: 20px;
    letter-spacing: 0.1em;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.1s;
    margin-top: 8px;
  }
  .btn-primary:active { transform: scale(0.98); opacity: 0.9; }
  .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }

  /* BMI Result */
  .bmi-result {
    background: linear-gradient(135deg, #1a1a1a, #111);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 24px;
    margin-bottom: 14px;
    position: relative;
    overflow: hidden;
  }
  .bmi-result::before {
    content: '';
    position: absolute;
    top: -30px; right: -30px;
    width: 120px; height: 120px;
    background: var(--accent);
    border-radius: 50%;
    opacity: 0.06;
  }
  .bmi-number {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 72px;
    color: var(--accent);
    line-height: 1;
  }
  .bmi-cat { font-size: 13px; color: var(--muted); margin-top: 4px; font-weight: 500; }

  .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
  .stat-box {
    background: var(--surface2);
    border-radius: 12px;
    padding: 16px;
    border: 1px solid var(--border);
  }
  .stat-val {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    color: var(--text);
  }
  .stat-val span { font-size: 14px; color: var(--muted); font-family: 'DM Sans', sans-serif; }
  .stat-lbl { font-size: 11px; color: var(--muted); margin-top: 2px; }

  /* PROGRAM SCREEN */
  .goal-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
  .goal-chip {
    padding: 10px 16px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 100px;
    color: var(--muted);
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }
  .goal-chip.active { background: var(--accent); color: var(--black); border-color: var(--accent); font-weight: 600; }

  .loading-bar {
    height: 3px;
    background: var(--border);
    border-radius: 2px;
    overflow: hidden;
    margin: 20px 0;
  }
  .loading-fill {
    height: 100%;
    background: var(--accent);
    border-radius: 2px;
    animation: loading 2s ease infinite;
  }
  @keyframes loading { 0% { width: 0%; } 100% { width: 100%; } }

  .program-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    margin-bottom: 14px;
  }
  .program-header {
    background: var(--accent);
    padding: 16px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .program-header h3 { font-family: 'Bebas Neue', sans-serif; font-size: 20px; color: var(--black); }
  .program-header span { font-size: 12px; color: var(--black); opacity: 0.7; font-weight: 600; }
  .program-body { padding: 20px; }
  .program-body pre {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    line-height: 1.7;
    color: var(--text);
    white-space: pre-wrap;
    word-break: break-word;
  }

  /* PROGRESS SCREEN */
  .progress-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
  .streak-badge {
    background: var(--accent);
    color: var(--black);
    font-family: 'Bebas Neue', sans-serif;
    font-size: 18px;
    padding: 8px 16px;
    border-radius: 100px;
    letter-spacing: 0.05em;
  }

  .workout-log {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 20px;
  }
  .log-item {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .log-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
  }
  .log-dot.rest { background: var(--border); }
  .log-name { font-weight: 500; font-size: 14px; }
  .log-date { font-size: 11px; color: var(--muted); margin-top: 2px; }
  .log-badge {
    margin-left: auto;
    font-size: 11px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 100px;
    background: rgba(232,255,71,0.1);
    color: var(--accent);
  }

  .add-workout {
    background: var(--surface2);
    border: 1px dashed var(--border);
    border-radius: var(--radius);
    padding: 18px;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    transition: border-color 0.2s;
  }
  .add-workout:hover { border-color: var(--accent); }
  .add-workout span { color: var(--muted); font-size: 14px; }

  .week-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin-bottom: 20px; }
  .day-dot {
    aspect-ratio: 1;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    font-size: 9px;
    font-weight: 600;
    color: var(--muted);
    background: var(--surface);
    border: 1px solid var(--border);
  }
  .day-dot.done { background: rgba(232,255,71,0.15); border-color: var(--accent); color: var(--accent); }
  .day-dot.today { border-color: var(--accent); color: var(--accent); }
  .day-circle {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--border);
  }
  .day-dot.done .day-circle { background: var(--accent); }

  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.85);
    z-index: 200;
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }
  .modal {
    background: var(--surface);
    border-radius: 24px 24px 0 0;
    padding: 28px 20px 40px;
    width: 100%;
    max-width: 430px;
    animation: slideUp 0.3s ease;
  }
  @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
  .modal h3 { font-family: 'Bebas Neue', sans-serif; font-size: 26px; margin-bottom: 20px; }

  .workout-types { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; }
  .workout-type {
    padding: 16px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s;
    text-align: center;
  }
  .workout-type.selected { border-color: var(--accent); background: rgba(232,255,71,0.08); }
  .workout-type .icon { font-size: 24px; margin-bottom: 6px; }
  .workout-type .name { font-size: 13px; font-weight: 500; }

  .error-msg {
    background: rgba(255,71,71,0.1);
    border: 1px solid rgba(255,71,71,0.3);
    border-radius: 12px;
    padding: 14px 16px;
    font-size: 13px;
    color: #FF8080;
    margin-bottom: 14px;
  }
`;

const DAYS = ["L", "M", "M", "J", "V", "S", "D"];
const WORKOUT_TYPES = [
  { icon: "🏋️", name: "Musculation" },
  { icon: "🏃", name: "Cardio" },
  { icon: "🧘", name: "Yoga" },
  { icon: "🚴", name: "Vélo" },
  { icon: "🏊", name: "Natation" },
  { icon: "🥊", name: "Combat" },
];

function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: "Insuffisance pondérale", color: "#60a5fa" };
  if (bmi < 25) return { label: "Poids normal ✓", color: "#E8FF47" };
  if (bmi < 30) return { label: "Surpoids", color: "#fb923c" };
  return { label: "Obésité", color: "#ef4444" };
}

// ——— BMI SCREEN ———
function BMIScreen() {
  const [form, setForm] = useState({ weight: "", height: "", age: "", gender: "homme", goal: "Prise de masse" });
  const [result, setResult] = useState(null);

  const goals = ["Perte de poids", "Prise de masse", "Endurance", "Forme générale"];

  const calc = () => {
    const w = parseFloat(form.weight);
    const h = parseFloat(form.height) / 100;
    if (!w || !h) return;
    const bmi = (w / (h * h)).toFixed(1);
    const bmr = form.gender === "homme"
      ? 88.36 + 13.4 * w + 4.8 * parseFloat(form.height) - 5.7 * parseFloat(form.age || 25)
      : 447.6 + 9.2 * w + 3.1 * parseFloat(form.height) - 4.3 * parseFloat(form.age || 25);
    setResult({ bmi, bmr: Math.round(bmr), tdee: Math.round(bmr * 1.55), cat: getBMICategory(parseFloat(bmi)) });
  };

  return (
    <div className="screen">
      <div className="header">
        <div className="header-tag">Étape 1</div>
        <h1>CALCUL<br /><span>IMC</span></h1>
      </div>

      <div className="card">
        <div className="card-label">Genre</div>
        <div className="select-row">
          {["homme", "femme"].map(g => (
            <button key={g} className={`select-pill ${form.gender === g ? "active" : ""}`}
              onClick={() => setForm({ ...form, gender: g })}>
              {g === "homme" ? "👨 Homme" : "👩 Femme"}
            </button>
          ))}
        </div>
      </div>

      <div className="bmi-grid">
        {[
          { key: "weight", label: "Poids (kg)", placeholder: "75" },
          { key: "height", label: "Taille (cm)", placeholder: "178" },
          { key: "age", label: "Âge", placeholder: "28" },
        ].map(f => (
          <div key={f.key} style={f.key === "age" ? { gridColumn: "1 / -1" } : {}}>
            <div className="input-label">{f.label}</div>
            <input className="input-field" type="number" placeholder={f.placeholder}
              value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-label">Objectif</div>
        <div className="goal-row">
          {goals.map(g => (
            <button key={g} className={`goal-chip ${form.goal === g ? "active" : ""}`}
              onClick={() => setForm({ ...form, goal: g })}>{g}</button>
          ))}
        </div>
      </div>

      <button className="btn-primary" onClick={calc}
        disabled={!form.weight || !form.height}>CALCULER MON IMC</button>

      {result && (
        <>
          <div style={{ height: 14 }} />
          <div className="bmi-result">
            <div className="card-label">Votre IMC</div>
            <div className="bmi-number">{result.bmi}</div>
            <div className="bmi-cat" style={{ color: result.cat.color }}>{result.cat.label}</div>
          </div>
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-val">{result.bmr}<span> kcal</span></div>
              <div className="stat-lbl">Métabolisme de base</div>
            </div>
            <div className="stat-box">
              <div className="stat-val">{result.tdee}<span> kcal</span></div>
              <div className="stat-lbl">Besoin journalier</div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ——— PROGRAM SCREEN ———
function ProgramScreen() {
  const [form, setForm] = useState({
    level: "Débutant",
    goal: "Prise de masse",
    days: "3",
    equipment: "Salle de sport",
  });
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const levels = ["Débutant", "Intermédiaire", "Avancé"];
  const goals = ["Perte de poids", "Prise de masse", "Endurance", "Force"];
  const daysOpts = ["2", "3", "4", "5"];
  const equips = ["Maison", "Salle de sport", "Plein air"];

  const generate = async () => {
    setLoading(true);
    setProgram(null);
    setError(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `Tu es un coach sportif expert. Génère un programme d'entraînement hebdomadaire pour :
- Niveau : ${form.level}
- Objectif : ${form.goal}
- Jours par semaine : ${form.days}
- Équipement : ${form.equipment}

Format de réponse (uniquement le programme, pas de texte introductif) :

JOUR 1 — [NOM]
• Exercice 1 : X séries × X reps
• Exercice 2 : X séries × X reps
• Exercice 3 : X séries × X reps
[Repos : Xmin entre les séries]

JOUR 2 — REPOS ACTIF
• Marche 30 min ou étirements

(Continue pour ${form.days} jours d'entraînement + repos)

CONSEILS NUTRITIONNELS
• [2-3 conseils adaptés à l'objectif]`
          }]
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      setProgram(data.content[0].text);
    } catch (e) {
      setError("Erreur de connexion à l'IA. Vérifie ta connexion.");
    }
    setLoading(false);
  };

  return (
    <div className="screen">
      <div className="header">
        <div className="header-tag">Coach IA</div>
        <h1>TON<br /><span>PROGRAMME</span></h1>
      </div>

      <div className="card">
        <div className="card-label">Niveau</div>
        <div className="select-row">
          {levels.map(l => (
            <button key={l} className={`select-pill ${form.level === l ? "active" : ""}`}
              onClick={() => setForm({ ...form, level: l })}>{l}</button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-label">Objectif</div>
        <div className="goal-row">
          {goals.map(g => (
            <button key={g} className={`goal-chip ${form.goal === g ? "active" : ""}`}
              onClick={() => setForm({ ...form, goal: g })}>{g}</button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-label">Jours / semaine</div>
        <div className="select-row">
          {daysOpts.map(d => (
            <button key={d} className={`select-pill ${form.days === d ? "active" : ""}`}
              onClick={() => setForm({ ...form, days: d })}>{d}j</button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-label">Équipement</div>
        <div className="select-row" style={{ flexWrap: "wrap" }}>
          {equips.map(e => (
            <button key={e} className={`select-pill ${form.equipment === e ? "active" : ""}`}
              onClick={() => setForm({ ...form, equipment: e })}>{e}</button>
          ))}
        </div>
      </div>

      {error && <div className="error-msg">⚠️ {error}</div>}

      <button className="btn-primary" onClick={generate} disabled={loading}>
        {loading ? "GÉNÉRATION EN COURS..." : "GÉNÉRER MON PROGRAMME"}
      </button>

      {loading && (
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 12, color: "var(--muted)", textAlign: "center", marginBottom: 8 }}>
            L'IA construit ton programme personnalisé...
          </div>
          <div className="loading-bar"><div className="loading-fill" /></div>
        </div>
      )}

      {program && (
        <div className="program-card" style={{ marginTop: 20 }}>
          <div className="program-header">
            <h3>PROGRAMME {form.level.toUpperCase()}</h3>
            <span>{form.days}J / SEMAINE</span>
          </div>
          <div className="program-body">
            <pre>{program}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

// ——— PROGRESS SCREEN ———
function ProgressScreen() {
  const today = new Date().getDay();
  const [logs, setLogs] = useState([
    { name: "Musculation", date: "Hier", done: true },
    { name: "Cardio", date: "Il y a 3j", done: true },
    { name: "Repos actif", date: "Il y a 4j", done: false },
    { name: "Yoga", date: "Il y a 5j", done: true },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const doneDays = [0, 2, 5]; // indices done this week

  const addWorkout = () => {
    if (!selected) return;
    setLogs([{ name: selected.name, date: "Aujourd'hui", done: true }, ...logs]);
    setShowModal(false);
    setSelected(null);
  };

  return (
    <div className="screen">
      <div className="progress-header">
        <div className="header" style={{ margin: 0 }}>
          <div className="header-tag">Semaine en cours</div>
          <h1>MA<br /><span>PROGRESSION</span></h1>
        </div>
        <div className="streak-badge">🔥 {logs.filter(l => l.done).length} SÉANCES</div>
      </div>

      <div style={{ height: 20 }} />

      <div className="card">
        <div className="card-label">Cette semaine</div>
        <div className="week-grid">
          {DAYS.map((d, i) => (
            <div key={i} className={`day-dot ${doneDays.includes(i) ? "done" : ""} ${i === today - 1 ? "today" : ""}`}>
              <div className="day-circle" />
              {d}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 12, color: "var(--muted)" }}>
          {doneDays.length}/7 jours actifs — Continue comme ça 💪
        </div>
      </div>

      <div className="card-label" style={{ marginBottom: 10 }}>Historique</div>
      <div className="workout-log">
        {logs.map((l, i) => (
          <div className="log-item" key={i}>
            <div className={`log-dot ${l.done ? "" : "rest"}`} />
            <div>
              <div className="log-name">{l.name}</div>
              <div className="log-date">{l.date}</div>
            </div>
            <div className="log-badge">{l.done ? "✓ Complété" : "Repos"}</div>
          </div>
        ))}
      </div>

      <div className="add-workout" onClick={() => setShowModal(true)}>
        <div style={{ width: 32, height: 32, background: "var(--accent)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--black)", fontSize: 20, fontWeight: "bold" }}>+</div>
        <span>Ajouter une séance</span>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>NOUVELLE SÉANCE</h3>
            <div className="workout-types">
              {WORKOUT_TYPES.map(w => (
                <div key={w.name} className={`workout-type ${selected?.name === w.name ? "selected" : ""}`}
                  onClick={() => setSelected(w)}>
                  <div className="icon">{w.icon}</div>
                  <div className="name">{w.name}</div>
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={addWorkout} disabled={!selected}>
              AJOUTER
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ——— MAIN APP ———
export default function App() {
  const [tab, setTab] = useState("bmi");

  const tabs = [
    {
      id: "bmi", label: "IMC",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
    },
    {
      id: "program", label: "Programme",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 0 2-2h2a2 2 0 0 0 2 2"/></svg>
    },
    {
      id: "progress", label: "Progrès",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
    },
  ];

  return (
    <>
      <style>{FONTS + styles}</style>
      <div className="app">
        {tab === "bmi" && <BMIScreen />}
        {tab === "program" && <ProgramScreen />}
        {tab === "progress" && <ProgressScreen />}

        <nav className="nav">
          {tabs.map(t => (
            <button key={t.id} className={`nav-btn ${tab === t.id ? "active" : ""}`}
              onClick={() => setTab(t.id)}>
              {t.icon}
              {t.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}