import Link from 'next/link';
import { BookOpen, Code2, PenTool, Puzzle, Clock, Trophy, ChevronRight, AlertCircle } from 'lucide-react';

const categories = [
  {
    icon: BookOpen,
    label: 'Teoría',
    count: 10,
    color: 'text-gh-blue',
    bg: 'bg-gh-blue/10',
    border: 'border-gh-blue/30',
    desc: 'Conceptos de Spring Boot, JPA, Security y configuración',
  },
  {
    icon: Code2,
    label: 'Corrección de Código',
    count: 5,
    color: 'text-gh-orange',
    bg: 'bg-gh-orange/10',
    border: 'border-gh-orange/30',
    desc: 'Identifica y explica el bug en fragmentos reales de código',
  },
  {
    icon: PenTool,
    label: 'Escritura de Código',
    count: 3,
    color: 'text-gh-purple',
    bg: 'bg-gh-purple/10',
    border: 'border-gh-purple/30',
    desc: 'Implementa controllers, services y repositories desde cero',
  },
  {
    icon: Puzzle,
    label: 'Patrones de Diseño',
    count: 2,
    color: 'text-gh-green',
    bg: 'bg-gh-green/10',
    border: 'border-gh-green/30',
    desc: 'Identifica y analiza patrones aplicados en Spring Boot',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      {/* Header */}
      <div className="text-center mb-12 max-w-2xl">
        <div className="inline-flex items-center gap-2 bg-gh-card border border-gh-border rounded-full px-4 py-1.5 text-xs text-gh-muted mb-6">
          <span className="w-2 h-2 rounded-full bg-gh-green animate-pulse" />
          Nivel Senior · Java &amp; Spring Boot
        </div>
        <h1 className="text-4xl font-bold text-gh-text mb-4 leading-tight">
          Prueba Técnica
        </h1>
        <p className="text-gh-muted text-lg leading-relaxed">
          Evalúa tu dominio de Java, Spring Boot, JPA y patrones de diseño
          con <span className="text-gh-text">20 preguntas</span> cuidadosamente seleccionadas
          para un perfil senior.
        </p>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-8 mb-10 text-sm text-gh-muted">
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-gh-blue" />
          <span>Sin límite de tiempo</span>
        </div>
        <div className="flex items-center gap-2">
          <Trophy size={16} className="text-gh-yellow" />
          <span>17 pts auto-calificados</span>
        </div>
        <div className="flex items-center gap-2">
          <BookOpen size={16} className="text-gh-green" />
          <span>20 preguntas</span>
        </div>
      </div>

      {/* Category cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 w-full max-w-2xl">
        {categories.map(({ icon: Icon, label, count, color, bg, border, desc }) => (
          <div
            key={label}
            className={`rounded-lg border ${border} ${bg} p-5 flex gap-4 items-start`}
          >
            <div className={`mt-0.5 ${color}`}>
              <Icon size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`font-semibold text-sm ${color}`}>{label}</span>
                <span className="text-xs text-gh-muted bg-gh-bg border border-gh-border rounded-full px-2 py-0.5">
                  {count} {count === 1 ? 'pregunta' : 'preguntas'}
                </span>
              </div>
              <p className="text-xs text-gh-muted leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-3 bg-gh-card border border-gh-border rounded-lg p-4 mb-8 max-w-2xl w-full text-sm text-gh-muted">
        <AlertCircle size={16} className="text-gh-orange mt-0.5 shrink-0" />
        <p>
          Las respuestas correctas <strong className="text-gh-text">están ocultas</strong> durante
          el examen. Se revelarán junto con tu puntaje al enviar. Las preguntas de escritura de código
          se califican manualmente — se mostrará la solución de referencia.
        </p>
      </div>

      {/* CTA */}
      <Link
        href="/exam"
        className="inline-flex items-center gap-2 bg-gh-blue hover:bg-gh-blue/90 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-base"
      >
        Iniciar Examen
        <ChevronRight size={18} />
      </Link>
    </main>
  );
}
