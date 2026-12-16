import type { APIRoute } from "astro";
import { articlePath, publishedArticles } from "../data/articles";
import { SITE, AREAS, TEAM, LOCALITIES } from "../data/site";

export const prerender = true;

export const GET: APIRoute = () => {
  const localities = new Intl.ListFormat("ro").format(LOCALITIES);
  const lawyers = TEAM.map((person) => {
    const areas = AREAS.filter((area) => !person.excludeAreas?.includes(area.slug));
    const practice = areas.map((area) => area.title).join(", ");
    return `- [${person.name}](${SITE.url}/despre-noi#${person.slug}): ${person.phone}. Domenii de practică: ${practice}.`;
  });

  const articles = publishedArticles.map((article) => {
    const author = TEAM.find((person) => person.slug === article.authorSlug);
    const byline = author ? ` Autor: ${author.name}.` : "";
    return `- [${article.title}](${SITE.url}${articlePath(article)}): ${article.summary}${byline}`;
  });

  const body = `# ${SITE.name} – ${SITE.firm}

> ${SITE.tagline} pentru clienții din ${localities}, județul Iași.

${SITE.officeHarlau} Consultațiile se pot desfășura și online.
Program: ${SITE.hours}. Email: ${SITE.email}.

## Avocați și domenii de practică

${lawyers.join("\n")}

## Servicii juridice

${AREAS.map((area) => `- [${area.title}](${SITE.url}/${area.slug}): ${area.short}`).join("\n")}

## Articole juridice

${articles.join("\n")}

## Pagini principale

- [Acasă](${SITE.url}/)
- [Servicii](${SITE.url}/servicii)
- [Articole](${SITE.url}/articole)
- [Despre noi](${SITE.url}/despre-noi)
- [Contact și solicitări de programare](${SITE.url}/contact)

## Informații legale

- [Politica de confidențialitate](${SITE.url}/politica-de-confidentialitate)
- [Termeni și condiții](${SITE.url}/termeni-si-conditii)
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
