# Vojta Panek — ML Engineer

A minimal personal website for machine learning projects and first-principles notes on AI concepts. Built with Astro, MDX, Tailwind CSS v4, and KaTeX.

## Development

```sh
npm install
npm run dev
```

Run a production build with:

```sh
npm run build
```

## Content

Add projects as Markdown or MDX files in `src/content/projects/`, and articles in `src/content/articles/`. Their frontmatter is validated by the schemas in `src/content.config.ts`. Article topic values are `fundamentals`, `math`, `deep-learning`, and `llm`.

Articles can use LaTeX math and the reusable `Note` callout component:

```mdx
import Note from '../../components/Note.astro';

<Note type="intuition">A short explanatory aside.</Note>
```

Project and article detail pages are generated from each content entry.
