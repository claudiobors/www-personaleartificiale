import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, ArrowLeft, Lock } from "lucide-react";
import { BrandLogo } from "~/components/BrandLogo";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between relative">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-900/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="bg-zinc-900/30 backdrop-blur-md border-b border-zinc-900/80 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" aria-label="Personale Artificiale - Home">
            <BrandLogo
              markClassName="h-9 w-9"
              textClassName="hidden sm:inline text-base"
            />
          </Link>
          <Link
            to="/"
            className="text-xs text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors border border-zinc-800 rounded-full px-3 py-1.5 bg-zinc-900/50 hover:bg-zinc-900"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Torna al sito
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-brand-600/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-brand-400">
              Informativa Legale
            </span>
            <h1 className="text-3xl font-extrabold text-white mt-1">
              Privacy Policy
            </h1>
          </div>
        </div>

        <div className="bg-zinc-900/20 border border-zinc-900 rounded-3xl p-6 sm:p-10 space-y-8 text-sm text-zinc-300 leading-relaxed">
          <p className="text-zinc-400">
            Ultimo aggiornamento: <strong>3 luglio 2026</strong>
          </p>
          <p>
            Questa informativa descrive in modo essenziale come vengono trattati
            i dati durante la navigazione e quando contatti Personale
            Artificiale.
          </p>
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">
              1. Titolare e contatti
            </h2>
            <p>
              Il titolare del trattamento è{" "}
              <strong>Personale Artificiale</strong>. Per richieste privacy puoi
              scrivere a{" "}
              <a
                href="mailto:privacy@personaleartificiale.it"
                className="text-brand-400 hover:underline"
              >
                privacy@personaleartificiale.it
              </a>
              .
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">2. Dati trattati</h2>
            <ul className="list-disc pl-5 space-y-2 text-zinc-400">
              <li>
                Dati tecnici di navigazione e log di sicurezza generati dal
                browser e dall'infrastruttura di hosting.
              </li>
              <li>
                Indirizzo email e contenuto del messaggio quando ci contatti
                volontariamente.
              </li>
              <li>
                Preferenza relativa al banner cookie, salvata localmente nel
                browser.
              </li>
            </ul>
            <p>
              La chat dimostrativa presente in homepage funziona nel browser: i
              messaggi inseriti non vengono inviati a un servizio AI o salvati
              dal sito.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">
              3. Finalità e conservazione
            </h2>
            <p>
              I dati vengono usati per erogare il sito, proteggerlo, rispondere
              alle richieste e adempiere a eventuali obblighi di legge. Sono
              conservati solo per il tempo necessario a queste finalità.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">
              4. Fornitori e trasferimenti
            </h2>
            <p>
              Possiamo utilizzare fornitori tecnici strettamente necessari per
              hosting, sicurezza e comunicazioni. Eventuali trattamenti
              aggiuntivi legati all'attivazione di un servizio saranno descritti
              prima della configurazione.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">5. I tuoi diritti</h2>
            <p>
              Puoi chiedere accesso, rettifica, cancellazione, limitazione o
              opposizione al trattamento e presentare reclamo al Garante per la
              protezione dei dati personali. Scrivi a{" "}
              <a
                href="mailto:privacy@personaleartificiale.it"
                className="text-brand-400 hover:underline"
              >
                privacy@personaleartificiale.it
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-8 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Personale Artificiale.</p>
          <div className="flex gap-4">
            <Link
              to="/privacy"
              className="hover:text-zinc-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/cookie-policy"
              className="hover:text-zinc-300 transition-colors"
            >
              Cookie Policy
            </Link>
            <Link
              to="/termini-servizio"
              className="hover:text-zinc-300 transition-colors"
            >
              Termini di Servizio
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
