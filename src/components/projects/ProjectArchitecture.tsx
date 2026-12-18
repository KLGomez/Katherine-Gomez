'use client';

import { useEffect, useId, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { Locale } from '@/lib/locale';
import { projectArchitecture, type ArchitectureSlug } from '@/data/project-architecture';
import styles from './CodeScribeArchitecture.module.css';

type Props = { slug: ArchitectureSlug; locale: Locale };
const text = {
  es: {
    eyebrow: 'Arquitectura del proyecto', play: 'Ver recorrido', pause: 'Pausar',
    resume: 'Continuar', replay: 'Volver a ver', next: 'Siguiente paso', reset: 'Mostrar todo',
    stages: 'Etapas del recorrido', help: 'Leer el recorrido sin el gráfico',
    idle: 'Elegí una etapa o iniciá el recorrido. El gráfico completo se puede leer sin animación.',
  },
  en: {
    eyebrow: 'Project architecture', play: 'Play walkthrough', pause: 'Pause',
    resume: 'Resume', replay: 'Replay', next: 'Next step', reset: 'Show all',
    stages: 'Walkthrough steps', help: 'Read the walkthrough without the diagram',
    idle: 'Choose a step or start the walkthrough. The full diagram is readable without animation.',
  },
} as const;

const lanes = [[18,253],[294,272],[590,392]] as const;

export function ArchitectureCard({ slug, locale }: Props) {
  const caseData = projectArchitecture[slug];
  const index = locale === 'en' ? 1 : 0;
  return (
    <div data-project-flow={slug} data-architecture-card={slug} className="flex min-h-36 flex-col justify-center gap-3 bg-surface-alt px-5 py-6">
      <p className="font-display text-lg font-semibold leading-tight text-ink">{caseData.takeaway[index]}</p>
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-ink">
        {caseData.card.map((label, position) => (
          <span key={label[0]} className="inline-flex items-center gap-2">
            {position > 0 && <ArrowRight aria-hidden="true" className="size-3 text-copper-ink" />}
            <span className={`rounded-lg border bg-surface px-2.5 py-1.5 ${position === 1 ? 'border-copper-ink text-copper-ink' : 'border-line'}`}>{label[index]}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectArchitecture({ slug, locale }: Props) {
  const id = useId();
  const graph = projectArchitecture[slug];
  const i = locale === 'en' ? 1 : 0;
  const ui = text[locale];
  const phases = graph.phases;
  const last = phases.length;
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (!running || step >= last) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === last) setRunning(false);
    }, 2100);
    return () => window.clearTimeout(timer);
  }, [last, running, step]);

  function toggleTour() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setManual(true);
      setRunning(false);
      setStep((current) => current >= last ? 1 : current + 1);
    } else if (running) {
      setRunning(false);
    } else {
      setManual(false);
      if (step === 0 || step === last) setStep(1);
      setRunning(true);
    }
  }

  const control = running ? ui.pause : step === last ? ui.replay :
    step > 0 ? (manual ? ui.next : ui.resume) : ui.play;
  const active = (phase: number) => phase === step ? styles.active : '';

  return (
    <div data-project-flow={slug} data-architecture-tour={slug} data-tour-step={step} className={styles.root}>
      <header className={styles.header}>
        <div><p className={styles.eyebrow}>{ui.eyebrow}</p><h2 className={styles.title}>{graph.title[i]}</h2></div>
        <div role="group" aria-label={ui.stages} className={styles.controls}>
          <button type="button" onClick={toggleTour} className={styles.primary}>
            {running ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}{control}
          </button>
          {step > 0 && <button type="button" className={styles.secondary} onClick={() => {setRunning(false);setManual(false);setStep(0);}}>
            <RotateCcw size={14} aria-hidden="true" />{ui.reset}
          </button>}
        </div>
      </header>
      <svg viewBox="0 0 1000 510" role="img" aria-labelledby={`${id}-title ${id}-desc`} className={styles.desktop}>
        <title id={`${id}-title`}>{graph.title[i]}</title>
        <desc id={`${id}-desc`}>{phases.map(([, description])=>description[i]).join(' ')}</desc>
        <defs>
          {(['flow','active'] as const).map((kind) => <marker key={kind} id={`${id}-${kind}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 9 5 L 0 10 z" fill={kind === 'active' ? 'var(--copper-ink)' : 'var(--mute)'} /></marker>)}
        </defs>
        {lanes.map(([x,w],n) => (
          <g key={x}><rect x={x} y="14" width={w} height="480" rx="16" className={styles.lane}/><text x={x+20} y="48" className={styles.stack}>{graph.lanes[n]?.[i]}</text><path d={`M ${x+20} 67 h ${w-40}`} className={styles.divider}/></g>
        ))}
        {graph.edges.map(([path,phase,join]) => (
          <path key={path} d={path} className={`${styles.flow} ${active(phase)}`} markerEnd={join ? undefined : `url(#${id}-${step===phase ? 'active' : 'flow'})`} />
        ))}
        {graph.labels?.map(([x,y,label]) => <text key={`${x}-${y}`} x={x} y={y} className={styles.index}>{label[i]}</text>)}
        {graph.nodes.map(([x,y,w,phase,title,subtitle,shape]) => (
          <g key={`${x}-${y}`} data-architecture-node className={active(phase)}>
            <rect x={x} y={y} width={w} height="58" rx="12" className={`${styles.node} ${shape === 'decision' ? styles.branch : shape === 'output' ? styles.output : ''}`}/>
            <text x={x+13} y={y+24} className={styles.nodeText}>{title[i]}</text>
            <text x={x+13} y={y+44} className={styles.detail}>{subtitle[i]}</text>
          </g>
        ))}
      </svg>
      <ol className={styles.mobile} data-mobile-lanes>
        {phases.map(([label,description],index) => (
          <li key={label[0]} className={active(index+1)} aria-current={step===index+1 ? 'step' : undefined}>
            <p className={styles.eyebrow}>{String(index+1).padStart(2,'0')}</p>
            <h3>{label[i]}</h3><p>{description[i]}</p>
          </li>
        ))}
      </ol>
      <div className={styles.footer}>
        <div className={styles.steps} role="group" aria-label={ui.stages}>
          {phases.map(([label], index) => <button key={label[0]} type="button" className={styles.secondary} aria-label={`${index+1}. ${label[i]}`} aria-pressed={step===index+1} onClick={() => {setRunning(false);setManual(true);setStep(index+1);}}>{index+1}</button>)}
        </div>
        <p aria-live="polite" className={styles.status}>{step>0 ? phases[step-1]?.[1][i] : ui.idle}</p>
      </div>
      <details className={styles.transcript}><summary>{ui.help}</summary><ol>{phases.map(([label,description])=><li key={label[0]}><strong>{label[i]}:</strong> {description[i]}</li>)}</ol></details>
    </div>
  );
}
