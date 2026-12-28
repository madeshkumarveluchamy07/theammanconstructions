import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates physical per-route index.html and 404.html fallbacks inside dist/
 * so sub-routes reload cleanly on both Apache (.htaccess) and static Web Apps hosts.
 */
function spaRouteFallbackPlugin() {
  const baseUrl = 'https://theammanconstructions.com';
  const routeSeo = {
    about: {
      canonical: `${baseUrl}/about`,
      title: 'About Us | The Amman Constructions, Kodaikanal',
      description:
        'Meet The Amman Constructions, building homes, institutions and public works in Kodaikanal since 1989. See our story, strengths and FAQs.',
    },
    services: {
      canonical: `${baseUrl}/services`,
      title: 'Services | The Amman Constructions, Kodaikanal',
      description:
        'Hillside residential, commercial, institutional, real estate, hospitality, renovation and infrastructure construction in Kodaikanal.',
    },
    service: {
      canonical: `${baseUrl}/services`,
      title: 'Services | The Amman Constructions, Kodaikanal',
      description:
        'Hillside residential, commercial, institutional, real estate, hospitality, renovation and infrastructure construction in Kodaikanal.',
    },
    projects: {
      canonical: `${baseUrl}/projects`,
      title: 'Projects | The Amman Constructions, Kodaikanal',
      description:
        'Explore completed homes, campuses, civic landmarks, roads and infrastructure projects by The Amman Constructions in Kodaikanal.',
    },
    project: {
      canonical: `${baseUrl}/projects`,
      title: 'Projects | The Amman Constructions, Kodaikanal',
      description:
        'Explore completed homes, campuses, civic landmarks, roads and infrastructure projects by The Amman Constructions in Kodaikanal.',
    },
    contact: {
      canonical: `${baseUrl}/contact`,
      title: 'Contact Us | The Amman Constructions, Kodaikanal',
      description:
        'Connect with The Amman Constructions in Kodaikanal for residential, commercial, institutional and turnkey building consultations.',
    },
  };
  let outDir = 'dist';

  return {
    name: 'spa-route-fallback',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const resolvedOut = path.resolve(outDir);
      const indexFile = path.join(resolvedOut, 'index.html');
      if (!fs.existsSync(indexFile)) return;

      const htmlContent = fs.readFileSync(indexFile, 'utf-8');
      for (const [route, seo] of Object.entries(routeSeo)) {
        let routeHtml = htmlContent
          .replace(/<title>.*?<\/title>/, `<title>${seo.title}</title>`)
          .replace(
            /<meta name="description" content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${seo.description}" />`,
          )
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${seo.canonical}" />`,
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${seo.title}" />`,
          )
          .replace(
            /<meta property="og:description" content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${seo.description}" />`,
          )
          .replace(
            /<meta property="og:url" content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${seo.canonical}" />`,
          );

        if (route === 'about') {
          routeHtml = routeHtml.replace(
            '</head>',
            '    <link rel="preload" as="image" href="/assets/about_hero.webp" fetchpriority="high" />\n  </head>',
          );
        }

        const routeDir = path.join(resolvedOut, route);
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
      }
      fs.writeFileSync(path.join(resolvedOut, '404.html'), htmlContent, 'utf-8');
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), spaRouteFallbackPlugin()],
  server: {
    port: 3000,
    open: false
  }
});
