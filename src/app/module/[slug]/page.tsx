import { ModulePageShell } from "@/components/ModulePageShell";
import { modules, moduleIconMap } from "@/data/modules";
import { GettingStartedContent } from "@/content/getting-started";
import { SelectorsContent } from "@/content/selectors";
import { StylingContent } from "@/content/styling";
import { LayoutContent } from "@/content/layout";
import { ComponentsContent } from "@/content/components";
import { EffectsContent } from "@/content/effects";
import { ModernCSSContent } from "@/content/modern-css";
import { ProjectsContent } from "@/content/projects";

const contentMap: Record<string, React.FC> = {
  "getting-started": GettingStartedContent,
  selectors: SelectorsContent,
  styling: StylingContent,
  layout: LayoutContent,
  components: ComponentsContent,
  effects: EffectsContent,
  "modern-css": ModernCSSContent,
  projects: ProjectsContent,
};

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return params.then(({ slug }) => {
    const mod = modules.find((m) => m.slug === slug);
    return {
      title: mod
        ? `${mod.title} — CodeCraft`
        : "CodeCraft",
      description: mod?.description,
    };
  });
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <ModulePageShell
      slug={slug}
      modules={modules}
      iconMap={moduleIconMap}
      contentMap={contentMap}
      basePath="/module"
    />
  );
}
