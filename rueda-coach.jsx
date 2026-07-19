import { useState, useMemo } from "react";

// ─────────────────────────────────────────────────────────────
// RUEDA COACH · Coach de Desarrollo Personal — Rueda de la Vida
// Paleta: tinta pino #16302B · fondo salvia #F4F7F3 · dorado #E3A72F
// Firma visual: la rueda polar segmentada que se llena en vivo
// ─────────────────────────────────────────────────────────────

const INK = "#16302B";
const PAPER = "#F4F7F3";
const CARD = "#FFFFFF";
const GOLD = "#E3A72F";
const PINE = "#2F6F5E";
const MUTED = "#5C6B66";
const LINE = "#DCE5DF";

const AREAS = [
  { id: "fisica", name: "Salud Física", icon: "💪", color: "#E4572E",
    riesgo: "baja energía, enfermedades evitables y menor rendimiento en todo lo demás",
    ejemploSMART: "Correr 5 km sin parar, entrenando 3 veces por semana, antes del 30 de septiembre.",
    habitos: "Caminar 30 min al día · dormir 7-8 h · 2 L de agua" },
  { id: "mental", name: "Salud Mental y Emocional", icon: "🧠", color: "#7768AE",
    riesgo: "estrés crónico, ansiedad y decisiones tomadas desde el agotamiento",
    ejemploSMART: "Meditar 10 minutos diarios, 5 días a la semana, durante los próximos 90 días.",
    habitos: "10 min de meditación · diario de gratitud · pausas sin pantalla" },
  { id: "familia", name: "Familia", icon: "🏡", color: "#2F9E77",
    riesgo: "distanciamiento gradual y pérdida de la red de apoyo más importante",
    ejemploSMART: "Cenar en familia sin celulares 4 veces por semana durante los próximos 2 meses.",
    habitos: "1 llamada semanal · cena sin pantallas · actividad mensual juntos" },
  { id: "pareja", name: "Pareja / Relaciones Íntimas", icon: "❤️", color: "#D64570",
    riesgo: "desconexión emocional y conflictos acumulados por falta de tiempo de calidad",
    ejemploSMART: "Tener una cita de pareja cada semana durante los próximos 3 meses.",
    habitos: "Cita semanal · 15 min de conversación diaria sin distracciones" },
  { id: "social", name: "Amigos y Vida Social", icon: "🤝", color: "#3D8BC2",
    riesgo: "aislamiento, menor bienestar emocional y una red profesional que se enfría",
    ejemploSMART: "Reunirme con amigos al menos 2 veces al mes durante los próximos 3 meses.",
    habitos: "1 mensaje a un amigo por semana · 1 encuentro quincenal" },
  { id: "trabajo", name: "Trabajo / Carrera / Estudios", icon: "💼", color: "#B0742B",
    riesgo: "estancamiento profesional, frustración y pérdida de oportunidades",
    ejemploSMART: "Completar la certificación X estudiando 5 h semanales, con examen aprobado antes del 15 de noviembre.",
    habitos: "1 h de estudio diaria · revisión semanal de objetivos profesionales" },
  { id: "finanzas", name: "Finanzas", icon: "💰", color: "#4E9B47",
    riesgo: "estrés financiero constante y falta de libertad para decidir",
    ejemploSMART: "Ahorrar el 10 % de mis ingresos cada mes hasta acumular Q15,000 antes de fin de año.",
    habitos: "Registrar gastos a diario · revisión de presupuesto cada domingo" },
  { id: "crecimiento", name: "Crecimiento Personal y Espiritualidad", icon: "🌱", color: "#5FA8A0",
    riesgo: "sensación de vacío o de vivir en piloto automático, sin propósito claro",
    ejemploSMART: "Leer 1 libro de desarrollo personal al mes durante los próximos 6 meses.",
    habitos: "20 min de lectura diaria · reflexión semanal escrita" },
  { id: "ocio", name: "Diversión, Ocio y Recreación", icon: "🎉", color: "#E89B2E",
    riesgo: "burnout, pérdida de creatividad y una vida que se siente solo obligaciones",
    ejemploSMART: "Dedicar 4 horas semanales a un hobby que disfruto durante los próximos 2 meses.",
    habitos: "1 actividad recreativa semanal agendada como cita innegociable" },
  { id: "hogar", name: "Entorno y Hogar", icon: "🏠", color: "#8B6FA8",
    riesgo: "un espacio que resta energía en lugar de sumarla y desorden que genera estrés",
    ejemploSMART: "Ordenar y organizar una habitación de mi casa cada semana hasta completar toda la vivienda en 6 semanas.",
    habitos: "10 min de orden diario · limpieza profunda semanal" },
];

const ESCALA = [
  { rango: "1 – 3", label: "Zona crítica", desc: "Muy insatisfecho. Esta área requiere atención urgente.", color: "#D64545" },
  { rango: "4 – 5", label: "Zona de alerta", desc: "Insatisfecho. Funciona, pero por debajo de lo que deseas.", color: "#E89B2E" },
  { rango: "6 – 7", label: "Zona aceptable", desc: "Satisfacción moderada. Hay una base, pero con margen claro de mejora.", color: "#C9A93B" },
  { rango: "8 – 10", label: "Zona de plenitud", desc: "Muy satisfecho. El área fluye y te da energía.", color: "#4E9B47" },
];

const PHASES = ["Inicio", "Fase 1 · Evaluación", "Fase 2 · Prioridades", "Fase 3 · Objetivos SMART", "Fase 4 · Plan de Acción", "Mi Plan"];

// ── Rueda SVG polar ──────────────────────────────────────────
function Wheel({ scores, size = 360, highlight = [] }) {
  const cx = size / 2, cy = size / 2, R = size / 2 - 44;
  const n = AREAS.length, step = (2 * Math.PI) / n;
  const pt = (r, a) => [cx + r * Math.cos(a - Math.PI / 2), cy + r * Math.sin(a - Math.PI / 2)];
  const wedge = (r, i) => {
    const a0 = i * step + 0.02, a1 = (i + 1) * step - 0.02;
    const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1);
    return `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`;
  };
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-auto" role="img" aria-label="Rueda de la Vida">
      {[2, 4, 6, 8, 10].map(v => (
        <circle key={v} cx={cx} cy={cy} r={(v / 10) * R} fill="none" stroke={LINE} strokeWidth="1" />
      ))}
      {AREAS.map((a, i) => (
        <path key={a.id + "bg"} d={wedge(R, i)} fill={a.color} opacity="0.08" />
      ))}
      {AREAS.map((a, i) => {
        const s = scores[a.id] || 0;
        if (!s) return null;
        const dim = highlight.length > 0 && !highlight.includes(a.id);
        return <path key={a.id} d={wedge((s / 10) * R, i)} fill={a.color} opacity={dim ? 0.22 : 0.85} style={{ transition: "all .4s" }} />;
      })}
      {AREAS.map((a, i) => {
        const mid = (i + 0.5) * step;
        const [lx, ly] = pt(R + 24, mid);
        const s = scores[a.id];
        return (
          <g key={a.id + "lb"} textAnchor="middle">
            <text x={lx} y={ly} fontSize="15">{a.icon}</text>
            {s ? <text x={lx} y={ly + 15} fontSize="11" fontWeight="700" fill={a.color}>{s}</text> : null}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="4" fill={INK} />
    </svg>
  );
}

// ── Piezas de UI ─────────────────────────────────────────────
function CoachSays({ children }) {
  return (
    <div className="flex gap-3 items-start rounded-xl p-4 mb-6" style={{ background: "#EAF2EC", border: `1px solid ${LINE}` }}>
      <div className="flex items-center justify-center rounded-full flex-shrink-0" style={{ width: 40, height: 40, background: PINE, color: "#fff", fontSize: 20 }}>🎯</div>
      <div>
        <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: PINE }}>Rueda Coach dice</p>
        <p className="text-sm leading-relaxed" style={{ color: INK }}>{children}</p>
      </div>
    </div>
  );
}

function Btn({ children, onClick, disabled, ghost }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className="px-5 py-2 rounded-lg font-semibold text-sm"
      style={{
        background: ghost ? "transparent" : disabled ? "#B9C6BF" : INK,
        color: ghost ? INK : "#fff",
        border: ghost ? `1.5px solid ${INK}` : "none",
        cursor: disabled ? "not-allowed" : "pointer",
      }}>
      {children}
    </button>
  );
}

function SectionTitle({ kicker, title }) {
  return (
    <div className="mb-4">
      <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: GOLD }}>{kicker}</p>
      <h2 className="text-2xl font-bold" style={{ color: INK, fontFamily: "Georgia, 'Times New Roman', serif" }}>{title}</h2>
    </div>
  );
}

// ── App principal ────────────────────────────────────────────
export default function RuedaCoach() {
  const [phase, setPhase] = useState(0);
  const [scores, setScores] = useState({});
  const [analyzed, setAnalyzed] = useState(false);
  const [selected, setSelected] = useState([]);
  const [goals, setGoals] = useState({});   // {areaId: {s,m,a,r,t}}
  const [plans, setPlans] = useState({});   // {areaId: {hitos, semanales, habitos, recursos, obstaculos, medicion, accountability, recompensas}}

  const scoredAreas = AREAS.filter(a => scores[a.id]);
  const scoredCount = scoredAreas.length;
  const allScored = scoredCount === AREAS.length;
  const canAnalyze = scoredCount >= 2; // el botón se habilita con al menos 2 áreas marcadas
  const stats = useMemo(() => {
    const areas = AREAS.filter(a => scores[a.id]); // solo áreas calificadas
    if (areas.length === 0) return { avg: 0, max: 0, min: 0, fuertes: [], debiles: [], sd: 0, gap: 0, n: 0 };
    const vals = areas.map(a => scores[a.id]);
    const avg = vals.reduce((x, y) => x + y, 0) / vals.length;
    const max = Math.max(...vals), min = Math.min(...vals);
    const fuertes = areas.filter(a => scores[a.id] === max);
    const debiles = areas.filter(a => scores[a.id] === min);
    const variance = vals.reduce((s, v) => s + (v - avg) ** 2, 0) / vals.length;
    const sd = Math.sqrt(variance);
    return { avg, max, min, fuertes, debiles, sd, gap: max - min, n: vals.length };
  }, [scores]);

  const setGoal = (id, field, val) => setGoals(g => ({ ...g, [id]: { ...(g[id] || {}), [field]: val } }));
  const setPlan = (id, field, val) => setPlans(p => ({ ...p, [id]: { ...(p[id] || {}), [field]: val } }));
  const goalComplete = id => ["s", "m", "a", "r", "t"].every(k => (goals[id]?.[k] || "").trim().length > 3);
  const goalSentence = id => {
    const g = goals[id] || {};
    if (!goalComplete(id)) return null;
    return `Voy a ${g.s.trim()}, midiendo mi avance con ${g.m.trim()}, apoyándome en ${g.a.trim()}. Esto es importante porque ${g.r.trim()}. Fecha límite: ${g.t}.`;
  };

  const shapeText = () => {
    if (stats.sd < 1) return "Tu rueda es bastante redonda y equilibrada: las áreas avanzan a un ritmo similar. El reto ahora es subir el nivel general, no corregir desequilibrios.";
    if (stats.sd < 2) return "Tu rueda tiene una forma ligeramente irregular: rodaría, pero con vibraciones. Hay una o dos áreas que están frenando el conjunto.";
    return "Tu rueda tiene una forma muy irregular, como una llanta pinchada: por más fuerte que estén algunas áreas, las más bajas hacen que el viaje sea incómodo y agotador. Nivelar esas áreas tendrá un efecto multiplicador en todo lo demás.";
  };

  // ── Descarga del plan como archivo HTML (imprimible a PDF con Ctrl+P) ──
  const downloadPlan = () => {
    const esc = t => String(t || "—").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br/>");
    const filaArea = a => `<tr><td>${a.icon} ${a.name}</td><td style="text-align:right;font-weight:bold;color:${a.color}">${scores[a.id] || "—"} / 10</td></tr>`;
    const bloquePlan = id => {
      const a = AREAS.find(x => x.id === id);
      const p = plans[id] || {};
      const rows = [
        ["Meta final", goalSentence(id)],
        ["Hitos intermedios", p.hitos], ["Acciones semanales", p.semanales], ["Hábitos", p.habitos],
        ["Recursos necesarios", p.recursos], ["Obstáculos y plan B", p.obstaculos],
        ["Medición y seguimiento", p.medicion], ["Accountability", p.accountability], ["Recompensas", p.recompensas],
      ];
      return `<h2 style="color:${a.color}">${a.icon} ${a.name} · puntuación actual ${scores[id]}/10</h2>
        <table>${rows.map(([k, v]) => `<tr><td class="k">${k}</td><td>${esc(v)}</td></tr>`).join("")}</table>`;
    };
    const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<title>Mi Plan de Vida · Rueda Coach</title>
<style>
  body{font-family:'Segoe UI',system-ui,sans-serif;color:#16302B;max-width:820px;margin:32px auto;padding:0 20px;line-height:1.55}
  h1{font-family:Georgia,serif;border-bottom:3px solid #E3A72F;padding-bottom:8px}
  h2{font-family:Georgia,serif;margin-top:28px}
  table{width:100%;border-collapse:collapse;margin:10px 0;font-size:14px}
  td{border:1px solid #DCE5DF;padding:8px 10px;vertical-align:top}
  td.k{width:32%;font-weight:600;background:#F4F7F3}
  .meta{color:#5C6B66;font-size:13px}
  .tip{background:#FBF4E4;border:1px solid #E3A72F;border-radius:10px;padding:12px 14px;font-size:14px;margin-top:24px}
  @media print{.tip{page-break-inside:avoid} h2{page-break-after:avoid}}
</style></head><body>
<h1>☸️ Mi Plan de Vida — Rueda Coach</h1>
<p class="meta">Generado el ${new Date().toLocaleDateString("es-GT", { day: "numeric", month: "long", year: "numeric" })} · Promedio general de la rueda: <strong>${stats.avg.toFixed(1)}/10</strong></p>
<h2>Mi Rueda de la Vida</h2>
<table>${[...AREAS].filter(a => scores[a.id]).sort((x, y) => scores[y.id] - scores[x.id]).map(filaArea).join("")}</table>
${selected.map(bloquePlan).join("")}
<div class="tip"><strong>📌 Próximos pasos:</strong> agenda hoy tus acciones de la semana, comparte tu objetivo con tu persona de accountability y repite la evaluación en 30 días.<br/><br/>
<strong>💡 Para convertir este archivo en PDF:</strong> ábrelo en tu navegador y presiona <strong>Ctrl + P</strong> (o Cmd + P en Mac) → destino: «Guardar como PDF».</div>
</body></html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mi-plan-rueda-de-la-vida.html";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // ═══ Render por fase ═══
  return (
    <div className="min-h-screen" style={{ background: PAPER, color: INK, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Header */}
      <header className="px-6 py-5" style={{ background: INK }}>
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-full flex items-center justify-center" style={{ width: 44, height: 44, background: GOLD, fontSize: 22 }}>☸️</div>
            <div>
              <h1 className="text-xl font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>Rueda Coach</h1>
              <p className="text-xs" style={{ color: "#A8BDB4" }}>Tu coach de desarrollo personal · Rueda de la Vida</p>
            </div>
          </div>
          <nav className="flex gap-1 flex-wrap">
            {PHASES.map((p, i) => (
              <div key={p} className="text-xs px-3 py-1 rounded-full font-medium"
                style={{ background: i === phase ? GOLD : "transparent", color: i === phase ? INK : i < phase ? "#A8BDB4" : "#4A5F57" }}>
                {p}
              </div>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">

        {/* ─── FASE 0: Bienvenida ─── */}
        {phase === 0 && (
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <SectionTitle kicker="Bienvenida" title="¡Hola! Soy Rueda Coach 👋" />
              <p className="mb-4 leading-relaxed">Voy a acompañarte en un proceso estructurado de <strong>4 fases</strong> para tomar una fotografía honesta de tu vida hoy y convertirla en un plan de acción concreto:</p>
              <ol className="space-y-3 mb-6">
                {[
                  ["1", "Evaluación de la Rueda de la Vida", "Calificarás 10 áreas de tu vida del 1 al 10 y verás tu rueda tomar forma."],
                  ["2", "Selección de prioridades", "Elegirás 1 o 2 áreas estratégicas para enfocarte primero."],
                  ["3", "Objetivos SMART", "Convertiremos tu deseo en un objetivo Específico, Medible, Alcanzable, Relevante y Temporizado."],
                  ["4", "Plan de acción detallado", "Hitos, acciones semanales, hábitos, obstáculos, seguimiento y recompensas."],
                ].map(([n, t, d]) => (
                  <li key={n} className="flex gap-3">
                    <span className="rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm" style={{ width: 28, height: 28, background: PINE, color: "#fff" }}>{n}</span>
                    <div><p className="font-semibold text-sm">{t}</p><p className="text-sm" style={{ color: MUTED }}>{d}</p></div>
                  </li>
                ))}
              </ol>
              <CoachSays>No hay respuestas correctas ni incorrectas: la honestidad contigo es el primer acto de crecimiento. ¿Empezamos?</CoachSays>
              <Btn onClick={() => setPhase(1)}>Comenzar mi evaluación →</Btn>
            </div>
            <div className="rounded-2xl p-6" style={{ background: CARD, border: `1px solid ${LINE}` }}>
              <Wheel scores={{ fisica: 7, mental: 5, familia: 8, pareja: 6, social: 4, trabajo: 9, finanzas: 6, crecimiento: 7, ocio: 3, hogar: 8 }} />
              <p className="text-center text-xs mt-2" style={{ color: MUTED }}>Ejemplo de una Rueda de la Vida. La tuya será única.</p>
            </div>
          </div>
        )}

        {/* ─── FASE 1: Evaluación ─── */}
        {phase === 1 && !analyzed && (
          <div>
            <SectionTitle kicker="Fase 1" title="Evalúa tus 10 áreas de vida" />
            <CoachSays>Califica cada área según tu <strong>nivel de satisfacción actual</strong>, no según lo que "debería ser". Responde con tu primera intuición: suele ser la más honesta.</CoachSays>

            <div className="rounded-xl p-4 mb-6" style={{ background: CARD, border: `1px solid ${LINE}` }}>
              <p className="font-semibold text-sm mb-3">📏 Cómo interpretar la escala de 1 a 10</p>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
                {ESCALA.map(e => (
                  <div key={e.rango} className="rounded-lg p-3" style={{ background: PAPER }}>
                    <p className="font-bold text-sm" style={{ color: e.color }}>{e.rango} · {e.label}</p>
                    <p className="text-xs mt-1" style={{ color: MUTED }}>{e.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                {AREAS.map(a => (
                  <div key={a.id} className="rounded-lg p-3" style={{ background: CARD, border: `1px solid ${LINE}` }}>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor={"sl-" + a.id} className="text-sm font-semibold">{a.icon} {a.name}</label>
                      <span className="font-bold text-lg" style={{ color: scores[a.id] ? a.color : "#B9C6BF", minWidth: 28, textAlign: "right" }}>
                        {scores[a.id] || "–"}
                      </span>
                    </div>
                    <input id={"sl-" + a.id} type="range" min="1" max="10" step="1"
                      value={scores[a.id] || 5}
                      onChange={e => setScores(s => ({ ...s, [a.id]: Number(e.target.value) }))}
                      onInput={e => setScores(s => ({ ...s, [a.id]: Number(e.target.value) }))}
                      className="w-full" style={{ accentColor: a.color }} />
                  </div>
                ))}
              </div>
              <div className="md:sticky md:top-6 self-start">
                <div className="rounded-2xl p-6" style={{ background: CARD, border: `1px solid ${LINE}` }}>
                  <Wheel scores={scores} />
                  <p className="text-center text-xs mt-2" style={{ color: MUTED }}>
                    {allScored
                      ? "✅ Las 10 áreas calificadas. ¡Lista tu rueda!"
                      : canAnalyze
                        ? `${scoredCount} de 10 áreas calificadas · ya puedes ver tu análisis, aunque la rueda es más reveladora con las 10.`
                        : `Mueve los controles para calificar. Marca al menos 2 áreas para habilitar el análisis (llevas ${scoredCount}).`}
                  </p>
                </div>
                <div className="mt-4 flex justify-end">
                  <Btn disabled={!canAnalyze} onClick={() => setAnalyzed(true)}>Ver mi análisis →</Btn>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── FASE 1B: Análisis ─── */}
        {phase === 1 && analyzed && (
          <div>
            <SectionTitle kicker="Fase 1 · Resultados" title="Análisis de tu Rueda de la Vida" />
            <div className="grid md:grid-cols-2 gap-8">
              <div className="rounded-2xl p-6 self-start" style={{ background: CARD, border: `1px solid ${LINE}` }}>
                <Wheel scores={scores} />
                <div className="flex justify-around mt-4 text-center">
                  <div><p className="text-3xl font-bold" style={{ color: PINE }}>{stats.avg.toFixed(1)}</p><p className="text-xs" style={{ color: MUTED }}>{allScored ? "Promedio general" : `Promedio (${stats.n} áreas calificadas)`}</p></div>
                  <div><p className="text-3xl font-bold" style={{ color: GOLD }}>{stats.gap}</p><p className="text-xs" style={{ color: MUTED }}>Brecha máx–mín</p></div>
                </div>
              </div>

              <div className="space-y-5">
                {!allScored && (
                  <div className="rounded-xl p-3 text-sm" style={{ background: "#FBF4E4", border: `1px solid ${GOLD}` }}>
                    ℹ️ Este análisis se basa en las <strong>{stats.n} áreas que calificaste</strong>. Puedes volver atrás y completar las {AREAS.length - stats.n} restantes para una fotografía completa.
                  </div>
                )}
                <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${LINE}` }}>
                  <table className="w-full text-sm" style={{ background: CARD }}>
                    <thead>
                      <tr style={{ background: INK, color: "#fff" }}>
                        <th className="text-left px-3 py-2 font-semibold">Área</th>
                        <th className="text-right px-3 py-2 font-semibold">Puntuación</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...scoredAreas].sort((x, y) => scores[y.id] - scores[x.id]).map(a => (
                        <tr key={a.id} style={{ borderTop: `1px solid ${LINE}` }}>
                          <td className="px-3 py-2">{a.icon} {a.name}</td>
                          <td className="px-3 py-2 text-right font-bold" style={{ color: a.color }}>{scores[a.id]} / 10</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="rounded-xl p-4" style={{ background: CARD, border: `1px solid ${LINE}` }}>
                  <p className="font-semibold text-sm mb-2">💪 Tus áreas más fuertes ({stats.max}/10)</p>
                  <p className="text-sm" style={{ color: MUTED }}>{stats.fuertes.map(a => a.name).join(", ")}. Son tu fuente de energía y confianza: apóyate en ellas para impulsar el resto.</p>
                </div>

                <div className="rounded-xl p-4" style={{ background: CARD, border: `1px solid ${LINE}` }}>
                  <p className="font-semibold text-sm mb-2">⚠️ Tus áreas más débiles ({stats.min}/10)</p>
                  {stats.debiles.map(a => (
                    <p key={a.id} className="text-sm mb-1" style={{ color: MUTED }}><strong style={{ color: INK }}>{a.name}:</strong> si se mantiene baja, el riesgo típico es {a.riesgo}.</p>
                  ))}
                </div>

                <div className="rounded-xl p-4" style={{ background: "#FBF4E4", border: `1px solid ${GOLD}` }}>
                  <p className="font-semibold text-sm mb-1">🔎 La forma de tu rueda</p>
                  <p className="text-sm leading-relaxed">{shapeText()}</p>
                </div>

                <div className="flex justify-between">
                  <Btn ghost onClick={() => setAnalyzed(false)}>← Ajustar puntuaciones</Btn>
                  <Btn onClick={() => setPhase(2)}>Continuar a Fase 2 →</Btn>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── FASE 2: Prioridades ─── */}
        {phase === 2 && (
          <div>
            <SectionTitle kicker="Fase 2" title="Elige tus 1 o 2 áreas prioritarias" />
            <CoachSays>
              Menos es más: enfocarte en <strong>máximo 2 áreas</strong> multiplica tus probabilidades de éxito. Estratégicamente, suele convenir empezar por las áreas de menor puntuación (mayor retorno por esfuerzo) o por un área <em>palanca</em> —como salud o finanzas— cuya mejora arrastra positivamente a las demás.
            </CoachSays>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
              {[...AREAS].sort((x, y) => (scores[x.id] || 11) - (scores[y.id] || 11)).map(a => {
                const rated = Boolean(scores[a.id]);
                const on = selected.includes(a.id);
                const low = rated && scores[a.id] === stats.min;
                return (
                  <button key={a.id} disabled={!rated}
                    onClick={() => setSelected(sel => on ? sel.filter(i => i !== a.id) : sel.length < 2 ? [...sel, a.id] : sel)}
                    className="text-left rounded-xl p-4"
                    style={{ background: on ? "#EAF2EC" : CARD, border: on ? `2px solid ${PINE}` : `1px solid ${LINE}`, opacity: !rated ? 0.4 : !on && selected.length >= 2 ? 0.5 : 1, cursor: rated ? "pointer" : "not-allowed" }}>
                    <div className="flex justify-between items-start">
                      <p className="font-semibold text-sm">{a.icon} {a.name}</p>
                      {on && <span style={{ color: PINE }}>✔</span>}
                    </div>
                    <p className="text-xs mt-1" style={{ color: rated ? a.color : MUTED }}>
                      {rated ? <>Puntuación: <strong>{scores[a.id]}/10</strong>{low ? " · área más débil" : ""}</> : "Sin calificar · regresa a la Fase 1 para incluirla"}
                    </p>
                  </button>
                );
              })}
            </div>
            {selected.length > 0 && (
              <div className="rounded-xl p-4 mb-6" style={{ background: "#FBF4E4", border: `1px solid ${GOLD}` }}>
                <p className="font-semibold text-sm mb-1">🎯 Por qué es estratégico empezar aquí</p>
                {selected.map(id => {
                  const a = AREAS.find(x => x.id === id);
                  const s = scores[id];
                  return (
                    <p key={id} className="text-sm mb-1">
                      <strong>{a.name} ({s}/10):</strong>{" "}
                      {s <= stats.avg
                        ? `está por debajo de tu promedio (${stats.avg.toFixed(1)}), así que cada punto de mejora aquí redondea tu rueda y libera energía; además, dejarla baja implica ${a.riesgo}.`
                        : `aunque está por encima de tu promedio, fortalecerla consolida una palanca que impulsa a las demás áreas y protege lo que ya funciona.`}
                    </p>
                  );
                })}
              </div>
            )}
            <div className="flex justify-between">
              <Btn ghost onClick={() => setPhase(1)}>← Volver al análisis</Btn>
              <Btn disabled={selected.length === 0} onClick={() => setPhase(3)}>Crear mis objetivos SMART →</Btn>
            </div>
          </div>
        )}

        {/* ─── FASE 3: SMART ─── */}
        {phase === 3 && (
          <div>
            <SectionTitle kicker="Fase 3" title="Convierte tu deseo en un objetivo SMART" />
            <CoachSays>
              Un deseo dice "quiero estar mejor"; un objetivo SMART dice <em>qué, cuánto, cómo, por qué y para cuándo</em>. Completa las 5 casillas y verás tu objetivo redactarse solo. Te muestro un ejemplo en cada área para inspirarte.
            </CoachSays>
            {selected.map(id => {
              const a = AREAS.find(x => x.id === id);
              const g = goals[id] || {};
              const fields = [
                ["s", "S · Específico", "¿Qué quieres lograr exactamente? (acción + resultado concreto)", "Ej.: correr 5 km sin parar"],
                ["m", "M · Medible", "¿Con qué número o registro sabrás que avanzas?", "Ej.: km por sesión registrados en una app"],
                ["a", "A · Alcanzable", "¿Qué recursos y condiciones lo hacen realista para ti hoy?", "Ej.: 3 sesiones semanales de 40 min que ya tengo libres"],
                ["r", "R · Relevante", "¿Por qué importa este objetivo en tu vida ahora?", "Ej.: recuperar energía para mi familia y mi trabajo"],
              ];
              return (
                <div key={id} className="rounded-2xl p-5 mb-6" style={{ background: CARD, border: `1px solid ${LINE}` }}>
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                    <h3 className="font-bold" style={{ color: a.color }}>{a.icon} {a.name}</h3>
                    <span className="text-xs px-3 py-1 rounded-full font-semibold" style={{ background: goalComplete(id) ? "#E3F1E4" : "#FBF4E4", color: goalComplete(id) ? "#2F7A38" : "#9A7215" }}>
                      {goalComplete(id) ? "✅ Cumple los 5 criterios SMART" : `${["s","m","a","r","t"].filter(k => (g[k]||"").trim().length>3).length} / 5 criterios completados`}
                    </span>
                  </div>
                  <p className="text-xs mb-4 rounded-lg p-3" style={{ background: PAPER, color: MUTED }}>
                    💡 <strong>Ejemplo SMART en esta área:</strong> “{a.ejemploSMART}”
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    {fields.map(([k, label, hint, ph]) => (
                      <div key={k}>
                        <label className="text-sm font-semibold block">{label}</label>
                        <p className="text-xs mb-1" style={{ color: MUTED }}>{hint}</p>
                        <textarea rows="2" value={g[k] || ""} placeholder={ph}
                          onChange={e => setGoal(id, k, e.target.value)}
                          className="w-full rounded-lg p-2 text-sm" style={{ border: `1px solid ${LINE}`, background: PAPER }} />
                      </div>
                    ))}
                    <div>
                      <label className="text-sm font-semibold block">T · Temporizado</label>
                      <p className="text-xs mb-1" style={{ color: MUTED }}>¿Cuál es tu fecha límite?</p>
                      <input type="date" value={g.t || ""} onChange={e => setGoal(id, "t", e.target.value)}
                        className="w-full rounded-lg p-2 text-sm" style={{ border: `1px solid ${LINE}`, background: PAPER }} />
                    </div>
                  </div>
                  {goalSentence(id) && (
                    <div className="mt-4 rounded-xl p-4" style={{ background: "#EAF2EC", border: `1.5px solid ${PINE}` }}>
                      <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: PINE }}>Tu objetivo SMART</p>
                      <p className="text-sm font-medium leading-relaxed">“{goalSentence(id)}”</p>
                    </div>
                  )}
                </div>
              );
            })}
            <div className="flex justify-between">
              <Btn ghost onClick={() => setPhase(2)}>← Cambiar prioridades</Btn>
              <Btn disabled={!selected.every(goalComplete)} onClick={() => setPhase(4)}>Crear mi plan de acción →</Btn>
            </div>
          </div>
        )}

        {/* ─── FASE 4: Plan de acción ─── */}
        {phase === 4 && (
          <div>
            <SectionTitle kicker="Fase 4" title="Diseña tu plan de acción detallado" />
            <CoachSays>
              Un objetivo sin plan es solo una intención. Completa cada bloque; te dejo sugerencias como punto de partida. Recuerda: <strong>hitos pequeños, acciones concretas y una recompensa por cada victoria</strong>.
            </CoachSays>
            {selected.map(id => {
              const a = AREAS.find(x => x.id === id);
              const p = plans[id] || {};
              const blocks = [
                ["hitos", "🚩 Hitos intermedios (mensuales o quincenales)", "Ej.: Quincena 1: correr 2 km · Mes 1: 3 km · Mes 2: 4 km · Mes 3: meta de 5 km"],
                ["semanales", "📅 Acciones semanales concretas", "Ej.: Lun/Mié/Vie 6:30 am entrenamiento de 40 min; domingo planificar la semana"],
                ["habitos", "🔁 Hábitos diarios o semanales", `Sugerencia para esta área: ${a.habitos}`],
                ["recursos", "🧰 Recursos necesarios (tiempo, dinero, herramientas, apoyo)", "Ej.: 3 h/semana · Q300 en tenis · app de registro · un compañero de entrenamiento"],
                ["obstaculos", "🧱 Posibles obstáculos y plan B", "Ej.: Si llueve → rutina en casa de 30 min. Si viajo → caminar 8,000 pasos"],
                ["medicion", "📈 Sistema de medición y seguimiento (qué registrarás y con qué frecuencia)", "Ej.: registrar km y sensación (1-10) después de cada sesión; revisión cada domingo"],
                ["accountability", "🤝 Rendición de cuentas (accountability)", "Ej.: reportar avance semanal a mi hermana; publicar mi progreso el día 1 de cada mes"],
                ["recompensas", "🎁 Recompensas por hitos alcanzados", "Ej.: Mes 1: cena especial · Mes 2: playlist/equipo nuevo · Meta final: fin de semana de descanso"],
              ];
              return (
                <div key={id} className="rounded-2xl p-5 mb-6" style={{ background: CARD, border: `1px solid ${LINE}` }}>
                  <h3 className="font-bold mb-1" style={{ color: a.color }}>{a.icon} {a.name}</h3>
                  <p className="text-sm mb-4 rounded-lg p-3" style={{ background: "#EAF2EC" }}>
                    <strong>🏁 Meta final ({(goals[id] || {}).t || "sin fecha"}):</strong> {goalSentence(id)}
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    {blocks.map(([k, label, ph]) => (
                      <div key={k}>
                        <label className="text-sm font-semibold block mb-1">{label}</label>
                        <textarea rows="3" value={p[k] || ""} placeholder={ph}
                          onChange={e => setPlan(id, k, e.target.value)}
                          className="w-full rounded-lg p-2 text-sm" style={{ border: `1px solid ${LINE}`, background: PAPER }} />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
            <div className="flex justify-between">
              <Btn ghost onClick={() => setPhase(3)}>← Ajustar objetivos</Btn>
              <Btn onClick={() => setPhase(5)}>Ver mi plan completo →</Btn>
            </div>
          </div>
        )}

        {/* ─── RESUMEN FINAL ─── */}
        {phase === 5 && (
          <div>
            <SectionTitle kicker="Tu hoja de ruta" title="🎉 Mi Plan de Vida — Resumen completo" />
            <CoachSays>
              ¡Esto merece celebrarse! Pasaste de una intuición a un plan medible con fechas. Ahora el éxito depende de una sola cosa: <strong>constancia imperfecta antes que perfección intermitente</strong>. Agenda hoy tu primera acción semanal y tu primera revisión de seguimiento.
            </CoachSays>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="rounded-2xl p-6 self-start" style={{ background: CARD, border: `1px solid ${LINE}` }}>
                <Wheel scores={scores} highlight={selected} />
                <p className="text-center text-xs mt-2" style={{ color: MUTED }}>Tu rueda hoy · promedio {stats.avg.toFixed(1)}/10 · áreas de enfoque resaltadas</p>
              </div>
              <div className="space-y-4">
                {selected.map(id => {
                  const a = AREAS.find(x => x.id === id);
                  const p = plans[id] || {};
                  const rows = [
                    ["Meta final", `${goalSentence(id) || "—"}`],
                    ["Hitos", p.hitos], ["Acciones semanales", p.semanales], ["Hábitos", p.habitos],
                    ["Recursos", p.recursos], ["Obstáculos y plan B", p.obstaculos],
                    ["Medición y seguimiento", p.medicion], ["Accountability", p.accountability], ["Recompensas", p.recompensas],
                  ];
                  return (
                    <div key={id} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${LINE}` }}>
                      <div className="px-4 py-2 font-bold text-white text-sm" style={{ background: a.color }}>{a.icon} {a.name} · puntuación actual {scores[id]}/10</div>
                      <table className="w-full text-sm" style={{ background: CARD }}>
                        <tbody>
                          {rows.map(([k, v]) => (
                            <tr key={k} style={{ borderTop: `1px solid ${LINE}` }}>
                              <td className="px-3 py-2 font-semibold align-top" style={{ width: "34%", color: MUTED }}>{k}</td>
                              <td className="px-3 py-2 whitespace-pre-wrap">{v || "—"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-xl p-4 mb-6" style={{ background: "#FBF4E4", border: `1px solid ${GOLD}` }}>
              <p className="font-semibold text-sm mb-1">📌 Próximos pasos recomendados por Rueda Coach</p>
              <p className="text-sm leading-relaxed">1) Agenda ahora mismo tus acciones de esta semana en tu calendario. 2) Cuéntale tu objetivo a tu persona de accountability hoy. 3) Repite esta evaluación de la Rueda de la Vida en <strong>30 días</strong> para medir tu avance y ajustar el plan.</p>
            </div>
            <div className="flex justify-between flex-wrap gap-3">
              <Btn ghost onClick={() => setPhase(4)}>← Editar mi plan</Btn>
              <div className="flex gap-3">
                <Btn ghost onClick={downloadPlan}>⬇️ Descargar mi plan (HTML → PDF)</Btn>
                <Btn onClick={() => { setPhase(0); setScores({}); setAnalyzed(false); setSelected([]); setGoals({}); setPlans({}); }}>Empezar una nueva rueda</Btn>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="text-center text-xs py-6" style={{ color: MUTED }}>
        Rueda Coach · La rueda perfecta no existe: existe la rueda que avanza. 🚴
      </footer>
    </div>
  );
}
