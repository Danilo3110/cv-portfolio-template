import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { content } from './src/content.js';

const escapeHtml = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

/**
 * Writes the title, description, Open Graph and schema.org data from src/content.js into
 * index.html at build time, so search engines and social previews see them without JavaScript.
 */
function cvMetaPlugin() {
  const { meta, person, theme } = content;
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.role,
    email: `mailto:${person.email}`,
    address: { '@type': 'PostalAddress', addressLocality: person.location },
    url: meta.siteUrl,
    sameAs: person.links.map((link) => link.url),
  });

  const values = {
    '%CV_TITLE%': escapeHtml(meta.title),
    '%CV_DESCRIPTION%': escapeHtml(meta.description),
    '%CV_URL%': escapeHtml(meta.siteUrl),
    '%CV_LANG%': escapeHtml(meta.language),
    '%CV_ACCENT%': escapeHtml(theme.accent),
    '%CV_NAME%': escapeHtml(person.name),
    // Write "<" as a unicode escape (backslash + u003c) so the JSON can't close the <script> tag.
    '%CV_JSON_LD%': jsonLd.split('<').join('\\' + 'u003c'),
  };

  return {
    name: 'cv-meta',
    transformIndexHtml(html) {
      return Object.entries(values).reduce(
        (result, [key, value]) => result.replaceAll(key, value),
        html,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), cvMetaPlugin()],
});
