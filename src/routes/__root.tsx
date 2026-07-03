import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
  Link,
} from "@tanstack/react-router";
import { type ReactNode, useState, useEffect } from "react";
import { Cookie } from "lucide-react";

import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Personale Artificiale | Il lavoro operativo, automatizzato",
      },
      {
        name: "description",
        content:
          "Un collaboratore AI che riceve istruzioni in chat e lavora con email, calendario, documenti e strumenti aziendali.",
      },
      { name: "theme-color", content: "#09090b" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/logo-pa.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap",
      },
    ],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-3xl font-extrabold mb-2">404 - Pagina non trovata</h1>
      <p className="text-zinc-400 text-sm mb-6">
        La risorsa che stai cercando non esiste o è stata spostata.
      </p>
      <Link
        to="/"
        className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 font-bold text-sm transition-all"
      >
        Torna alla Home
      </Link>
    </div>
  ),
  component: RootComponent,
});

function RootComponent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if consent has already been given
    const consent = localStorage.getItem("pa_cookie_consent");
    if (!consent) {
      // Delay display slightly for better UX
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem("pa_cookie_consent", "necessary");
    setShowBanner(false);
  };

  return (
    <RootDocument>
      <Outlet />
      {/* Cookie Banner (GDPR compliant) */}
      {showBanner && (
        <>
          <div
            className="fixed inset-0 z-[99998] bg-black/60 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-title"
            aria-describedby="cookie-description"
            className="fixed inset-x-3 z-[99999] max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-zinc-900/95 p-4 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-5 md:left-auto md:right-6 md:w-[28rem] md:p-6"
            style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-brand-500/20 bg-brand-600/10 text-brand-400">
                <Cookie className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h2
                  id="cookie-title"
                  className="text-base font-bold text-white"
                >
                  Privacy e cookie
                </h2>
                <p
                  id="cookie-description"
                  className="mt-1.5 text-sm leading-6 text-zinc-400"
                >
                  Usiamo solo tecnologie necessarie per far funzionare il sito e
                  ricordare questa scelta. Nessun cookie pubblicitario.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <Link
                to="/privacy"
                onClick={handleDismiss}
                className="text-brand-300 hover:text-white"
              >
                Privacy Policy
              </Link>
              <Link
                to="/cookie-policy"
                onClick={handleDismiss}
                className="text-brand-300 hover:text-white"
              >
                Cookie Policy
              </Link>
            </div>

            <button
              type="button"
              autoFocus
              onClick={handleDismiss}
              className="mt-5 min-h-11 w-full rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 sm:ml-auto sm:block sm:w-auto"
            >
              Continua
            </button>
          </section>
        </>
      )}{" "}
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="it">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
