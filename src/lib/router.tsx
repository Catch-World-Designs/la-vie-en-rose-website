import { useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

export interface Route {
  path: string;
  segments: string[];
  query: URLSearchParams;
  /** path + query exactly as written in the hash */
  full: string;
}

export function parseHash(hash?: string): Route {
  const source = hash ?? (typeof window !== "undefined" ? window.location.hash : "");
  const raw = source.replace(/^#/, "") || "/";
  const qIndex = raw.indexOf("?");
  const pathPart = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
  const queryPart = qIndex >= 0 ? raw.slice(qIndex + 1) : "";
  const path = ("/" + pathPart).replace(/\/+/g, "/").replace(/\/+$/, "") || "/";
  return {
    path,
    segments: path.split("/").filter(Boolean),
    query: new URLSearchParams(queryPart),
    full: raw,
  };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash());
  useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

/** Navigate to an in-app path such as "/shop?occasion=weddings". */
export function navigate(to: string) {
  const target = to.startsWith("#") ? to : `#${to}`;
  if (window.location.hash === target) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.location.hash = target;
}

/** Replace the current hash without creating a history entry. */
export function replaceRoute(to: string) {
  const target = to.startsWith("#") ? to : `#${to}`;
  if (window.location.hash === target) return;
  try {
    window.history.replaceState(null, "", target);
  } catch {
    window.location.hash = target;
  }
}

export const hrefFor = (to: string) => `#${to}`;

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
  children?: ReactNode;
}

export function Link({ to, children, ...rest }: LinkProps) {
  return (
    <a href={`#${to}`} {...rest}>
      {children}
    </a>
  );
}
