'use client';

import { useEffect, useId, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { Locale } from '@/lib/locale';
import styles from './CodeScribeArchitecture.module.css';

const COPY = {
  es: {
    title: 'De un repositorio a una guía técnica',
    short: 'El análisis corre en segundo plano',
    queue: 'Cola asíncrona', watch: 'Ver recorrido', pause: 'Pausar', resume: 'Continuar',
    again: 'Volver a ver', next: 'Siguiente paso', reset: 'Mostrar todo', label: 'Etapas del recorrido',
    legend: 'Trabajo y resultado', progress: 'Progreso por eventos (SSE)', help: 'Leer el recorrido sin el gráfico',
    idle: 'El gráfico completo está visible. Podés ver el recorrido o elegir una etapa.',
    stages: [
      ['Envío', 'React recibe la URL pública de GitHub y la envía a la API.'],
      ['Cola y progreso', 'NestJS pone el trabajo en BullMQ. React recibe eventos de progreso sin esperar el análisis completo.'],
      ['Decisión de análisis', 'FastAPI y LangGraph seleccionan archivos relevantes. Según el alcance, sintetizan en una pasada o analizan bloques en paralelo y reúnen los resultados.'],
      ['Resultado', 'El motor valida la estructura, el backend guarda la guía y React la muestra con los diagramas Mermaid.'],
    ],
    lanes: ['01 · INTERFAZ','02 · API Y COLA','03 · MOTOR DE IA'],
    nodes: [
      ['Envía el repositorio','URL pública de GitHub'],
      ['Encola el trabajo','Procesa en segundo plano'],
      ['Selecciona archivos','Prepara el contexto del modelo'],
      ['Síntesis directa','Una pasada'],
      ['Análisis en paralelo','Bloques + síntesis'],
      ['Valida el documento','Comprueba la estructura'],
      ['Guarda el resultado','Guía disponible'],
      ['Muestra la guía','Documentación + Mermaid'],
    ],
    decision: ['¿Hace falta dividir el análisis?', 'Según el alcance del repositorio'],
    split: ['NO','SÍ'],
  },
  en: {
    title: 'From a repository to a technical guide',
    short: 'Analysis runs in the background',
    queue: 'Async queue', watch: 'Play walkthrough', pause: 'Pause', resume: 'Resume',
    again: 'Replay', next: 'Next step', reset: 'Show all', label: 'Walkthrough steps',
    legend: 'Job and result flow', progress: 'Progress events (SSE)', help: 'Read the walkthrough without the diagram',
    idle: 'The full diagram is visible. Play the walkthrough or select a step.',
    stages: [
      ['Submission', 'React submits the public GitHub URL to the API.'],
      ['Queue and progress', 'NestJS queues the job in BullMQ. React receives progress events without waiting for analysis to finish.'],
      ['Analysis decision', 'FastAPI and LangGraph select relevant files. Depending on scope, they synthesize directly or analyse chunks in parallel and combine the results.'],
      ['Output', 'The engine validates the structure, the backend stores the guide, and React displays it alongside Mermaid diagrams.'],
    ],
    lanes: ['01 · INTERFACE','02 · API & QUEUE','03 · AI ENGINE'],
    nodes: [
      ['Submit repository','Public GitHub URL'],
      ['Queue the job','Runs it in the background'],
      ['Select relevant files','Prepare context for the model'],
      ['Direct synthesis','One pass'],
      ['Parallel analysis','Chunks + synthesis'],
      ['Validate the guide','Check the output structure'],
      ['Store the result','Guide is ready'],
      ['Show the guide','Documentation + Mermaid'],
    ],
    decision: ['Does analysis need splitting?', 'Based on repository scope'],
    split: ['NO','YES'],
  },
} as const;

const LAST = 4;

export function CodeScribeCard({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  return (
    <div data-project-flow="codescribe-ai" data-architecture-card="codescribe-ai" className="flex min-h-36 flex-col justify-center gap-3 bg-surface-alt px-5 py-6">
      <p className="font-display text-lg font-semibold leading-tight text-ink">{copy.short}</p>
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-ink">
        <span className="rounded-lg border border-line bg-surface px-2.5 py-1.5">React</span>
        <ArrowRight aria-hidden="true" className="size-3 text-copper-ink" />
        <span className="rounded-lg border border-copper-ink bg-surface px-2.5 py-1.5 text-copper-ink">{copy.queue}</span>
        <ArrowRight aria-hidden="true" className="size-3 text-copper-ink" />
        <span className="rounded-lg border border-line bg-surface px-2.5 py-1.5">LangGraph</span>
      </div>
    </div>
  );
}

export function CodeScribeArchitecture({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const id = useId();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (!playing || step >= LAST) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === LAST) setPlaying(false);
    }, 2100);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  function play() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setManual(true);
      setPlaying(false);
      setStep((current) => current >= LAST ? 1 : current + 1);
    } else if (playing) {
      setPlaying(false);
    } else {
      setManual(false);
      if (step === 0 || step === LAST) setStep(1);
      setPlaying(true);
    }
  }

  const control = playing ? copy.pause : step === LAST ? copy.again :
    step > 0 ? (manual ? copy.next : copy.resume) : copy.watch;
  const highlight = (n: number) => step === n ? styles.active : '';

  function node(x: number, y: number, w: number, i: number, phase: number, tint = '') {
    const [title, detail] = copy.nodes[i] ?? copy.nodes[0];
    return <g className={highlight(phase)}><rect x={x} y={y} width={w} height="58" rx="12" className={`${styles.node} ${tint}`}/><text x={x + 13} y={y + 24} className={styles.nodeText}>{title}</text><text x={x + 13} y={y + 44} className={styles.detail}>{detail}</text></g>;
  }

  function line(d: string, phase: number, signal = false, arrow = true) {
    return <path d={d} className={`${signal ? styles.signal : styles.flow} ${highlight(phase)}`} markerEnd={arrow ? `url(#${id}-${step === phase ? 'active' : signal ? 'signal' : 'flow'})` : undefined} />;
  }

  return (
    <div data-project-flow="codescribe-ai" data-architecture-tour="codescribe-ai" data-tour-step={step} className={styles.root}>
      <header className={styles.header}>
        <div><p className={styles.eyebrow}>React · NestJS · LangGraph</p><h2 className={styles.title}>{copy.title}</h2></div>
        <div role="group" aria-label={copy.label} className={styles.controls}>
          <button type="button" onClick={play} className={styles.primary}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}{control}
          </button>
          {step > 0 && <button type="button" onClick={() => {setPlaying(false);setManual(false);setStep(0);}} className={styles.secondary}><RotateCcw size={14} aria-hidden="true" />{copy.reset}</button>}
        </div>
      </header>
      <svg viewBox="0 0 1000 512" role="img" aria-labelledby={`${id}-title ${id}-desc`} className={styles.desktop}>
        <title id={`${id}-title`}>{copy.title}</title>
        <desc id={`${id}-desc`}>{copy.stages.map(([, description]) => description).join(' ')}</desc>
        <defs>
          {(['flow','signal','active'] as const).map((kind) => <marker key={kind} id={`${id}-${kind}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 9 5 L 0 10 z" fill={kind === 'active' ? 'var(--copper-ink)' : 'var(--mute)'} /></marker>)}
        </defs>
        {[[18,253,'React'],[294,242,'NestJS + BullMQ'],[559,422,'FastAPI + LangGraph']].map(([x,w,stack],index) => (
          <g key={stack}><rect x={x} y="14" width={w} height="480" rx="16" className={styles.lane}/><text x={Number(x)+20} y="43" className={styles.index}>{copy.lanes[index]}</text><text x={Number(x)+20} y="70" className={styles.stack}>{stack}</text><path d={`M ${Number(x)+20} 83 h ${Number(w)-40}`} className={styles.divider}/></g>
        ))}
        {line('M251 130 H310',1)}
        {line('M515 130 H573',2)}
        {line('M317 148 H283 V207 H147 V165',2,true)}
        <text x="44" y="229" className={styles.detail}>{copy.progress}</text>
        {line('M769 160 V192',3)}
        {line('M709 257 V283 H671 V306',3)}
        {line('M831 257 V283 H865 V306',3)}
        <text x="677" y="298" className={styles.index}>{copy.split[0]}</text>
        <text x="879" y="298" className={styles.index}>{copy.split[1]}</text>
        {line('M671 368 V390 H769',4,false,false)}
        {line('M865 368 V390 H769 V410',4)}
        {line('M579 445 H521',4)}
        {line('M316 445 H258',4)}
        {node(40,101,211,0,1)}
        {node(316,101,199,1,2)}
        {node(579,101,379,2,3)}
        <g className={highlight(3)}>
          <path d="M769 193 L930 232 L769 271 L608 232 Z" className={`${styles.node} ${styles.branch}`} />
          <text x="769" y="230" textAnchor="middle" className={styles.nodeText}>{copy.decision[0]}</text><text x="769" y="248" textAnchor="middle" className={styles.detail}>{copy.decision[1]}</text>
        </g>
        {node(579,310,184,3,3)}
        {node(778,310,180,4,3)}
        {node(579,415,379,5,4,styles.output)}
        {node(316,415,199,6,4,styles.output)}
        {node(40,415,211,7,4,styles.output)}
      </svg>
      <ol className={styles.mobile} data-mobile-lanes>
        {copy.stages.map(([label,description],index) => (
          <li key={label} className={highlight(index+1)} aria-current={step===index+1 ? 'step' : undefined}>
            <p className={styles.eyebrow}>{['React','NestJS + BullMQ','FastAPI + LangGraph','FastAPI → NestJS → React'][index]}</p>
            <h3>{label}</h3><p>{description}</p>
            {index===2 && <ul className={styles.branches}><li><strong>{copy.split[0]}</strong> · {copy.nodes[3][0]}</li><li><strong>{copy.split[1]}</strong> · {copy.nodes[4][0]}</li></ul>}
          </li>
        ))}
      </ol>
      <div className={styles.legend}><span><i />{copy.legend}</span><span><i className={styles.dashed} />{copy.progress}</span></div>
      <div className={styles.footer}>
        <div className={styles.steps} role="group" aria-label={copy.label}>
          {copy.stages.map(([label], index) => <button key={label} type="button" className={styles.secondary} aria-label={`${index+1}. ${label}`} aria-pressed={step===index+1} onClick={() => {setPlaying(false);setManual(true);setStep(index+1);}}>{index+1}</button>)}
        </div>
        <p aria-live="polite" className={styles.status}>{step>0 ? copy.stages[step-1]?.[1] : copy.idle}</p>
      </div>
      <details className={styles.transcript}><summary>{copy.help}</summary><ol>{copy.stages.map(([label,description])=><li key={label}><strong>{label}:</strong> {description}</li>)}</ol></details>
    </div>
  );
}
