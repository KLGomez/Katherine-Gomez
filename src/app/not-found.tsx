import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="py-24">
      <div className="mx-auto flex max-w-[640px] flex-col items-start gap-5 px-5 sm:px-8">
        <span className="rounded-full border border-line bg-surface px-3.5 py-1 text-xs font-semibold text-copper-ink uppercase">
          404 · Ruta no encontrada
        </span>
        <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          Este proyecto o sección no existe.
        </h1>
        <p className="text-base text-mute">
          Volvé al inicio para explorar los casos de estudio o ponerte en contacto.
        </p>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-btn-bg px-6 text-sm font-medium text-btn-ink transition-colors hover:bg-copper-hover hover:text-[#f7f5ea]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver al inicio</span>
        </Link>
      </div>
    </section>
  );
}
