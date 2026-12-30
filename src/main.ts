import './styles/fonts.css';
import './styles/main.css';
import { createApp } from './app/App';

const root = document.getElementById('app');
if (!root) throw new Error('Missing #app root element.');

// Expose a small dispose handle for debugging and page teardown.
const handle = createApp(root);
(window as unknown as Record<string, unknown>).__hubApp = handle;
