import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * A tiny URL-synced router. The whole experience stays mounted as one tree so
 * Framer Motion shared-element (layoutId) morphs survive navigation. We only
 * push/pop history and derive a typed `Route` from the path — deep links work
 * because parsing happens on first load too.
 */

export type Route =
  | { name: "home" }
  | { name: "about" }
  | { name: "services" }
  | { name: "service"; id: string }
  | { name: "portfolio" }
  | { name: "project"; id: string }
  | { name: "contact" }
  | { name: "socials" };

export function parsePath(pathname: string): Route {
  const parts = pathname.replace(/\/+$/, "").split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home" };
  switch (parts[0]) {
    case "about":
      return { name: "about" };
    case "services":
      return parts[1] ? { name: "service", id: parts[1] } : { name: "services" };
    case "portfolio":
      return parts[1] ? { name: "project", id: parts[1] } : { name: "portfolio" };
    case "contact":
      return { name: "contact" };
    case "socials":
      return { name: "socials" };
    default:
      return { name: "home" };
  }
}

export function routeToPath(route: Route): string {
  switch (route.name) {
    case "home":
      return "/";
    case "about":
      return "/about";
    case "services":
      return "/services";
    case "service":
      return `/services/${route.id}`;
    case "portfolio":
      return "/portfolio";
    case "project":
      return `/portfolio/${route.id}`;
    case "contact":
      return "/contact";
    case "socials":
      return "/socials";
  }
}

type RouterValue = {
  route: Route;
  /** Direction hint for transitions: 1 = deeper, -1 = back. */
  direction: number;
  navigate: (route: Route) => void;
  back: () => void;
  isHome: boolean;
};

const RouterContext = createContext<RouterValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === "undefined"
      ? { name: "home" }
      : parsePath(window.location.pathname),
  );
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const onPop = () => {
      setDirection(-1);
      setRoute(parsePath(window.location.pathname));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((next: Route) => {
    const path = routeToPath(next);
    if (path === window.location.pathname) return;
    window.history.pushState({}, "", path);
    setDirection(1);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const back = useCallback(() => {
    window.history.back();
  }, []);

  const value = useMemo<RouterValue>(
    () => ({ route, direction, navigate, back, isHome: route.name === "home" }),
    [route, direction, navigate, back],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used within RouterProvider");
  return ctx;
}
