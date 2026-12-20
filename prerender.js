import { readFile, writeFile } from 'node:fs/promises';

import { render } from './.ssr/entry-server.js';

const path = new URL('./dist/index.html', import.meta.url);
const html = await readFile(path, 'utf8');
const placeholder = '<div id="root"></div>';
if (!html.includes(placeholder)) {
  throw new Error('Could not find the root element to pre-render.');
}
const rendered = render();
if (!html.includes('</head>')) {
  throw new Error('Could not find the document head to insert styles.');
}
await writeFile(
  path,
  html.replace('</head>', `${rendered.styles}</head>`).replace(placeholder, `<div id="root">${rendered.html}</div>`),
);
