import "#/styles/base.css";
import "#/styles/theme.css";
import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from "@tanstack/react-router";
import { clsx } from "clsx";
import { ExternalLink } from "lucide-react";
import { StrictMode, useCallback, useRef, useState, useSyncExternalStore } from "react";
import { AppLink } from "#/components/AppLink";
import { SITE_DESCRIPTION, SITE_TITLE } from "#/consts";

const THEME_SCRIPT = `(() => {
  const applyMode = (mode) => {
    document.documentElement.classList.toggle("dark", mode === "dark");
  };
  const currentMode = () => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };
  applyMode(currentMode());
})();`;

const DESKTOP_QUERY = "(min-width: 48rem)";

const NAV_ITEMS = [
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Music", href: "/music" },
] as const;

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/jwstn" },
  { label: "Bluesky", href: "https://bsky.app/profile/jwstn.bsky.social" },
] as const;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width,initial-scale=1" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "supported-color-schemes", content: "light dark" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", href: "/favicon.ico" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function NotFound() {
  return (
    <div className="iso-shell iso-stack">
      <h1 className="iso-h1">Not found</h1>
      <p className="iso-hero-copy">The page you asked for does not exist.</p>
    </div>
  );
}

function RootComponent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const path = pathname.replace(/\/+$/, "") || "/";
  const [isOpen, setIsOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const year = new Date().getFullYear();

  const isActive = (href: string) => path === href || path.startsWith(`${href}/`);

  const subscribeToDesktop = useCallback((onStoreChange: () => void) => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
      onStoreChange();
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const getDesktopSnapshot = useCallback(() => window.matchMedia(DESKTOP_QUERY).matches, []);
  const isDesktop = useSyncExternalStore(subscribeToDesktop, getDesktopSnapshot, () => false);
  const menuOpen = isOpen && !isDesktop;

  const closeMenu = (returnFocus = false) => {
    setIsOpen(false);
    if (returnFocus) burgerRef.current?.focus();
  };

  return (
    <StrictMode>
      <html lang="en" className="theme-isometric" suppressHydrationWarning>
        <head>
          <HeadContent />
          <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        </head>
        <body
          className="bg-background text-foreground font-body"
          onKeyDown={(event) => {
            if (event.key !== "Escape" || !menuOpen) return;
            event.stopPropagation();
            closeMenu(true);
          }}
          onPointerDown={(event) => {
            if (!menuOpen) return;

            const target = event.target;
            if (!(target instanceof Element)) return;
            if (target.closest("#iso-mobile-nav") || target.closest("#iso-burger")) return;

            closeMenu();
          }}
        >
          <a className="iso-skip" href="#iso-main">
            Skip to content
          </a>

          <header className={clsx("iso-header", menuOpen && "is-menu-open")}>
            <div className="iso-shell">
              <div className="iso-plate iso-slab">
                <AppLink
                  className="iso-key iso-key--logo"
                  href="/"
                  aria-current={path === "/" ? "page" : undefined}
                  onClick={() => closeMenu()}
                >
                  jwstn.dev
                </AppLink>

                <button
                  ref={burgerRef}
                  className={clsx("iso-burger", menuOpen && "is-open")}
                  id="iso-burger"
                  type="button"
                  aria-expanded={menuOpen}
                  aria-controls="iso-mobile-nav"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  onClick={() => setIsOpen((open) => !open)}
                >
                  <span className="iso-burger-icon" aria-hidden="true" />
                </button>

                <nav className="iso-keys iso-keys--desktop" aria-label="Main navigation">
                  {NAV_ITEMS.map((item) => (
                    <AppLink
                      className="iso-key"
                      href={item.href}
                      key={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </AppLink>
                  ))}
                </nav>
                <nav className="iso-keys iso-keys--desktop" aria-label="Social links">
                  {SOCIALS.map((social) => (
                    <AppLink
                      className="iso-key iso-key--ghost"
                      href={social.href}
                      key={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.label} <ExternalLink size={12} />
                    </AppLink>
                  ))}
                </nav>
              </div>

              <div className="iso-mobile-panel" id="iso-mobile-nav" hidden={!menuOpen}>
                <nav className="iso-mobile-keys" aria-label="Main navigation">
                  {NAV_ITEMS.map((item) => (
                    <AppLink
                      className="iso-key"
                      href={item.href}
                      key={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => closeMenu()}
                    >
                      {item.label}
                    </AppLink>
                  ))}
                </nav>
                <nav className="iso-mobile-keys iso-mobile-keys--social" aria-label="Social links">
                  {SOCIALS.map((social) => (
                    <AppLink
                      className="iso-key iso-key--ghost"
                      href={social.href}
                      key={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.label} <ExternalLink size={12} />
                    </AppLink>
                  ))}
                </nav>
              </div>
            </div>
          </header>

          <main id="iso-main" className="iso-main" tabIndex={-1}>
            <Outlet />
          </main>

          <footer className="iso-footer">
            <div className="iso-shell">
              <p className="iso-copyright">&copy; {year} jwstn</p>
            </div>
          </footer>

          <Scripts />
        </body>
      </html>
    </StrictMode>
  );
}
