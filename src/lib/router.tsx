import { createContext, useContext, useEffect, useRef, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';

const Ctx = createContext<{ path: string; go: (to: string) => void }>({ path: '/', go: () => {} });
export const useRouter = () => useContext(Ctx);

/** Adresleri tek biçime getirir: '/butce' ve '/butce/' aynı sayfadır. */
export const clean = (p: string) => (p.length > 1 ? p.replace(/(index\.html)?\/*$/, '') || '/' : '/');
export const href = (to: string) => {
  const [p, h] = to.split('#');
  return (p === '/' || p.endsWith('/') || p.includes('.') ? p : p + '/') + (h ? '#' + h : '');
};

export function Router({ initial, children }: { initial: string; children: ReactNode }) {
  const [path, setPath] = useState(clean(initial));
  const first = useRef(true);
  const go = (to: string) => {
    history.pushState(null, '', href(to));
    setPath(clean(location.pathname));
    if (location.hash) scrollToHash();
    else window.scrollTo(0, 0);
  };
  useEffect(() => {
    const f = () => setPath(clean(location.pathname));
    addEventListener('popstate', f);
    return () => removeEventListener('popstate', f);
  }, []);
  useEffect(() => {
    if (first.current) { first.current = false; if (location.hash) scrollToHash(); return; }
    if (location.hash) scrollToHash();
    else document.getElementById('icerik')?.focus({ preventScroll: true });
  }, [path]);
  return <Ctx.Provider value={{ path, go }}>{children}</Ctx.Provider>;
}

export function scrollToHash() {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return;
    if (el instanceof HTMLDetailsElement) el.open = true;
    el.scrollIntoView();
  }));
}

export function Link({ to, onClick, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { go } = useRouter();
  return (
    <a href={href(to)} {...rest} onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      go(to);
    }} />
  );
}
