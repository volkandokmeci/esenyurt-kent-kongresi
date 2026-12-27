import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root')!;
if (root.firstElementChild) hydrateRoot(root, <App path={location.pathname} />);
else createRoot(root).render(<App path={location.pathname} />);
