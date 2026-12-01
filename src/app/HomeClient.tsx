"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const WHATSAPP_URL =
  "https://wa.me/33695427312?text=" +
  encodeURIComponent(
    "Bonjour, je voudrais commander une course avec Il est chouette."
  );

const CONCIERGERIE_URL =
  "https://wa.me/33695427312?text=" +
  encodeURIComponent("Bonjour, je souhaite un devis pour un service de conciergerie à Nice. Mon logement : ");

const CONCIERGERIE = [
  { emoji: "👋", title: "Accueil des voyageurs", desc: "Arrivées et départs : on accueille vos hôtes sur place et on leur présente le logement." },
  { emoji: "🔑", title: "Remise & gestion des clés", desc: "Remise en main propre, récupération au départ, double à déposer." },
  { emoji: "🧺", title: "Courses avant l'arrivée", desc: "Frigo rempli, produits de première nécessité, petites attentions de bienvenue." },
  { emoji: "🏠", title: "Passage au logement", desc: "Une visite en votre absence, avec un retour par message." },
  { emoji: "🔨", title: "Petits dépannages", desc: "Ampoule, wifi, meuble à monter : on intervient pour que le séjour continue." },
  { emoji: "📘", title: "Livret d'accueil digital", desc: "Avec Tourist Book, notre propre solution, toutes les infos du logement sur mobile." },
];

const SERVICES = [
  { id: "supermarket", emoji: "🛒", label: "Courses supermarché", desc: "On fait tes courses à ta place dans ton magasin habituel." },
  { id: "meds", emoji: "💊", label: "Médicaments & pharmacie", desc: "Récupération d'ordonnances et de médicaments à l'officine." },
  { id: "food", emoji: "🍕", label: "Nourriture & repas", desc: "Resto, snack ou boulangerie : on va chercher ce que tu veux." },
  { id: "keys", emoji: "🔑", label: "Clés & objets", desc: "Un double de clé à apporter ? Un colis à déposer ? On s'en occupe." },
  { id: "shopping", emoji: "🛍️", label: "Achats boutiques", desc: "Boutiques de quartier, petits commerces, achats du quotidien." },
  { id: "assist", emoji: "🤝", label: "Accompagnement", desc: "Accompagnement à un rendez-vous, aide pour les démarches, etc." },
  { id: "valet", emoji: "🚗", label: "Voiturier", desc: "Service de voiturier pour hôtels, résidences et événements.", },
  { id: "it", emoji: "💻", label: "Dépannage informatique", desc: "Intervention à domicile pour PC, imprimante, wifi, smartphone." },
  { id: "handyman", emoji: "🔨", label: "Bricolage & petits travaux", desc: "Montage meuble, petite réparation, remplacement d'ampoule..." },
];

const REVIEWS = [
  {
    name: "Fernando Fonseca",
    rating: 5,
    text: "Franchement super expérience avec Il est chouette ! J'avais besoin d'un service de voiturier en urgence et tout a été pris en charge rapidement. La personne était ponctuelle, très professionnelle et surtout très rassurante. Communication fluide, service efficace et aucun stress du début à la fin. Je recommande à 100 %, je referai appel à eux sans hésiter !",
    date: "Janvier 2026",
  },
  {
    name: "Alba Maria Vazquez Servian",
    rating: 5,
    text: "Super expérience ! Problème informatique réglé rapidement, avec beaucoup de patience et de gentillesse. Je me suis sentie en confiance du début à la fin. Je recommande à 100 % Il est chouette.",
    date: "Février 2026",
  },
];

const SITUATIONS = [
  {
    title: "Client · Marc, télétravail – Quartier Carras",
    quote: "« Je suis en réunion toute la journée, impossible de sortir. J'ai besoin de mes courses drive ce soir. »",
    answer: "✓ Coursier trouvé · retrait drive + livraison à l'heure demandée.",
  },
  {
    title: "Cliente · Madame L., 82 ans – Nice Ouest",
    quote: "« Je ne peux pas sortir aujourd'hui, j'ai besoin qu'on me livre mes médicaments et un peu de nourriture. »",
    answer: "✓ Coursier trouvé · visite à la pharmacie + courses rapides. Livraison prévue dans la journée.",
  },
  {
    title: "Famille en vacances – Promenade des Anglais",
    quote: "« On vient d'arriver à l'hôtel, on a besoin d'eau, de snacks et de crème solaire pour les enfants. »",
    answer: "✓ Coursier trouvé · achats en supérette + livraison à l'hôtel en moins d'1 heure.",
  },
];

const DEVIS_URL =
  "https://wa.me/33695427312?text=" +
  encodeURIComponent("Bonjour, je souhaite demander un devis à Il est chouette pour : ");

const FAQ = [
  {
    q: "Proposez-vous un service de conciergerie à Nice ?",
    a: "Oui, pour les locations saisonnières, les résidences secondaires et les hôtes : accueil des voyageurs, remise des clés, courses avant l'arrivée, passage au logement et petits dépannages, à Nice et environs proches. Demandez votre devis gratuit.",
  },
  {
    q: "Proposez-vous des services de bricolage à Nice ?",
    a: "Oui ! Il est chouette propose des services de bricolage et petits travaux à domicile partout à Nice : montage de meubles, petites réparations, remplacement d'ampoules, fixation de tableaux... Demandez votre devis gratuit au au 06 95 42 73 12.",
  },
  {
    q: "Comment fonctionne le service de courses drive à Nice ?",
    a: "Passez votre commande sur le site drive de votre supermarché (Carrefour Drive, Leclerc Drive...), puis contactez-nous avec votre numéro de commande et l'heure de retrait. Prévenez le drive qu'un coursier d'Il est chouette viendra récupérer en votre nom. Notre coursier récupère et vous livre. Demandez votre devis gratuit.",
  },
  {
    q: "Livrez-vous des médicaments à domicile à Nice ?",
    a: "Oui, Il est chouette récupère vos ordonnances et médicaments à la pharmacie et vous les livre à domicile à Nice. Idéal pour les personnes âgées, à mobilité réduite ou les professionnels. Demandez votre devis gratuit.",
  },
  {
    q: "Êtes-vous disponibles le week-end et les jours fériés ?",
    a: "Oui, nous sommes disponibles 7 jours sur 7, de 8h à 22h, y compris le samedi, le dimanche et tous les jours fériés.",
  },
  {
    q: "Proposez-vous un service de voiturier à Nice ?",
    a: "Oui, notre service de voiturier est disponible pour les hôtels, résidences privées et événements à Nice et alentours. Nos coursiers sont professionnels et discrets. Demandez votre devis gratuit.",
  },
  {
    q: "Livrez-vous dans toute la ville de Nice ?",
    a: "Nous intervenons dans toute la ville de Nice et ses environs proches. De la Promenade des Anglais au quartier Libération, de Nice Ouest à Nice Est, nous sommes là. Demandez votre devis gratuit pour votre adresse.",
  },
];

const trackEvent = (eventName: string) => {
  if (typeof window === "undefined") return;
  (window as any).gtag?.("event", eventName);
};

export default function HomeClient() {
  const [activeSituation, setActiveSituation] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const situation = SITUATIONS[activeSituation];

  useEffect(() => {
    const id = setInterval(
      () => setActiveSituation((prev) => (prev + 1) % SITUATIONS.length),
      20000
    );
    return () => clearInterval(id);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("iec-visible"); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".iec-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* ══════════════════════ HERO ORANGE ══════════════════════ */}
      <section className="relative overflow-hidden bg-[#f7901d] text-white">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 lg:py-24 grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-10 items-center">
          {/* Texte */}
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
              </span>
              <p className="text-xs tracking-[0.2em] uppercase text-orange-100/80">
                Disponible maintenant · Nice · 7j/7
              </p>
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-[2.2rem] font-bold leading-tight">
              Votre assistant personnel à Nice
              <span className="block mt-2 text-orange-100/90">
                Conciergerie, courses, voiturier, bricolage — un seul appel suffit.
              </span>
            </h1>

            <p className="text-sm md:text-base text-orange-50/90 max-w-xl">
              Intervention en moins d'1h · Habitants, seniors et touristes.
              Pas d'appli à installer — juste un message WhatsApp ou un appel.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 justify-center rounded-full bg-slate-900 hover:bg-black text-sm md:text-base px-6 py-2.5 font-semibold shadow-md cursor-pointer transition-transform hover:-translate-y-0.5"
                onClick={() => trackEvent("click_whatsapp_hero")}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white flex-shrink-0"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.127 1.534 5.857L.057 23.998l6.305-1.654A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.882a9.858 9.858 0 01-5.03-1.378l-.36-.214-3.742.981 1-3.648-.235-.374A9.855 9.855 0 012.118 12C2.118 6.534 6.534 2.118 12 2.118S21.882 6.534 21.882 12 17.466 21.882 12 21.882z"/></svg>
                Commander sur WhatsApp
              </a>
              <a
                href="tel:+33695427312"
                className="inline-flex items-center justify-center rounded-full bg-slate-900/80 hover:bg-slate-900 text-sm md:text-base px-6 py-2.5 font-semibold shadow-md cursor-pointer transition-transform hover:-translate-y-0.5"
                onClick={() => trackEvent("click_phone_hero")}
              >
                📞 06 95 42 73 12
              </a>
            </div>

            <p className="text-xs md:text-sm text-orange-50/70 pt-1">
              Service humain, local et bienveillant pour les habitants,
              seniors et touristes à Nice.{" "}
              <Link href="/coursier" className="underline hover:text-white transition-colors" onClick={() => trackEvent("click_devenir_coursier_hero")}>
                Devenir coursier →
              </Link>
            </p>
          </div>

          {/* Visuel hero */}
          <div className="relative">
            {/* Desktop */}
            <div className="hidden md:block relative min-h-[320px]">
              <div className="absolute right-[-20px] bottom-[40px] lg:right-[-40px] lg:bottom-[80px]">
                <Image
                  src="/hero.svg"
                  alt="Personnage Il est chouette"
                  width={280}
                  height={280}
                  className="drop-shadow-xl"
                  style={{ animation: "iec-float 4s ease-in-out infinite" }}
                />
              </div>

              <div className="absolute left-0 top-0 max-w-[360px] bg-white text-slate-900 rounded-3xl shadow-xl px-5 py-4">
                <p className="text-xs font-semibold text-slate-700">{situation.title}</p>
                <p className="mt-1 text-xs text-slate-500 leading-snug">{situation.quote}</p>
              </div>

              <div className="absolute left-[32px] bottom-[10px] max-w-[340px] bg-[#fff4de] text-slate-900 rounded-3xl shadow-md px-4 py-3 border border-orange-200">
                <p className="text-xs font-semibold">Il est chouette</p>
                <p className="mt-1 text-[11px] text-slate-600 leading-snug">{situation.answer}</p>
              </div>
            </div>

            {/* Mobile */}
            <div className="md:hidden flex flex-col items-center gap-3 mt-6">
              <Image
                src="/hero.svg"
                alt="Personnage Il est chouette"
                width={240}
                height={240}
                className="drop-shadow-xl"
                style={{ animation: "iec-float 4s ease-in-out infinite" }}
              />
              <div className="w-full max-w-sm bg-white text-slate-900 rounded-3xl shadow-xl px-4 py-3">
                <p className="text-xs font-semibold text-slate-700">{situation.title}</p>
                <p className="mt-1 text-xs text-slate-500 leading-snug">{situation.quote}</p>
              </div>
              <div className="w-full max-w-sm bg-[#fff4de] text-slate-900 rounded-3xl shadow-md px-4 py-3 border border-orange-200">
                <p className="text-xs font-semibold">Il est chouette</p>
                <p className="mt-1 text-[11px] text-slate-600 leading-snug">{situation.answer}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════ CONCIERGERIE ══════════════════════ */}
      <section id="conciergerie" className="scroll-mt-16 bg-orange-50 border-b border-orange-100 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-8 md:gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold leading-tight">
              Conciergerie à Nice : votre logement entre de bonnes mains.
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              Location saisonnière, résidence secondaire ou simple absence : un seul contact, humain et local,
              s&apos;occupe de vos voyageurs et de votre logement. Vous choisissez ce que vous déléguez, à la carte.
            </p>
            <a
              href={CONCIERGERIE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("devis_conciergerie")}
              className="inline-flex items-center justify-center rounded-full bg-slate-900 hover:bg-black text-white px-6 py-3 text-sm font-semibold transition"
            >
              Demander un devis conciergerie
            </a>
          </div>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-5">
            {CONCIERGERIE.map((c) => (
              <li key={c.title} className="flex gap-3">
                <span className="text-2xl leading-none" aria-hidden="true">{c.emoji}</span>
                <div>
                  <h3 className="text-sm font-semibold">{c.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">{c.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ══════════════════════ SERVICES ══════════════════════ */}
      <section id="services" className="max-w-6xl mx-auto px-4 py-12 md:py-16 space-y-6">
        <div className="iec-reveal flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold">Nos services du quotidien.</h2>
            <p className="text-sm text-slate-600 max-w-xl mt-1">
              Une seule plateforme pour gérer les petits besoins qui prennent du temps : on s'adapte à ta situation, à ton logement et à ton rythme.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <div key={s.id} className="iec-reveal" style={{ transitionDelay: `${i * 0.07}s` }}>
              <div className="iec-service-card rounded-2xl border border-slate-100 bg-white p-4 shadow-sm h-full">
                <div className="text-2xl mb-2">{s.emoji}</div>
                <h3 className="text-sm font-semibold mb-1">{s.label}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════ DIFFÉRENTIEL ══════════════════════ */}
      <section className="bg-slate-900 text-white py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-semibold text-center mb-2">
            Pas une appli. Un vrai assistant personnel.
          </h2>
          <p className="text-sm text-slate-400 text-center mb-8 max-w-xl mx-auto">
            Wecasa fait le ménage. TaskRabbit monte vos meubles. Il est chouette, c'est une autre chose : un contact humain unique pour tout ce que les plateformes ne font pas.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: "👤",
                title: "Humain & local",
                desc: "Pas un algorithme. Une personne réelle qui connaît Nice, disponible sur WhatsApp en quelques secondes. Pas de compte à créer, pas d'appli.",
              },
              {
                icon: "🔁",
                title: "Tout-en-un",
                desc: "Courses, médicaments, voiturier, IT, bricolage — un seul contact pour tout. Pas besoin de jongler entre cinq plateformes différentes.",
              },
              {
                icon: "⚡",
                title: "Disponible le jour même",
                desc: "Intervention en moins d'1h pour la plupart des missions. 7j/7 de 8h à 22h, y compris week-ends et jours fériés.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-slate-800 rounded-2xl p-6 text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-sm font-bold mb-2">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ AVIS CLIENTS ══════════════════════ */}
      <section className="bg-orange-50 border-y border-orange-100 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="iec-reveal text-center mb-10">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => <span key={i} className="text-orange-400 text-2xl">★</span>)}
            </div>
            <p className="text-3xl font-bold text-slate-900">5 / 5</p>
            <p className="text-sm text-slate-500 mt-1">sur Google · Nice</p>
            <h2 className="text-xl md:text-2xl font-semibold mt-4">Ce que disent nos clients</h2>
            <a
              href="https://g.page/r/ilestchouette/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs text-orange-500 hover:underline"
            >
              Laisser un avis Google →
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {REVIEWS.map((r, i) => (
              <div key={r.name} className="iec-reveal bg-white rounded-2xl shadow-sm p-5 border border-orange-100" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(r.rating)].map((_, j) => <span key={j} className="text-orange-400 text-sm">★</span>)}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">"{r.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{r.name}</p>
                    <p className="text-xs text-slate-400">Nice</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                    <span className="text-xs text-slate-400">{r.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ DEVIS ══════════════════════ */}
      <section id="devis" className="bg-white border-y border-slate-100 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="iec-reveal max-w-2xl mx-auto text-center">
            <h2 className="text-xl md:text-2xl font-semibold mb-3">
              Un devis gratuit, adapté à ton besoin.
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Chaque mission est différente : explique-nous ce dont tu as besoin, où et quand,
              et on te répond rapidement avec un devis clair, sans engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={DEVIS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("devis_whatsapp")}
                className="inline-flex items-center justify-center rounded-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 text-sm font-semibold transition"
              >
                Demander un devis
              </a>
              <a
                href="mailto:allo@ilestchouette.fr?subject=Demande%20de%20devis"
                onClick={() => trackEvent("devis_email")}
                className="inline-flex items-center justify-center rounded-full border border-slate-300 hover:border-slate-400 px-6 py-3 text-sm font-semibold text-slate-700 transition"
              >
                Par email
              </a>
            </div>
          </div>

          <div className="mt-6 max-w-3xl mx-auto bg-orange-50 border border-orange-200 rounded-2xl px-5 py-4 flex gap-4 items-start">
            <span className="text-2xl flex-shrink-0">💡</span>
            <div>
              <p className="text-sm font-semibold text-slate-800">Crédit d'impôt 50 % possible</p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Certains services Il est chouette (accompagnement, aide administrative, bricolage, dépannage informatique)
                peuvent ouvrir droit au crédit d'impôt services à la personne — soit la moitié du montant remboursée.
                Contactez-nous pour en savoir plus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════ COMMENT ÇA MARCHE ══════════════════════ */}
      <section id="how" className="max-w-6xl mx-auto px-4 py-12 md:py-16 space-y-8">
        <h2 className="iec-reveal text-xl md:text-2xl font-semibold text-center">
          Comment ça marche ?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { num: "1", title: "Tu nous contactes", desc: "Par téléphone, WhatsApp ou via ton hôtel / résidence partenaire. Tu expliques ce dont tu as besoin." },
            { num: "2", title: "On trouve le bon coursier", desc: "On regarde les disponibilités en temps réel et on confie ta mission à un coursier chouette à proximité." },
            { num: "3", title: "Tu es livré & rassuré", desc: "Le coursier t'appelle si besoin, livre en main propre et peut saisir un code de validation pour sécuriser la livraison." },
          ].map((step, i) => (
            <div key={step.num} className="iec-reveal bg-white rounded-2xl shadow-sm p-5" style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-xs font-bold text-orange-600 mb-3">
                {step.num}
              </div>
              <h3 className="text-sm font-semibold mb-1">{step.title}</h3>
              <p className="text-xs text-slate-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════ FAQ ══════════════════════ */}
      <section id="faq" className="bg-white border-t border-slate-100 py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className="iec-reveal text-center mb-10">
            <h2 className="text-xl md:text-2xl font-semibold">Questions fréquentes</h2>
            <p className="text-sm text-slate-500 mt-1">Tout ce que vous voulez savoir sur nos services à Nice.</p>
          </div>

          <div className="flex flex-col gap-3">
            {FAQ.map((item, i) => (
              <div key={i} className="iec-reveal" style={{ transitionDelay: `${i * 0.07}s` }}>
                <div className={`rounded-2xl border transition-shadow ${openFaq === i ? "border-orange-200 shadow-md" : "border-slate-100 shadow-sm"} bg-white overflow-hidden`}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full text-left px-5 py-4 flex justify-between items-start gap-4 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-slate-800 leading-snug">{item.q}</span>
                    <span className={`text-orange-500 text-xl flex-shrink-0 leading-none transition-transform duration-200 ${openFaq === i ? "rotate-45" : ""}`}>+</span>
                  </button>
                  <div style={{ maxHeight: openFaq === i ? 300 : 0, overflow: "hidden", transition: "max-height 0.3s ease" }}>
                    <div className="px-5 pb-4 text-xs text-slate-500 leading-relaxed border-t border-slate-50">
                      <div className="pt-3">{item.a}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ TOURIST BOOK ══════════════════════ */}
      <section id="tourist-book" className="bg-orange-50 border-y border-orange-100 py-12 md:py-16">
        <div className="iec-reveal max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
          <div className="text-5xl flex-shrink-0">📘</div>
          <div className="flex-1 space-y-3 text-center md:text-left">
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-orange-500">Nos projets</span>
            <h2 className="text-xl md:text-2xl font-semibold">Créateurs de Tourist Book</h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
              Il est chouette est à l&apos;origine de Tourist Book : le livret d&apos;accueil digital pour les hôtes et
              conciergeries de la Côte d&apos;Azur, et le cahier de consignes digital pour les hôtels.
            </p>
          </div>
          <a
            href="https://tourist-book.com"
            target="_blank"
            rel="noopener"
            onClick={() => trackEvent("click_tourist_book")}
            className="flex-shrink-0 inline-flex items-center justify-center rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-6 py-3 transition"
          >
            Découvrir le projet →
          </a>
        </div>
      </section>

      {/* ══════════════════════ COMMERCANT PARTENAIRE ══════════════════════ */}
      <section className="bg-slate-900 text-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="iec-reveal flex flex-col md:flex-row items-center gap-8 md:gap-16">
            {/* Texte */}
            <div className="flex-1 space-y-4">
              <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-orange-400">Commerçants & restaurants</span>
              <h2 className="text-xl md:text-2xl font-semibold leading-snug">
                Rejoignez le réseau<br className="hidden md:block" /> Il est chouette
              </h2>
              <p className="text-sm text-slate-300 max-w-md leading-relaxed">
                Vous êtes restaurateur, pharmacien, fleuriste, épicier ? Référencez votre commerce sur notre plateforme et recevez des commandes livrées par nos coursiers. Gratuit pour s'inscrire.
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                {[
                  "✅ Visibilité auprès de nos clients à Nice",
                  "🚴 Vos commandes livrées par nos coursiers",
                  "📲 Notifications en temps réel",
                  "🤝 Accompagnement personnalisé",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* CTA card */}
            <div className="iec-reveal flex-shrink-0 w-full md:w-auto" style={{ transitionDelay: "0.15s" }}>
              <div className="bg-white text-slate-900 rounded-3xl shadow-xl px-8 py-8 flex flex-col items-center gap-4 md:w-80">
                <div className="text-4xl">🏪</div>
                <h3 className="text-base font-bold text-center">Devenir commerçant partenaire</h3>
                <p className="text-xs text-slate-500 text-center leading-relaxed">
                  Inscription gratuite · Validation sous 48h · On vous appelle pour vous accompagner
                </p>
                <Link
                  href="/commercant"
                  className="w-full inline-flex items-center justify-center rounded-full bg-[#f7901d] hover:bg-orange-600 text-white text-sm font-bold px-6 py-3 shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
                  onClick={() => trackEvent("click_devenir_commercant")}
                >
                  S'inscrire gratuitement →
                </Link>
                <a
                  href="mailto:allo@ilestchouette.fr"
                  className="text-xs text-slate-400 hover:text-orange-500 transition-colors"
                >
                  Une question ? allo@ilestchouette.fr
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════ CONTACT / CTA FINAL ══════════════════════ */}
      <section id="contact" className="bg-slate-900 text-slate-50 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-14 flex flex-col md:flex-row items-start gap-10">
          <div className="iec-reveal flex-1 space-y-3">
            <h2 className="text-xl md:text-2xl font-semibold">
              Envie d'essayer Il est chouette ?
            </h2>
            <p className="text-sm text-slate-300">
              Contacte-nous pour ta prochaine course ou pour devenir coursier.
              Nous sommes basés à Nice et nous développons la communauté pas à pas.
            </p>
            <p className="text-sm">
              📞 <span className="font-semibold">06 95 42 73 12</span>
              <br />
              💬 WhatsApp : <span className="font-semibold">06 95 42 73 12</span>
              <br />
              ✉️ Email : <span className="font-semibold">allo@ilestchouette.fr</span>
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-slate-400">Suivre Il est chouette :</span>
              <a href="https://www.instagram.com/ilestchouette" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-[13px] hover:bg-orange-500 cursor-pointer transition-colors">IG</a>
              <a href="https://www.facebook.com/ilestchouette" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-[13px] hover:bg-orange-500 cursor-pointer transition-colors">f</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-[13px] hover:bg-orange-500 cursor-pointer transition-colors" onClick={() => trackEvent("click_whatsapp_footer")}>WA</a>
            </div>
          </div>

          <div className="iec-reveal flex-1 flex flex-col gap-3" style={{ transitionDelay: "0.1s" }}>
            <Link href="/operateur" className="inline-flex items-center justify-center rounded-full bg-white text-slate-900 text-sm px-6 py-2.5 font-semibold shadow-md cursor-pointer hover:-translate-y-0.5 transition-transform" onClick={() => trackEvent("click_connexion_operateur_footer")}>
              Connexion opérateur
            </Link>
            <Link href="/coursier" className="inline-flex items-center justify-center rounded-full border border-slate-600 text-sm px-6 py-2.5 font-semibold cursor-pointer hover:-translate-y-0.5 transition-transform" onClick={() => trackEvent("click_candidature_coursier_footer")}>
              Envoyer ma candidature coursier
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════ FOOTER ══════════════════════ */}
      <footer className="bg-slate-950 text-slate-400 text-[11px]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Il est chouette — SASU · SIREN 942 069 949 · Nice, France</p>
          <div className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-slate-200">Mentions légales</Link>
            <Link href="/operateur" className="hover:text-slate-200">Espace opérateur</Link>
            <Link href="/coursier" className="hover:text-slate-200">Espace coursier</Link>
            <Link href="/commercant" className="hover:text-slate-200">Espace commerçant</Link>
          </div>
        </div>
      </footer>

      {/* ══════════════════════ STICKY WHATSAPP (mobile) ══════════════════════ */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-3 rounded-full shadow-xl transition-transform hover:-translate-y-0.5 md:hidden"
        onClick={() => trackEvent("click_whatsapp_sticky")}
        aria-label="Commander sur WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white flex-shrink-0">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.127 1.534 5.857L.057 23.998l6.305-1.654A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.882a9.858 9.858 0 01-5.03-1.378l-.36-.214-3.742.981 1-3.648-.235-.374A9.855 9.855 0 012.118 12C2.118 6.534 6.534 2.118 12 2.118S21.882 6.534 21.882 12 17.466 21.882 12 21.882z"/>
        </svg>
        WhatsApp
      </a>

      <style>{`
        /* ── Scroll reveal ── */
        .iec-reveal {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .iec-reveal.iec-visible {
          opacity: 1;
          transform: translateY(0);
        }
        /* ── Service card hover ── */
        .iec-service-card {
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .iec-service-card:hover {
          box-shadow: 0 8px 24px rgba(249,115,22,0.15);
          transform: translateY(-3px);
        }
        /* ── Hero float ── */
        @keyframes iec-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </main>
  );
}
