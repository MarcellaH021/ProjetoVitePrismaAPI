import { createContext, useContext, useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';

type NavigateOptions = { replace?: boolean; state?: unknown };
type RouterValue = { pathname: string; navigate: (to: string, options?: NavigateOptions) => void };
const RouterContext = createContext<RouterValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  function navigate(to: string, options: NavigateOptions = {}) {
    if (options.replace) window.history.replaceState(options.state ?? null, '', to);
    else window.history.pushState(options.state ?? null, '', to);
    setPathname(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  return <RouterContext.Provider value={{ pathname, navigate }}>{children}</RouterContext.Provider>;
}

function useRouter() {
  const value = useContext(RouterContext);
  if (!value) throw new Error('Os componentes de navegação precisam estar dentro de RouterProvider');
  return value;
}
export function useNavigate() { return useRouter().navigate; }
export function useLocation() { return { pathname: useRouter().pathname }; }
export function Link({ to, onClick, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  const navigate = useNavigate();
  return <a href={to} {...props} onClick={event => { onClick?.(event); if (!event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); navigate(to); } }}>{children}</a>;
}
