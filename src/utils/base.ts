/**
 * Base path of the built site, normalised to a leading and trailing slash.
 *
 * GitHub Actions used to export a variable literally named `BASE_URL`. Vite
 * promotes that into `import.meta.env.BASE_URL`, where it shadows the real base
 * path and turns `/og.jpg` into `https://lewandos.meog.jpg`. Accept either a path
 * (`/`, `/repo/`) or an absolute URL (`https://example.com/repo`) and reduce it
 * to a path, so a stray environment variable can never leak into asset URLs.
 */
const raw = (import.meta.env.BASE_URL ?? '/') as string;
const asPath = (value: string) => (/^https?:\/\//.test(value) ? new URL(value).pathname : value);
const path = asPath(raw);

export const basePath = path.endsWith('/') ? path : `${path}/`;
