import type { ProjectSlug } from '@/data/portfolio.data';
import type { Locale } from '@/lib/locale';

interface ProjectPlateProps {
  slug: ProjectSlug;
  title: string;
  locale?: Locale;
}

export function ProjectPlate({ slug, title, locale = 'es' }: ProjectPlateProps) {
  const isEn = locale === 'en';
  const ariaLabel = isEn
    ? `${title} — system architecture diagram`
    : `${title} — diagrama de arquitectura del sistema`;

  if (slug === 'codescribe-ai') {
    return (
      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label={ariaLabel}
        className="h-full w-full object-cover"
      >
        <defs>
          <marker
            id="arrow-cs-light"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#f0eedf" />
          </marker>
          <marker
            id="arrow-cs-copper"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 9 5 L 1 9 z" fill="#e46f48" />
          </marker>
        </defs>
        <rect width="640" height="400" fill="#171918" />
        <rect
          x="24"
          y="24"
          width="592"
          height="352"
          rx="20"
          fill="#171918"
          stroke="#f0eedf"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        <rect x="46" y="44" width="276" height="28" rx="14" fill="#dfee97" />
        <text
          x="184"
          y="62"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#171918"
        >
          CODESCRIBE AI · LANGGRAPH &amp; BULLMQ
        </text>

        <rect x="46" y="106" width="238" height="96" rx="14" fill="#f7f5ea" />
        <text x="64" y="136" fontSize="15" fontWeight="700" fill="#171918">
          NestJS + BullMQ
        </text>
        <text x="64" y="158" fontSize="12.5" fill="#171918" fillOpacity="0.8">
          {isEn ? 'OAuth GETDEL · Redis Quotas' : 'OAuth GETDEL · Cuotas Redis'}
        </text>
        <text x="64" y="178" fontSize="12" fontWeight="600" fill="#bd431f">
          {isEn ? 'Bearer-auth SSE Streaming' : 'Streaming SSE autenticado'}
        </text>

        <rect x="356" y="106" width="238" height="96" rx="14" fill="#e46f48" />
        <text x="374" y="136" fontSize="15" fontWeight="700" fill="#171918">
          LangGraph Map-Reduce
        </text>
        <text x="374" y="158" fontSize="12.5" fill="#171918">
          {isEn ? 'Git Trees API · Secret Filter' : 'Git Trees API · Filtro secretos'}
        </text>
        <text x="374" y="178" fontSize="12" fontWeight="700" fill="#171918">
          {isEn ? 'Parallel via Send()' : 'Paralelo vía Send()'}
        </text>

        <rect x="356" y="248" width="238" height="98" rx="14" fill="#f0eedf" />
        <text x="374" y="278" fontSize="14.5" fontWeight="700" fill="#171918">
          FastAPI + Google Gemini
        </text>
        <text x="374" y="299" fontSize="13.5" fontWeight="700" fill="#bd431f">
          {isEn ? 'Self-validation + Sanitizer' : 'Autovalidación + Sanitizador'}
        </text>
        <text x="374" y="322" fontSize="12" fill="#171918" fillOpacity="0.8">
          {isEn ? '4-layer Anti-XSS Defense' : 'Defensa anti-XSS en 4 capas'}
        </text>

        <rect x="46" y="248" width="238" height="98" rx="14" fill="#dfee97" />
        <text x="64" y="278" fontSize="15" fontWeight="700" fill="#171918">
          Mermaid + Notion API
        </text>
        <text x="64" y="300" fontSize="12.5" fill="#171918">
          {isEn ? 'DOMPurify · Strict CSP' : 'DOMPurify · CSP estricta'}
        </text>
        <text x="64" y="322" fontSize="12" fontWeight="700" fill="#9a3416">
          {isEn ? '235+ Automated Tests' : '235+ Tests automatizados'}
        </text>

        <path
          d="M 284 154 L 350 154"
          fill="none"
          stroke="#f0eedf"
          strokeWidth="2.4"
          markerEnd="url(#arrow-cs-light)"
        />
        <path
          d="M 475 202 L 475 242"
          fill="none"
          stroke="#e46f48"
          strokeWidth="2.4"
          markerEnd="url(#arrow-cs-copper)"
        />
        <path
          d="M 356 297 L 290 297"
          fill="none"
          stroke="#f0eedf"
          strokeWidth="2.4"
          markerEnd="url(#arrow-cs-light)"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label={ariaLabel}
      className="h-full w-full object-cover"
    >
      <defs>
        <marker
          id="arrow-md-dark"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#171918" />
        </marker>
        <marker
          id="arrow-md-copper"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#bd431f" />
        </marker>
      </defs>
      <rect width="640" height="400" fill="#f0eedf" />
      <rect
        x="24"
        y="24"
        width="592"
        height="352"
        rx="20"
        fill="#f7f5ea"
        stroke="#171918"
        strokeOpacity="0.16"
        strokeWidth="1.5"
      />
      <rect
        x="48"
        y="44"
        width="256"
        height="28"
        rx="14"
        fill="#dfee97"
        stroke="#171918"
        strokeOpacity="0.2"
      />
      <text
        x="176"
        y="62"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#171918"
      >
        {isEn ? 'MEDORA · CLINICAL ARCHITECTURE' : 'MEDORA · ARQUITECTURA CLÍNICA'}
      </text>

      <rect
        x="48"
        y="146"
        width="148"
        height="108"
        rx="14"
        fill="#f0eedf"
        stroke="#171918"
        strokeWidth="1.5"
      />
      <circle cx="68" cy="172" r="5" fill="#bd431f" />
      <text x="80" y="176" fontSize="14" fontWeight="700" fill="#171918">
        Next.js PWA
      </text>
      <text x="64" y="200" fontSize="12" fill="#171918" fillOpacity="0.78">
        {isEn ? 'Live SSE schedule' : 'Agenda SSE en vivo'}
      </text>
      <text x="64" y="218" fontSize="12" fill="#171918" fillOpacity="0.78">
        {isEn ? 'Mobile camera · SOAP' : 'Cámara móvil · SOAP'}
      </text>

      <rect x="234" y="146" width="150" height="108" rx="14" fill="#171918" />
      <text x="250" y="176" fontSize="14" fontWeight="700" fill="#f0eedf">
        NestJS Gateway
      </text>
      <text x="250" y="200" fontSize="12" fill="#dfee97">
        .ics · Svix Webhooks
      </text>
      <text x="250" y="220" fontSize="12" fill="#f0eedf" fillOpacity="0.82">
        WhatsApp + Web Push
      </text>

      <rect x="424" y="88" width="168" height="90" rx="14" fill="#bd431f" />
      <text x="440" y="118" fontSize="14" fontWeight="700" fill="#f7f5ea">
        Cloudflare R2 / S3
      </text>
      <text x="440" y="138" fontSize="12.5" fontWeight="500" fill="#f7f5ea">
        Presigned PUT URLs
      </text>
      <text x="440" y="158" fontSize="11.5" fill="#f7f5ea" fillOpacity="0.92">
        {isEn ? 'Zero-proxy uploads' : 'Estudios sin proxy'}
      </text>

      <rect
        x="424"
        y="222"
        width="168"
        height="106"
        rx="14"
        fill="#171918"
        stroke="#bd431f"
        strokeWidth="2"
      />
      <rect x="440" y="236" width="110" height="20" rx="10" fill="#dfee97" />
      <text
        x="495"
        y="250"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="#171918"
      >
        {isEn ? 'READ-ONLY DB' : 'SOLO LECTURA DB'}
      </text>
      <text x="440" y="278" fontSize="15" fontWeight="700" fill="#f0eedf">
        CORA AI
      </text>
      <text x="440" y="299" fontSize="12" fontWeight="500" fill="#e46f48">
        FastAPI + Gemini
      </text>

      <path
        d="M 196 200 L 228 200"
        fill="none"
        stroke="#171918"
        strokeWidth="2.2"
        markerEnd="url(#arrow-md-dark)"
      />
      <path
        d="M 384 182 L 404 182 L 404 132 L 418 132"
        fill="none"
        stroke="#bd431f"
        strokeWidth="2.2"
        markerEnd="url(#arrow-md-copper)"
      />
      <path
        d="M 384 218 L 404 218 L 404 275 L 418 275"
        fill="none"
        stroke="#171918"
        strokeWidth="2.2"
        markerEnd="url(#arrow-md-dark)"
      />
    </svg>
  );
}
