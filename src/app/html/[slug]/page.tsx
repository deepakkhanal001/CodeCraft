import { ModulePageShell } from "@/components/ModulePageShell";
import { htmlModules, htmlIconMap } from "@/data/html-modules";
import { HtmlBasicsContent } from "@/content/html/basics";
import { HtmlTextContent } from "@/content/html/text";
import { HtmlLinksMediaContent } from "@/content/html/links-media";
import { HtmlListsTablesContent } from "@/content/html/lists-tables";
import { HtmlFormsContent } from "@/content/html/forms";
import { HtmlSemanticContent } from "@/content/html/semantic";
import { HtmlAdvancedContent } from "@/content/html/advanced";
import { HtmlProjectsContent } from "@/content/html/projects";

const contentMap: Record<string, React.FC> = {
  "html-basics": HtmlBasicsContent,
  "text-content": HtmlTextContent,
  "links-media": HtmlLinksMediaContent,
  "lists-tables": HtmlListsTablesContent,
  forms: HtmlFormsContent,
  "semantic-html": HtmlSemanticContent,
  "advanced-html": HtmlAdvancedContent,
  "html-projects": HtmlProjectsContent,
};

export function generateStaticParams() {
  return htmlModules.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return params.then(({ slug }) => {
    const mod = htmlModules.find((m) => m.slug === slug);
    return {
      title: mod
        ? `${mod.title} — CodeCraft`
        : "CodeCraft",
      description: mod?.description,
    };
  });
}

export default async function HtmlModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <ModulePageShell
      slug={slug}
      modules={htmlModules}
      iconMap={htmlIconMap}
      contentMap={contentMap}
      basePath="/html"
    />
  );
}
