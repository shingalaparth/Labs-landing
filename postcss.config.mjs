// ponytail: keep Tailwind 3 during the Astro cutover; upgrade CSS separately with visual regression coverage.
/** @type {import('postcss-load-config').Config} */

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
