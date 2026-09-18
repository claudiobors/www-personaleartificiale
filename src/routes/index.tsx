import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Check,
  Zap,
  Mail,
  Calendar,
  Folder,
  MessageSquare,
  ArrowRight,
  Lock,
  Database,
  Shield,
  HelpCircle,
  Menu,
  X,
  ChevronDown,
  FileText,
  Brain,
  Phone,
  Send,
} from "lucide-react";
import { BrandLogo } from "~/components/BrandLogo";

// Custom SVG for Trello
const Trello = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    <rect width="3" height="9" x="7" y="7" rx="1" />
    <rect width="3" height="5" x="14" y="7" rx="1" />
  </svg>
);

export const Route = createFileRoute("/")({
  component: Home,
});

// Mock conversations for the interactive WhatsApp simulator
const CHAT_DEMOS = [
  {
    id: "calendar",
    label: "Organizza Agenda",
    icon: Calendar,
    messages: [
      {
        sender: "user",
        text: "Ciao Marco, fissa un incontro con Giulia per domani alle 15:30 e inviale un invito mail.",
      },
      {
        sender: "agent",
        status: "thinking",
        text: "Analizzo la richiesta e controllo la disponibilità...",
      },
      {
        sender: "agent",
        status: "acting",
        text: "📅 Ricerca slot su Google Calendar...",
      },
      {
        sender: "agent",
        text: "Perfetto! Ho bloccato domani alle 15:30 sul tuo calendario. Invito email inviato con successo a Giulia (giulia@azienda.it). Ho salvato l'evento come 'Allineamento Personale Artificiale'.",
      },
    ],
  },
  {
    id: "email",
    label: "Triage & Email",
    icon: Mail,
    messages: [
      {
        sender: "user",
        text: "Controlla se ci sono email importanti arrivate stamattina e fammi un riassunto veloce.",
      },
      {
        sender: "agent",
        status: "thinking",
        text: "Accedo alla casella Gmail aziendale...",
      },
      {
        sender: "agent",
        status: "acting",
        text: "🔍 Scansione email ricevute nelle ultime 6 ore...",
      },
      {
        sender: "agent",
        text: "Hai ricevuto 14 email. Solo 1 richiede attenzione immediata:\n\nMittente: Studio Legale Rossi\nOggetto: Firma Contratto MVP\nSintesi: Chiedono se possiamo anticipare la firma a venerdì mattina.\n\nVuoi che risponda proponendo le ore 10:00?",
      },
    ],
  },
  {
    id: "document",
    label: "Archivia Documento",
    icon: FileText,
    messages: [
      {
        sender: "user",
        text: "Ti inoltro questa fattura PDF ricevuta dal fornitore. Archiviala in Drive nella cartella corretta e segna la scadenza.",
      },
      {
        sender: "agent",
        status: "thinking",
        text: "Ricezione file 'fattura-2026-894.pdf'...",
      },
      {
        sender: "agent",
        status: "acting",
        text: "📂 Estrazione dati con AI e caricamento in Google Drive...",
      },
      {
        sender: "agent",
        text: "Ricevuto! Ho estratto i dati:\n• Fornitore: CloudTech SRL\n• Importo: €1.240,00\n• Scadenza: 30/07/2026\n\nFattura archiviata nella cartella 'Acquisti 2026' su Google Drive. Ho anche aggiunto un promemoria sul tuo calendario per la scadenza di pagamento.",
      },
    ],
  },
  {
    id: "trello",
    label: "Aggiorna Trello / CRM",
    icon: Trello,
    messages: [
      {
        sender: "user",
        text: "Abbiamo chiuso l'accordo con l'azienda SolarFuture! Crea una scheda su Trello per avviare il progetto.",
      },
      {
        sender: "agent",
        status: "thinking",
        text: "Elaborazione lead e aggiornamento flussi...",
      },
      {
        sender: "agent",
        status: "acting",
        text: "📋 Creazione scheda su Trello (Bacheca Clienti)...",
      },
      {
        sender: "agent",
        text: "Congratulazioni per la firma! 🎉\nHo creato la scheda 'SolarFuture - Kickoff' nella lista 'In Corso' su Trello. Ho inserito la checklist iniziale, assegnato il project manager e allegato il link del contratto.",
      },
    ],
  },
];

function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDemo, setActiveDemo] = useState(CHAT_DEMOS[0]);
  const [visibleMessages, setVisibleMessages] = useState<any[]>([]);
  const [msgIndex, setMsgIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [demoRun, setDemoRun] = useState(0);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const chatAreaRef = useRef<HTMLDivElement>(null);
  const manualReplyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  // Restart the selected demo without resetting it between individual messages.
  useEffect(() => {
    setVisibleMessages([]);
    setMsgIndex(0);
    setIsTyping(false);
    setChatInput("");
    if (manualReplyTimerRef.current) clearTimeout(manualReplyTimerRef.current);
  }, [activeDemo, demoRun]);

  // Reveal one demo message at a time.
  useEffect(() => {
    if (msgIndex >= activeDemo.messages.length) return;

    const nextMsg = activeDemo.messages[msgIndex];
    const delay = nextMsg.sender === "agent" && nextMsg.status ? 1500 : 1000;
    setIsTyping(nextMsg.sender === "agent");

    const timer = setTimeout(() => {
      setVisibleMessages((prev) => [...prev, nextMsg]);
      setIsTyping(false);
      setMsgIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [activeDemo, demoRun, msgIndex]);

  // Keep the latest message visible inside the phone, including on small screens.
  useEffect(() => {
    const chatArea = chatAreaRef.current;
    if (!chatArea) return;
    chatArea.scrollTo({ top: chatArea.scrollHeight, behavior: "smooth" });
  }, [visibleMessages, isTyping]);

  useEffect(() => {
    return () => {
      if (manualReplyTimerRef.current)
        clearTimeout(manualReplyTimerRef.current);
    };
  }, []);

  const getManualReply = (message: string) => {
    const normalized = message.toLocaleLowerCase("it");
    if (normalized.includes("email") || normalized.includes("posta")) {
      return "Certo. Posso controllare la posta, evidenziare le priorit\u00e0 e preparare una risposta pronta da approvare.";
    }
    if (
      normalized.includes("agenda") ||
      normalized.includes("calendario") ||
      normalized.includes("appuntamento")
    ) {
      return "Ricevuto. Posso verificare gli orari disponibili, fissare l'appuntamento e inviare gli inviti ai partecipanti.";
    }
    if (
      normalized.includes("fattura") ||
      normalized.includes("documento") ||
      normalized.includes("drive")
    ) {
      return "Posso leggere il documento, estrarre i dati principali, archiviarlo nella cartella corretta e ricordarti le scadenze.";
    }
    if (
      normalized.includes("trello") ||
      normalized.includes("crm") ||
      normalized.includes("cliente")
    ) {
      return "Perfetto. Posso aggiornare Trello o il CRM e preparare automaticamente le prossime attivit\u00e0.";
    }
    return "Messaggio ricevuto! Il tuo Personale Artificiale pu\u00f2 trasformare questa richiesta in attivit\u00e0 operative sui tuoi strumenti di lavoro.";
  };

  const handleChatSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = chatInput.trim();
    if (!message) return;

    // Stop the scripted demo and continue with the visitor's message.
    setMsgIndex(activeDemo.messages.length);
    setVisibleMessages((prev) => [...prev, { sender: "user", text: message }]);
    setChatInput("");
    setIsTyping(true);

    if (manualReplyTimerRef.current) clearTimeout(manualReplyTimerRef.current);
    manualReplyTimerRef.current = setTimeout(() => {
      setVisibleMessages((prev) => [
        ...prev,
        { sender: "agent", text: getManualReply(message) },
      ]);
      setIsTyping(false);
      manualReplyTimerRef.current = null;
    }, 900);
  };

  const toggleFaq = (index: number) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  return (
    <div className="min-h-screen w-full max-w-full bg-zinc-950 text-zinc-100 overflow-x-clip selection:bg-brand-500 selection:text-white">
      {/* Decorative Glow Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[800px] right-1/4 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[1000px] left-10 w-[400px] h-[400px] bg-brand-900/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 w-auto max-w-full bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900">
        <div className="mx-auto flex h-16 min-w-0 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6">
          <Link
            to="/"
            aria-label="Personale Artificiale - Home"
            className="min-w-0 max-w-[calc(100vw-6rem)] shrink overflow-hidden"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#caratteristiche"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Come Funziona
            </a>
            <a
              href="#caratteristiche"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Integrazioni
            </a>
            <a
              href="#prezzi"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Prezzi
            </a>
            <a
              href="#faq"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              FAQ
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/roi"
              className="px-5 py-2.5 rounded-xl text-sm font-medium border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all"
            >
              Calcola il risparmio
            </Link>
            <a
              href="#prezzi"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-brand-600 to-blue-500 hover:from-brand-500 hover:to-blue-400 text-white shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 transition-all duration-300"
            >
              Assumi un Agente
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-zinc-800/80 text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-white md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              id="mobile-navigation"
              role="navigation"
              aria-label="Navigazione mobile"
              className="absolute inset-x-0 top-16 flex max-h-[calc(100dvh-4rem)] w-auto max-w-full flex-col gap-2 overflow-y-auto overscroll-contain border-b border-zinc-800 bg-zinc-950 px-4 py-5 shadow-2xl backdrop-blur-xl sm:top-20 sm:max-h-[calc(100dvh-5rem)] sm:px-6 md:hidden"
            >
              <a
                href="#caratteristiche"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
              >
                Come Funziona
              </a>
              <a
                href="#caratteristiche"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
              >
                Integrazioni
              </a>
              <a
                href="#prezzi"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
              >
                Prezzi
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
              >
                FAQ
              </a>
              <div className="h-[1px] bg-zinc-900 my-2" />
              <div className="flex flex-col gap-3">
                <Link
                  to="/roi"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl text-sm font-medium border border-zinc-800 hover:bg-zinc-900 transition-all"
                >
                  Calcola il risparmio
                </Link>
                <a
                  href="#prezzi"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-brand-600 to-blue-500 text-white transition-all"
                >
                  Assumi un Agente
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-32 md:pb-32 md:pt-40">
        <div className="mx-auto grid min-w-0 max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Hero Left */}
          <div className="min-w-0 lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex max-w-full items-center gap-2 rounded-full bg-brand-500/10 px-3.5 py-1.5 border border-brand-500/30 text-brand-300 text-xs font-semibold mb-6 uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-400 animate-pulse" />
              Un aiuto concreto, più ore per te
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 max-w-full text-[clamp(2.25rem,11vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
            >
              Un aiuto concreto che ti restituisce{" "}
              <span className="bg-gradient-to-r from-brand-400 via-brand-500 to-blue-400 bg-clip-text text-transparent">
                ore ogni settimana.
              </span>{" "}
              Tu resti al comando.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-zinc-400 mb-10 max-w-2xl leading-relaxed"
            >
              Gli scrivi su WhatsApp come faresti con un collaboratore. Ti aiuta
              con email, appuntamenti, documenti e attività ripetitive, così
              puoi dedicare più tempo ai clienti e al lavoro che conta.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <a
                href="/roi"
                className="px-8 py-4 rounded-xl text-base font-semibold bg-gradient-to-r from-brand-600 to-blue-500 hover:from-brand-500 hover:to-blue-400 text-white shadow-xl shadow-brand-500/20 hover:shadow-brand-500/30 flex items-center justify-center gap-2.5 transition-all duration-300 group"
              >
                Calcola le ore che puoi liberare
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#caratteristiche"
                className="px-8 py-4 rounded-xl text-base font-medium border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50 flex items-center justify-center gap-2 transition-all"
              >
                Scopri come ti aiuta
              </a>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-10 grid w-full max-w-md min-w-0 grid-cols-3 gap-3 border-t border-zinc-900 pt-7 sm:mt-12 sm:gap-8 sm:pt-8"
            >
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">
                  Ogni giorno
                </p>
                <p className="mt-1 break-words text-[10px] font-semibold uppercase leading-tight text-zinc-500 sm:text-xs">
                  Aiuto operativo
                </p>
              </div>
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">
                  Più ore
                </p>
                <p className="mt-1 break-words text-[10px] font-semibold uppercase leading-tight text-zinc-500 sm:text-xs">
                  Per ciò che conta
                </p>
              </div>
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">
                  1 canone
                </p>
                <p className="mt-1 break-words text-[10px] font-semibold uppercase leading-tight text-zinc-500 sm:text-xs">
                  Tutto incluso
                </p>
              </div>
            </motion.div>
          </div>

          {/* Hero Right - Interactive Mobile Emulator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full min-w-0 lg:col-span-5 flex flex-col items-center justify-center"
          >
            {/* Phone Frame */}
            <div className="w-full max-w-[360px] aspect-[9/19] rounded-[48px] bg-zinc-900 p-3.5 border-4 border-zinc-800 shadow-2xl relative ring-1 ring-white/10 glow-brand">
              {/* Speaker & Sensor Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-5 w-32 bg-zinc-900 rounded-b-2xl z-20 flex items-center justify-center">
                <div className="w-12 h-1 bg-zinc-800 rounded-full mb-1" />
              </div>

              {/* Screen Inner */}
              <div className="w-full h-full rounded-[38px] bg-zinc-950 overflow-hidden relative flex flex-col">
                {/* Chat App Header */}
                <div className="bg-zinc-900/95 border-b border-zinc-850 px-4 pt-6 pb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <BrandLogo
                      compact
                      markClassName="h-8 w-8 rounded-full p-1"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-zinc-200">
                        Personale Artificiale
                      </h4>
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] text-zinc-400">
                          Online • Agente Attivo
                        </span>
                      </div>
                    </div>
                  </div>
                  <Phone className="w-4 h-4 text-zinc-400" />
                </div>

                {/* Chat Area */}
                <div
                  ref={chatAreaRef}
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 text-xs touch-pan-y"
                  aria-live="polite"
                >
                  <div className="min-h-full flex flex-col justify-end gap-3.5">
                    {/* System greeting */}
                    <div className="text-center text-[10px] text-zinc-500 py-1 bg-zinc-900/40 rounded-lg mx-2 sm:mx-6 mb-2">
                      🔒 Chat crittografata con WhatsApp Business API
                    </div>

                    {visibleMessages.map((msg, idx) => (
                      <div
                        key={`${idx}-${msg.text}`}
                        className={`flex flex-col max-w-[88%] ${msg.sender === "user" ? "self-end items-end" : "self-start items-start"}`}
                      >
                        <div
                          className={`p-3 rounded-2xl break-words ${
                            msg.sender === "user"
                              ? "bg-brand-600 text-white rounded-tr-none"
                              : msg.status === "thinking"
                                ? "bg-zinc-900 text-brand-300 italic border border-brand-950 rounded-tl-none animate-pulse"
                                : msg.status === "acting"
                                  ? "bg-blue-950 text-blue-300 font-medium border border-blue-900 rounded-tl-none"
                                  : "bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-tl-none"
                          }`}
                          style={{ whiteSpace: "pre-line" }}
                        >
                          {msg.text}
                        </div>
                        <span className="text-[9px] text-zinc-500 mt-1 px-1">
                          {msg.sender === "user" ? "Tu" : "Agente AI"}
                        </span>
                      </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                      <div className="bg-zinc-900 text-zinc-400 border border-zinc-800 p-3 rounded-2xl rounded-tl-none self-start flex items-center gap-1 max-w-[80%] animate-pulse">
                        <span
                          className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        />
                        <span
                          className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        />
                        <span
                          className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Interactive Input */}
                <form
                  onSubmit={handleChatSubmit}
                  className="p-2.5 sm:p-3 bg-zinc-900/90 border-t border-zinc-850 flex items-center gap-2"
                >
                  <label htmlFor="hero-chat-input" className="sr-only">
                    Scrivi un messaggio
                  </label>
                  <input
                    id="hero-chat-input"
                    type="text"
                    value={chatInput}
                    onChange={(event) => setChatInput(event.target.value)}
                    placeholder="Scrivi un messaggio..."
                    maxLength={240}
                    autoComplete="off"
                    enterKeyHint="send"
                    className="min-w-0 flex-1 h-11 bg-zinc-950 rounded-full px-4 text-base text-zinc-200 placeholder:text-zinc-500 border border-zinc-800 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim()}
                    aria-label="Invia messaggio"
                    className="w-11 h-11 shrink-0 rounded-full bg-brand-600 hover:bg-brand-500 active:scale-95 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed flex items-center justify-center text-white transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>

            {/* Quick Select Buttons */}
            <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-sm">
              {CHAT_DEMOS.map((demo) => {
                const IconComp = demo.icon;
                return (
                  <button
                    key={demo.id}
                    onClick={() => {
                      setActiveDemo(demo);
                      setDemoRun((run) => run + 1);
                    }}
                    className={`min-h-11 px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all duration-300 ${
                      activeDemo.id === demo.id
                        ? "bg-brand-600/20 border-brand-500 text-brand-300 shadow-md shadow-brand-500/10"
                        : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                    {demo.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Banner (Integrazioni) */}
      <section className="py-12 border-t border-b border-zinc-900 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs uppercase font-semibold tracking-widest text-zinc-500 mb-8">
            Si collega all'istante con i tuoi strumenti di lavoro quotidiano
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="text-sm font-bold tracking-wider text-white flex items-center gap-2">
              <Mail className="w-4 h-4 text-red-400" /> Gmail
            </span>
            <span className="text-sm font-bold tracking-wider text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-400" /> Google Calendar
            </span>
            <span className="text-sm font-bold tracking-wider text-white flex items-center gap-2">
              <Folder className="w-4 h-4 text-yellow-500" /> Google Drive
            </span>
            <span className="text-sm font-bold tracking-wider text-white flex items-center gap-2">
              <Trello className="w-4 h-4 text-blue-500" /> Trello
            </span>
            <span className="text-sm font-bold tracking-wider text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-green-500" /> WhatsApp
            </span>
            <span className="text-sm font-bold tracking-wider text-white flex items-center gap-2">
              <Brain className="w-4 h-4 text-brand-500" /> Telegram
            </span>
          </div>
        </div>
      </section>

      {/* Come Funziona - Onboarding Zero-Touch */}
      <section id="come-funziona" className="py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-6 uppercase tracking-wider">
            Partiamo insieme
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
            Lo mettiamo al lavoro con te, in 3 passi
          </h2>
          <p className="text-zinc-400 text-lg mb-20 max-w-2xl mx-auto">
            Non devi essere esperto di tecnologia. Ci racconti cosa ti porta via
            tempo, colleghiamo gli strumenti necessari e ti mostriamo come
            usarlo.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-brand-500/50 to-blue-500/50 -z-10" />

            {/* Step 1 */}
            <div className="flex flex-col items-center bg-zinc-900/40 border border-zinc-900 rounded-3xl p-8 relative hover:border-brand-500/20 transition-all duration-300 group">
              <div className="absolute -top-5 w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-sm text-brand-400 group-hover:scale-110 transition-transform">
                1
              </div>
              <div className="w-16 h-16 rounded-2xl bg-brand-600/10 border border-brand-500/20 flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-brand-400" />
              </div>
              <h3 className="text-lg font-bold text-zinc-100 mb-3">
                Scegli cosa delegare
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Partiamo dalle attività che ripeti ogni giorno e dalle ore che
                vuoi recuperare.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center bg-zinc-900/40 border border-zinc-900 rounded-3xl p-8 relative hover:border-blue-500/20 transition-all duration-300 group">
              <div className="absolute -top-5 w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-sm text-blue-400 group-hover:scale-110 transition-transform">
                2
              </div>
              <div className="w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mb-6">
                <Brain className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-bold text-zinc-100 mb-3">
                Gli insegniamo come lavori
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Colleghiamo email, agenda e documenti. Le tue regole e i tuoi
                file gli spiegano come aiutarti.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center bg-zinc-900/40 border border-zinc-900 rounded-3xl p-8 relative hover:border-brand-500/20 transition-all duration-300 group">
              <div className="absolute -top-5 w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-sm text-brand-400 group-hover:scale-110 transition-transform">
                3
              </div>
              <div className="w-16 h-16 rounded-2xl bg-brand-600/10 border border-brand-500/20 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-brand-400" />
              </div>
              <h3 className="text-lg font-bold text-zinc-100 mb-3">
                Comincia a usarlo
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Gli scrivi in chat e gli affidi le attività concordate. Se
                serve, ti chiede conferma prima di agire.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Caratteristiche / Integrazioni - Futuristic grid */}
      <section
        id="caratteristiche"
        className="py-24 bg-zinc-900/30 border-t border-b border-zinc-900 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold mb-6 uppercase tracking-wider">
              Cosa Può Fare Per Te
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
              Un aiuto concreto nelle attività di ogni giorno
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Non devi imparare un nuovo programma: gli scrivi in modo naturale
              e lui lavora con gli strumenti che usi già.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feat 1 */}
            <div className="bg-zinc-900/50 border border-zinc-850 rounded-3xl p-8 hover:border-brand-500/20 hover:bg-zinc-900 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mb-6 text-brand-400">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Ti aiuta con le email
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Separa le email importanti, prepara le risposte e ti avvisa
                quando serve una tua decisione.
              </p>
            </div>

            {/* Feat 2 */}
            <div className="bg-zinc-900/50 border border-zinc-850 rounded-3xl p-8 hover:border-brand-500/20 hover:bg-zinc-900 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mb-6 text-brand-400">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Organizza l'agenda
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Trova gli orari liberi, fissa gli appuntamenti e invia gli
                inviti senza farti perdere tempo.
              </p>
            </div>

            {/* Feat 3 */}
            <div className="bg-zinc-900/50 border border-zinc-850 rounded-3xl p-8 hover:border-brand-500/20 hover:bg-zinc-900 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mb-6 text-brand-400">
                <Folder className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Mette in ordine i documenti
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Gli inoltri una fattura o un PDF: legge i dati utili e salva il
                file nella cartella corretta.
              </p>
            </div>

            {/* Feat 4 */}
            <div className="bg-zinc-900/50 border border-zinc-850 rounded-3xl p-8 hover:border-blue-500/20 hover:bg-zinc-900 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400">
                <Trello className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Aggiorna clienti e attività
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Aggiorna le schede di lavoro e le informazioni dei clienti,
                evitando inserimenti manuali ripetitivi.
              </p>
            </div>

            {/* Feat 5 */}
            <div className="bg-zinc-900/50 border border-zinc-850 rounded-3xl p-8 hover:border-blue-500/20 hover:bg-zinc-900 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Impara dai tuoi documenti
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Usa listini, procedure e PDF che gli fornisci per darti risposte
                coerenti con la tua attività.
              </p>
            </div>

            {/* Feat 6 */}
            <div className="bg-zinc-900/50 border border-zinc-850 rounded-3xl p-8 hover:border-blue-500/20 hover:bg-zinc-900 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Sei tu a decidere cosa può fare
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Colleghi solo gli strumenti necessari. Le attività delicate
                possono richiedere la tua conferma prima di essere eseguite.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Everything included */}
      <section
        id="tutto-incluso"
        className="border-y border-zinc-900 bg-zinc-900/20 px-4 py-20 sm:px-6 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-300">
              Un solo canone, nessun costo tecnico nascosto
            </div>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Non devi comprare nient'altro
            </h2>
            <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">
              Pensiamo noi alla parte tecnica. Tu scegli il piano e usi il
              servizio: niente account separati, fatture aggiuntive o
              infrastruttura da gestire.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Database,
                title: "Server e VPS",
                text: "Hosting, infrastruttura e gestione tecnica sono inclusi.",
              },
              {
                icon: Brain,
                title: "Modelli IA e token",
                text: "Accesso ai modelli e consumi previsti dal piano sono inclusi.",
              },
              {
                icon: Shield,
                title: "Manutenzione",
                text: "Controlli, correzioni e continuità del servizio sono compresi.",
              },
              {
                icon: Sparkles,
                title: "Nuove funzioni",
                text: "Aggiornamenti periodici e nuove abilità del tuo piano sono inclusi.",
              },
            ].map((item) => {
              const IncludedIcon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6"
                >
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-500/10 text-brand-400">
                    <IncludedIcon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-bold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm font-semibold text-brand-300">
            Tu paghi il piano scelto. Alla tecnologia pensiamo noi.
          </p>
        </div>
      </section>
      {/* Pricing Section */}
      <section id="prezzi" className="py-24 md:py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold mb-6 uppercase tracking-wider">
              Un prezzo chiaro, tutto compreso
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight text-white">
              Scegli quanto aiuto vuoi ricevere
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Il setup iniziale serve a preparare il servizio. Nel canone
              mensile sono già compresi server, VPS, modelli di IA, token e
              consumi previsti dal piano, manutenzione e aggiornamenti
              periodici.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">
            {/* Plan 1 */}
            <div className="bg-zinc-900/40 border border-zinc-850 rounded-3xl p-8 flex flex-col justify-between hover:border-zinc-750 transition-all relative">
              <div>
                <h3 className="text-xl font-bold text-zinc-200 mb-2">
                  Assistente Esecutivo
                </h3>
                <p className="text-zinc-500 text-xs mb-6">
                  Ideale per Freelance, Artigiani e Professionisti.
                </p>

                <div className="border-b border-zinc-850 pb-6 mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">
                      €97
                    </span>
                    <span className="text-zinc-500 text-sm font-medium">
                      / mese
                    </span>
                  </div>
                  <div className="text-xs text-brand-400 font-semibold mt-1">
                    + €399 costo di setup iniziale
                  </div>
                </div>

                <ul className="space-y-4 mb-8 text-sm text-zinc-300">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>1 assistente digitale</strong> dedicato
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>Aiuto con agenda ed email</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>Organizzazione dei documenti</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>Connessione WhatsApp o Telegram</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>Server, modelli di IA, token e consumi inclusi</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>Manutenzione e aggiornamenti periodici inclusi</span>
                  </li>
                </ul>
              </div>

              <Link
                to="/roi"
                className="w-full text-center py-3.5 px-4 rounded-xl text-sm font-bold bg-zinc-800 hover:bg-zinc-700 text-white transition-all shadow-md"
              >
                Calcola le ore che puoi liberare
              </Link>
            </div>

            {/* Plan 2 - Best Seller */}
            <div className="bg-zinc-900/60 border-2 border-brand-500 rounded-3xl p-8 flex flex-col justify-between hover:scale-[1.02] transition-all relative shadow-xl shadow-brand-500/5 glow-brand">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow">
                Il Più Popolare 🔥
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white mb-2 mt-2">
                  L'Ufficio Digitale
                </h3>
                <p className="text-brand-300 text-xs mb-6 font-medium">
                  Ottimo per PMI, Agenzie, Studi Professionali.
                </p>

                <div className="border-b border-zinc-850 pb-6 mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-extrabold text-white">
                      €297
                    </span>
                    <span className="text-zinc-400 text-sm font-medium">
                      / mese
                    </span>
                  </div>
                  <div className="text-sm text-brand-400 font-bold mt-1">
                    + €999 costo di setup iniziale
                  </div>
                </div>

                <ul className="space-y-4 mb-8 text-sm text-zinc-200">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Fino a 3 agenti coordinati</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                    <span>Email, agenda e documenti collegati</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                    <span>Aggiornamento di clienti e attività</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                    <span>Uso semplice da WhatsApp o Telegram</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Risposte basate sui tuoi documenti</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                    <span>Server, IA, consumi e aggiornamenti inclusi</span>
                  </li>
                </ul>
              </div>

              <Link
                to="/roi"
                className="w-full text-center py-4 px-4 rounded-xl text-sm font-bold bg-gradient-to-r from-brand-600 to-blue-500 hover:from-brand-500 hover:to-blue-400 text-white transition-all shadow-lg shadow-brand-500/20"
              >
                Calcola il risparmio
              </Link>
            </div>

            {/* Plan 3 */}
            <div className="bg-zinc-900/40 border border-zinc-850 rounded-3xl p-8 flex flex-col justify-between hover:border-zinc-750 transition-all relative">
              <div>
                <h3 className="text-xl font-bold text-zinc-200 mb-2">
                  Enterprise
                </h3>
                <p className="text-zinc-500 text-xs mb-6">
                  Per aziende con processi e gestionali da collegare su misura.
                </p>

                <div className="border-b border-zinc-850 pb-6 mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-medium text-zinc-400">
                      Canone personalizzato
                    </span>
                    <span className="text-xl font-bold text-white sm:text-2xl">
                      ~€500
                    </span>
                    <span className="text-zinc-500 text-xs">/mo</span>
                  </div>
                  <div className="text-xs text-brand-400 font-semibold mt-1">
                    Setup personalizzato a partire da €3.500
                  </div>
                </div>

                <ul className="space-y-4 mb-8 text-sm text-zinc-300">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>Agenti Virtuali Illimitati</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>Collegamenti su misura ai gestionali aziendali</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>Risposte basate sui documenti aziendali</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>
                      Server dedicato, modelli di IA e consumi inclusi
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>Assistenza dedicata con tempi concordati</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                    <span>Sviluppo di strumenti su misura</span>
                  </li>
                </ul>
              </div>

              <Link
                to="/roi"
                className="w-full text-center py-3.5 px-4 rounded-xl text-sm font-bold bg-zinc-800 hover:bg-zinc-700 text-white transition-all shadow-md"
              >
                Calcola il risparmio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="py-24 md:py-32 bg-zinc-900/10 border-t border-zinc-900 px-6"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-6 uppercase tracking-wider">
              Domande Frequenti
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
              Hai domande? Abbiamo risposte
            </h2>
            <p className="text-zinc-400 text-base max-w-lg mx-auto">
              Ecco le risposte ad alcune delle domande più comuni che i nostri
              clienti ci rivolgono prima di iniziare.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Come accede ai miei strumenti di lavoro?",
                a: "Sei tu a scegliere quali strumenti collegare e quali attività può svolgere. Per le azioni più delicate puoi richiedere una conferma prima che proceda.",
              },
              {
                q: "Devo configurare un nuovo numero di telefono?",
                a: "Dipende dal canale e dalla configurazione scelta. Durante l'avvio verifichiamo insieme se collegare un numero esistente o usare un canale dedicato.",
              },
              {
                q: "L'intelligenza artificiale può sbagliare?",
                a: "L'AI può commettere errori. Per questo definiamo fonti, limiti e passaggi di approvazione: le azioni sensibili possono restare in bozza finché non le confermi.",
              },
              {
                q: "Quanto tempo richiede la configurazione?",
                a: "I tempi dipendono dagli strumenti e dai flussi da collegare. Le configurazioni semplici partono rapidamente; quelle personalizzate vengono pianificate con un avvio guidato.",
              },
              {
                q: "Devo pagare a parte server, VPS, modelli di IA o token?",
                a: "No. Nel canone sono inclusi l'infrastruttura, il server o VPS, l'accesso ai modelli di IA e i token o consumi previsti dal piano. Non devi aprire o gestire abbonamenti tecnici separati.",
              },
              {
                q: "Gli aggiornamenti e le nuove funzioni sono inclusi?",
                a: "Sì. Manutenzione, miglioramenti periodici e nuove abilità che rendiamo disponibili per il tuo piano sono inclusi nel canone, senza costi tecnici aggiuntivi.",
              },
              {
                q: "È previsto un contratto di vincolo temporale?",
                a: "Nessun vincolo! Puoi decidere di disattivare l'abbonamento mensile in qualsiasi momento direttamente dalla tua area clienti. Il setup iniziale copre la preparazione del servizio e il nostro affiancamento per farlo partire nel modo corretto.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-zinc-900/30 border border-zinc-900 rounded-2xl overflow-hidden hover:border-zinc-800 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between font-bold text-zinc-200 hover:text-white transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-brand-400 shrink-0" />
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-500 transition-transform duration-300 shrink-0 ${faqOpen === idx ? "rotate-180 text-brand-400" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {faqOpen === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-sm text-zinc-400 border-t border-zinc-950/20 pt-3 leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 bg-gradient-to-b from-zinc-950 to-zinc-900 relative">
        <div className="max-w-5xl mx-auto rounded-[32px] bg-gradient-to-tr from-brand-900/30 via-zinc-900/80 to-blue-900/10 border border-brand-500/20 p-8 md:p-16 text-center relative overflow-hidden shadow-2xl glow-brand">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px]" />

          <Sparkles className="w-12 h-12 text-brand-400 mx-auto mb-6 animate-pulse" />

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight leading-[1.2]">
            Quanto tempo puoi liberare ogni settimana?
            <br />
            Partiamo dalle attività che ti rallentano.
          </h2>
          <p className="text-zinc-300 text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Calcola il valore delle ore dedicate a email, agenda, documenti e
            aggiornamenti manuali. Poi scegli quanto lavoro vuoi delegare.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <a
              href="#prezzi"
              className="px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-brand-600 to-blue-500 hover:from-brand-500 hover:to-blue-400 text-white shadow-xl shadow-brand-500/20 flex items-center justify-center gap-2 group transition-all"
            >
              Scopri il canone tutto incluso
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              to="/roi"
              className="px-8 py-4 rounded-xl text-base font-medium border border-zinc-800 hover:border-zinc-750 text-zinc-300 hover:text-white transition-all"
            >
              Calcola il risparmio
            </Link>
          </div>

          <div className="flex items-center justify-center gap-2 mt-8 text-xs text-zinc-500">
            <Shield className="w-4 h-4 text-zinc-600" />
            Configurazione guidata • Per ciò che conta • Nessun nuovo software
            da imparare
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-12 px-6 bg-zinc-950 text-zinc-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <BrandLogo markClassName="h-9 w-9" textClassName="text-base" />
            <p className="text-[11px] text-zinc-500 max-w-sm text-center md:text-left mt-1">
              Automazioni AI per email, calendario, documenti e processi
              operativi.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex flex-wrap justify-center gap-6 text-xs text-zinc-500 font-medium">
              <a
                href="#caratteristiche"
                className="hover:text-zinc-300 transition-colors"
              >
                Scopri come ti aiuta
              </a>
              <a
                href="#caratteristiche"
                className="hover:text-zinc-300 transition-colors"
              >
                Integrazioni
              </a>
              <a
                href="#prezzi"
                className="hover:text-zinc-300 transition-colors"
              >
                Prezzi
              </a>
              <a href="#faq" className="hover:text-zinc-300 transition-colors">
                FAQ
              </a>
              <Link to="/roi" className="hover:text-zinc-300 transition-colors">
                Calcolatore del risparmio
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-4 text-xs text-zinc-500 border-t border-zinc-900/50 pt-3 w-full md:w-auto md:justify-end">
              <Link
                to="/privacy"
                className="hover:text-zinc-300 transition-colors underline"
              >
                Privacy Policy
              </Link>
              <span>•</span>
              <Link
                to="/cookie-policy"
                className="hover:text-zinc-300 transition-colors underline"
              >
                Cookie Policy
              </Link>
              <span>•</span>
              <Link
                to="/termini-servizio"
                className="hover:text-zinc-300 transition-colors underline"
              >
                Termini di Servizio
              </Link>
            </div>

            <p className="text-[10px] text-zinc-600 mt-1">
              © {new Date().getFullYear()} Personale Artificiale.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
