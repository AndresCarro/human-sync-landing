import React, { useState } from "react";
import { motion } from "framer-motion";

/**
 * Human Sync — Landing Page
 * - Single-file React component (default export)
 * - TailwindCSS utility classes
 * - Light animations with Framer Motion
 * - Spanish copy tailored to tu propuesta transmedia
 */

// Inline SVG Logo so you don't depend on assets
function Logo({ className = "w-9 h-9" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Logo Human Sync"
    >
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="50%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="84" height="84" rx="20" stroke="url(#g)" strokeWidth="4" />
      <path d="M28 48c0-8 6-14 14-14 4 0 7 2 10 4 3-2 6-4 10-4 8 0 14 6 14 14 0 12-12 18-24 30-12-12-24-18-24-30z" stroke="url(#g)" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <circle cx="48" cy="40" r="4" fill="#8B5CF6"/>
      <circle cx="59" cy="36" r="3" fill="#A78BFA"/>
      <circle cx="41" cy="34" r="3" fill="#F472B6"/>
      <path d="M48 40 L59 36 M48 40 L41 34" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

const navLinks = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#caracteristicas", label: "Características" },
  { href: "#transmedia", label: "Transmedia" },
  { href: "#faq", label: "Preguntas" },
];

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <p className="mb-2 text-sm tracking-widest uppercase text-fuchsia-500">{eyebrow}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-slate-600 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-100 to-violet-100">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      </div>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-fuchsia-400 via-violet-400 to-pink-400 opacity-0 transition group-hover:opacity-100" />
    </div>
  );
}

function MockSession() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo className="w-8 h-8" />
          <div>
            <p className="text-sm text-slate-500">Sesión activa</p>
            <p className="font-medium">Sincronización emocional · Pareja #HS-2070</p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">Coherencia 82%</span>
      </div>
      {/* waveforms */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Ritmo cardíaco</p>
          <div className="mt-2 h-24 w-full overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
            {/* simple SVG waveform */}
            <svg viewBox="0 0 300 100" className="w-full h-full">
              <polyline
                fill="none"
                stroke="url(#g)"
                strokeWidth="2"
                points="0,55 20,55 30,30 40,70 55,50 70,55 90,55 110,30 125,80 140,50 160,55 180,55 190,40 205,70 220,52 240,55 260,55 270,30 285,77 300,55"
              />
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#F472B6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Tono de voz</p>
          <div className="mt-2 h-24 w-full overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
            <svg viewBox="0 0 300 100" className="w-full h-full">
              <polyline
                fill="none"
                stroke="#A78BFA"
                strokeWidth="2"
                points="0,60 10,65 20,50 30,70 40,45 50,75 60,55 70,65 80,40 90,70 100,55 120,60 140,45 160,70 180,50 200,65 220,48 240,70 260,52 280,65 300,60"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs text-violet-700">Empatía +12%</span>
        <span className="rounded-full bg-pink-50 px-3 py-1 text-xs text-pink-700">Respiración guiada</span>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-700">Pausa significativa</span>
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <button className="rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-500 px-4 py-2 text-white shadow hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-fuchsia-400">Iniciar ejercicio</button>
        <button className="rounded-xl border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50">Sugerir pausa</button>
      </div>
    </div>
  );
}

export default function HumanSyncLanding() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-fuchsia-50/30 to-violet-50/30 text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#" className="flex items-center gap-3">
              <Logo />
              <span className="sr-only">Human Sync</span>
              <span className="text-lg font-semibold tracking-tight text-slate-900">Human Sync</span>
            </a>
            <nav className="hidden md:flex items-center gap-8 text-sm">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="text-slate-600 hover:text-slate-900">
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="hidden md:flex items-center gap-3">
              <button className="rounded-xl border border-slate-300 px-4 py-2 text-sm">Iniciar sesión</button>
              <a href="#demo" className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 px-4 py-2 text-sm font-medium text-white shadow hover:opacity-95">Probar demo</a>
            </div>
            <button onClick={() => setOpen(!open)} aria-label="Abrir menú" className="md:hidden rounded-lg border border-slate-300 p-2">
              <span className="i i-menu" aria-hidden />
            </button>
          </div>
          {open && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col gap-3">
                {navLinks.map((l) => (
                  <a key={l.href} href={l.href} className="rounded-lg px-3 py-2 hover:bg-slate-50" onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                ))}
                <a href="#demo" className="rounded-lg bg-gradient-to-r from-fuchsia-600 to-violet-600 px-3 py-2 text-white" onClick={() => setOpen(false)}>
                  Probar demo
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid items-center gap-10 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-sm tracking-widest uppercase text-fuchsia-500">La tecnología que enseña a sentir</p>
            <h1 className="mt-2 text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
              Conexión emocional mediada por inteligencia artificial
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Human Sync acompaña conversaciones con IA empática que detecta momentos de desconexión y propone respiración, pausas o ejercicios de escucha activa.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#demo" className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 px-5 py-3 text-white shadow hover:opacity-95">Iniciar sincronización</a>
              <a href="#como-funciona" className="rounded-xl border border-slate-300 px-5 py-3 text-slate-800 hover:bg-slate-50">Ver cómo funciona</a>
            </div>
            <p className="mt-3 text-sm text-slate-500">Privacidad primero · Diseño ético · Argentina 2070</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <MockSession />
          </motion.div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Proceso"
            title="Sesiones de sincronización emocional"
            subtitle="Tres etapas guiadas por IA empática para promover conversaciones más conscientes."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "1) Preparación",
                desc: "Chequeo biométrico opcional (voz, HRV) y objetivos compartidos antes de la conversación.",
              },
              {
                title: "2) Resonancia",
                desc: "Durante el diálogo, Human Sync sugiere pausas, respiración y ejercicios de escucha/eco empático.",
              },
              {
                title: "3) Cierre",
                desc: "Resumen de insights y acuerdos; recomendaciones para la próxima sesión sin puntuar a las personas.",
              },
            ].map((s, i) => (
              <FeatureCard
                key={i}
                icon={<span className="text-2xl" aria-hidden>💜</span>}
                title={s.title}
                desc={s.desc}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Características */}
      <section id="caracteristicas" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Plataforma"
            title="Diseñada para empatía, privacidad y control humano"
            subtitle="No buscamos compatibilidad perfecta, sino conversaciones auténticas."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={<span className="text-xl" aria-hidden>🔒</span>}
              title="Privacidad por diseño"
              desc="Datos sensibles encriptados y controlados por los usuarios; sin publicidad basada en emociones."
            />
            <FeatureCard
              icon={<span className="text-xl" aria-hidden>🧠</span>}
              title="IA empática"
              desc="Modelos que interpretan señales paralingüísticas para sugerir acciones que mejoran la conexión."
            />
            <FeatureCard
              icon={<span className="text-xl" aria-hidden>🎚️</span>}
              title="Control humano"
              desc="Sugerencias, no imposiciones. Siempre puedes pausar, editar o desactivar recomendaciones."
            />
            <FeatureCard
              icon={<span className="text-xl" aria-hidden>⚖️</span>}
              title="Marco ético"
              desc="Lineamientos inspirados en psicología humanista y diseño responsable; auditorías abiertas."
            />
          </div>
        </div>
      </section>

      {/* Transmedia */}
      <section id="transmedia" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Narrativa transmedia"
            title="Volver a sentir: experiencias que salen de la pantalla"
            subtitle="Piezas listas para tu comunicación: instalaciones, podcast y experiencia inmersiva."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {/* Instalación interactiva */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold">Instalación pública</h3>
              <p className="mt-2 text-slate-600">Tótems con sensores miden sincronía emocional entre desconocidos y proyectan formas/colores en tiempo real.</p>
              <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-fuchsia-200 to-violet-200" aria-label="Visual de instalación"/>
              <a href="#" className="mt-4 inline-block text-violet-700 hover:underline">Descargar guion técnico</a>
            </div>

            {/* Podcast */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold">Podcast “Resonancias”</h3>
              <p className="mt-2 text-slate-600">Charlas con psicólogos, tecnólogos y filósofos sobre empatía digital y futuro de las emociones.</p>
              <div className="mt-4 flex items-center gap-4 rounded-xl border border-slate-200 p-4">
                <button className="rounded-full bg-fuchsia-600 p-3 text-white" aria-label="Reproducir">▶</button>
                <div className="h-2 flex-1 rounded bg-slate-200">
                  <div className="h-2 w-2/5 rounded bg-gradient-to-r from-fuchsia-500 to-violet-500" />
                </div>
                <span className="text-sm text-slate-500">12:30</span>
              </div>
              <a href="#" className="mt-4 inline-block text-violet-700 hover:underline">Kit de prensa</a>
            </div>

            {/* VR */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold">Experiencia inmersiva</h3>
              <p className="mt-2 text-slate-600">La percepción emocional aumentada: color, sonido y textura de las emociones se vuelven visibles.</p>
              <div className="mt-4 aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-pink-200 to-violet-200" aria-label="Visual de VR"/>
              <a href="#" className="mt-4 inline-block text-violet-700 hover:underline">Storyboard</a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Demo */}
      <section id="demo" className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-fuchsia-600 to-violet-600 p-1">
            <div className="rounded-3xl bg-white p-8 md:p-12">
              <div className="grid items-center gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-900">Probar una sesión guiada</h3>
                  <p className="mt-2 text-slate-600">Simula 5 minutos de conversación con respiración guiada, pausas y resúmenes empáticos.</p>
                  <form className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <input type="email" required placeholder="tu@email" className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-400"/>
                    <button className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 px-5 py-3 text-white shadow hover:opacity-95">Recibir demo</button>
                  </form>
                  <p className="mt-2 text-xs text-slate-500">No spam. Tus datos no se comparten con terceros.</p>
                </div>
                <MockSession />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="FAQ"
            title="Preguntas frecuentes"
          />
          <div className="mt-8 space-y-4">
            {[
              {
                q: "¿Human Sync elige parejas?",
                a: "No. Acompaña conversaciones entre personas que ya desean hablar. Sugiere acciones para mejorar la conexión, sin puntuar a nadie.",
              },
              {
                q: "¿Qué datos se procesan?",
                a: "Señales de voz y biométricas opcionales para estimar estados emocionales. Todo es local o encriptado; tú decides qué activar.",
              },
              {
                q: "¿Es un reemplazo de terapia?",
                a: "No. Es una herramienta de comunicación. Para terapia, recomendamos profesionales de la salud mental.",
              },
              {
                q: "¿Cómo se integra en la estrategia transmedia?",
                a: "Incluye instalación pública, podcast y experiencia inmersiva; cada pieza remite a las otras con QR y relatos compartidos.",
              },
            ].map((item, i) => (
              <details key={i} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-sm">
                <summary className="cursor-pointer list-none font-medium text-slate-900">{item.q}</summary>
                <p className="mt-2 text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <Logo />
              <span className="text-sm font-medium">Human Sync</span>
              <span className="text-xs text-slate-500">© 2070</span>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <a href="#" className="text-slate-600 hover:text-slate-900">Privacidad</a>
              <a href="#" className="text-slate-600 hover:text-slate-900">Términos</a>
              <a href="#" className="text-slate-600 hover:text-slate-900">Contacto</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
