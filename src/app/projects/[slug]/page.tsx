import type { Metadata } from 'next';
import { getLocalizedProjectBySlug } from '@/data/i18n';
import { notFound } from 'next/navigation';
import { ProjectDetailContent } from '@/components/projects/ProjectDetailContent';
import { projectsData } from '@/data/portfolio.data';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.metadata.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getLocalizedProjectBySlug(slug, 'es');

  if (!project) {
    return { title: 'Proyecto no encontrado' };
  }

  return {
    title: project.cardPreview.title,
    description: project.cardPreview.executiveSummary,
    openGraph: {
      title: project.cardPreview.title,
      description: project.cardPreview.executiveSummary,
      images: [
        {
          url: project.cardPreview.imageUrl ?? '/images/og-cover.png',
          width: 1200,
          height: 630,
          alt: project.cardPreview.imageAlt ?? project.cardPreview.title,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getLocalizedProjectBySlug(slug, 'es');

  if (!project) {
    notFound();
  }

  return <ProjectDetailContent slug={project.metadata.slug} />;
}
