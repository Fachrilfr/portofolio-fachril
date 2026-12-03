/**
 * @copyright 2025 fachrilfrmnsyh
 * @license Apache-2.0
 */

/*
  Node modules
*/
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// styles
import '@/index.css';

// component
import {App} from '@/App';
import { Sidebar } from '@/components/Sidebar';
import { FloatingMenu } from '@/components/FloatingMenu';
import { Profile } from '@/components/Profile';

const root = document.getElementById('root')!;
root.dataset.portfolioReady = '';
const introAnimations = root.getAnimations({ subtree: true });

Promise.allSettled(introAnimations.map(animation => animation.finished)).then(() => {
  createRoot(root).render(
    <StrictMode>
      <div className="min-h-screen lg:flex lg:justify-center lg:items-start lg:gap-10">
        <Sidebar />
        <FloatingMenu />
        <Profile />
        <App />
      </div>
    </StrictMode>,
  );
});
