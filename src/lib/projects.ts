import { getCollection, type CollectionEntry } from 'astro:content';
import { sectionIds, type Section } from './sections';
import { isLocale } from '../i18n/utils';
import { locales, type Locale } from '../i18n/ui';
import { assertHiddenModelCard, assertHiddenNotes, assertMatchingMedia } from './showcase-media';

export type { Section };
/** Home-page section order: Build first, then Strategy, then Toolkit. */
export const sections: readonly Section[] = sectionIds;

/** A collection entry plus the locale and slug derived from its id ("en/amwaj"). */
export type Project = CollectionEntry<'projects'> & { locale: Locale; slug: string };

function parseId(id: string): { locale: Locale; slug: string } {
  const [locale, ...rest] = id.split('/');
  const slug = rest.join('/');
  if (!isLocale(locale) || !slug) {
    throw new Error(
      `Project "${id}" must live at src/content/projects/<${locales.join('|')}>/<slug>.mdx`,
    );
  }
  return { locale, slug };
}

let cache: Promise<Project[]> | undefined;

/** Loads every project once, derives locale/slug, and checks both languages exist for each slug. */
function loadAll(): Promise<Project[]> {
  cache ??= (async () => {
    const entries = await getCollection('projects');
    const all = entries.map((entry): Project => ({ ...entry, ...parseId(entry.id) }));
    const bySlug = new Map<string, Set<Locale>>();
    for (const p of all) bySlug.set(p.slug, (bySlug.get(p.slug) ?? new Set()).add(p.locale));
    for (const [slug, have] of bySlug) {
      const missing = locales.filter((l) => !have.has(l));
      if (missing.length) {
        throw new Error(`Project "${slug}" has no ${missing.join(', ')} version; add src/content/projects/<locale>/${slug}.mdx`);
      }
      const pair = all.filter((p) => p.slug === slug);
      assertMatchingMedia(slug, pair.map((p) => p.data.showcase?.media));
      for (const field of ['notes', 'artifact'] as const) {
        const present = pair.filter((p) => p.data[field] !== undefined);
        if (present.length && present.length !== pair.length) {
          throw new Error(`Project "${slug}" must supply "${field}" in both languages or neither.`);
        }
      }
      if (new Set(pair.map((p) => p.data.artifact?.kind)).size > 1) {
        throw new Error(`Project "${slug}" must use the same artifact kind in both languages.`);
      }
      // The model card's stamp reads the dashboard's dataKind: no dashboard, no card.
      if (pair.some((p) => p.data.artifact?.kind === 'modelcard' && p.data.showcase?.media?.kind !== 'dashboard')) {
        throw new Error(`Project "${slug}" uses a modelcard artifact, which needs showcase.media of kind "dashboard".`);
      }
      for (const p of pair) {
        assertHiddenNotes(p.id, p.data.showcase?.media, p.data.notes);
        const card = p.data.artifact;
        if (card?.kind === 'modelcard') {
          assertHiddenModelCard(slug, p.data.showcase?.media, [card.ariaLabel, card.model, card.data, card.task, card.intendedUse, card.caveats]);
        }
      }
    }
    return all;
  })();
  return cache;
}

/** Projects for a locale, ordered by section (build, strategy, toolkit) then `order`. */
export async function getProjects(locale: Locale): Promise<Project[]> {
  const all = await loadAll();
  return all
    .filter((p) => p.locale === locale)
    .sort(
      (a, b) =>
        sections.indexOf(a.data.section) - sections.indexOf(b.data.section) ||
        a.data.order - b.data.order ||
        a.slug.localeCompare(b.slug),
    );
}

export async function getFeatured(locale: Locale): Promise<Project[]> {
  return (await getProjects(locale)).filter((p) => p.data.featured);
}

export async function getProject(locale: Locale, slug: string): Promise<Project | undefined> {
  return (await getProjects(locale)).find((p) => p.slug === slug);
}

/** Every slug (identical across languages, enforced by loadAll). */
export async function getProjectSlugs(): Promise<string[]> {
  return [...new Set((await loadAll()).map((p) => p.slug))].sort();
}

/** For `getStaticPaths` in route files: one path per project, entry passed as a prop. */
export async function projectStaticPaths(locale: Locale) {
  return (await getProjects(locale)).map((project) => ({
    params: { slug: project.slug },
    props: { project },
  }));
}
