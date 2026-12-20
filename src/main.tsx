import '@fontsource-variable/inter';
import { createRoot, hydrateRoot } from 'react-dom/client';

import App from './App';

const root = document.getElementById('root');
if (!root) {
  throw new Error('The root element is missing.');
}

if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
