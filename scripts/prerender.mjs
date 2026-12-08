import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createElement, StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  const dist = new URL('../dist/', import.meta.url);
  const template = await readFile(new URL('index.html', dist), 'utf8');
  const placeholder = '<div id="root"></div>';
  if (!template.includes(placeholder)) {
    throw new Error('Missing root element in dist/index.html');
  }
  const renderPage = (pathname, html) => {
    const markup = renderToString(createElement(StrictMode, null, createElement(App, { pathname })));
    return html.replace(placeholder, () => `<div id="root">${markup}</div>`);
  };

  await writeFile(new URL('index.html', dist), renderPage('/', template));

  const portfolioPath = '/portofoliu-video/';
  const portfolioTemplate = template
    .replace(/<title>[^<]*<\/title>/, '<title>DJ și solistă live la nuntă | Video S4Music Events</title>')
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, '<meta name="description" content="Vezi filmări cu DJ și solistă live la nunți și petreceri S4Music Events: colaje de nuntă, muzică acustică, dans și hore cântate de Silvia." />')
    .replace('href="https://s4musicevents.ro/"', `href="https://s4musicevents.ro${portfolioPath}"`);
  const portfolioFolder = new URL('portofoliu-video/', dist);
  await mkdir(portfolioFolder, { recursive: true });
  await writeFile(new URL('index.html', portfolioFolder), renderPage(portfolioPath, portfolioTemplate));
} finally {
  await server.close();
}
