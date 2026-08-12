import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Content Collections = die Inhalte, die die Organisation später
 * selbst über das CMS pflegen kann. Jeder Eintrag ist eine
 * Markdown-Datei in src/content/.
 *
 * Das "schema" ist eine Art Formular-Definition: Astro prüft beim
 * Bauen, ob jede Datei die richtigen Felder hat. Wenn jemand ein
 * Pflichtfeld vergisst, bricht der Build ab, statt dass eine
 * kaputte Seite online geht. Das ist gewollt.
 */

const aktuelles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/aktuelles' }),
  schema: z.object({
    titel: z.string(),
    datum: z.coerce.date(),
    kurzfassung: z.string(),
    bild: z.string().optional(),
    bildAlt: z.string().optional(),
    entwurf: z.boolean().default(false),
  }),
});

const projekte = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projekte' }),
  schema: z.object({
    titel: z.string(),
    kurzfassung: z.string(),
    reihenfolge: z.number().default(99),
    icon: z.string().default('🌱'),
  }),
});

export const collections = { aktuelles, projekte };
