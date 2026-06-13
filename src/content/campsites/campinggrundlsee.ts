import type { CampsiteConfig } from "../types";

/**
 * See-Camping Grundlsee — Stellplatz am See "KEINE RESERVIERUNG", Gößl am Grundlsee, Steiermark.
 * Quelle: eigene Website campinggrundlsee.at (raw/digest, v. a. pages/01.md) + Google-Maps-Koordinaten.
 * BILDLAGE: nur 3 belegbare, verschiedene Fotos dieses Platzes (heroOk-Luftaufnahme, Paar am Wohnmobil,
 * Drohnen-Panorama des Grundlsees aus dem eigenen Homepage-Video). Bild-hungrige Grid-Sektionen
 * (Pillars/Camping-Features/Galerie) füllen sich mit den verbleibenden 2 Bildern NICHT sauber
 * → bewusst leer (Sektion blendet sich ehrlich aus), statt halbe/gecroppte Raster zu zeigen.
 * Verwendet: Hero (Luftaufnahme) + Breather (Seepanorama). Das Paar-am-Wohnmobil-Foto bleibt ungenutzt,
 * weil kein Einzelbild-Slot es im Hochformat sauber trägt (siehe REPORT).
 * PREISE: real à-la-carte pro Person/Einheit aus pages/01.md → pricesArePlaceholder: false.
 */
const IMG = "/campsites/campinggrundlsee";

const campinggrundlsee: CampsiteConfig = {
  name: "See-Camping Grundlsee",
  shortName: "Grundlsee",
  slug: "campinggrundlsee",
  ort: "Gößl am Grundlsee",
  region: "Steiermark",
  brandKind: "Stellplatz am See",
  see: "Grundlsee",
  regionLong: "Ausseerland · Salzkammergut · Steiermark",

  // KEIN theme-Feld (Original-Palette), heroVariant immer "center".
  heroVariant: "center",

  claim: "Einfach ankommen, direkt am Grundlsee",
  claimEmphasis: "am Grundlsee",
  emailDetail: "eure Lage mit nur zehn Stellplätzen direkt am Grundlsee",
  intro:
    "Ein kleiner Stellplatz mit nur zehn Plätzen, direkt am Ufer des Grundlsees: kontaktlos, ohne Reservierung und mit Blick über den See bis zum Toten Gebirge — du kommst an, suchst dir deinen Platz und bist da.",

  statement: {
    text: "Mit nur zehn Plätzen beginnt der Grundlsee fast direkt hinter deinem Vorzelt.",
    emphasis: "fast direkt",
  },

  // Keine zwei weiteren belegbaren Pillar-Motive (Luftaufnahme = Hero, Seepanorama = Breather)
  // → leer, damit das 3-spaltige Raster nicht halb leer steht. Sektion blendet sich aus.
  pillars: [],

  usps: [
    "Direkter Seezugang",
    "Stromanschluss am Platz",
    "Hunde gratis erlaubt",
    "Nur zehn Stellplätze",
    "Ohne Reservierung",
  ],

  trust: {
    heading: "Klein, ruhig und direkt am Wasser",
    headingEmphasis: "direkt am Wasser",
    intro:
      "Nur zehn nummerierte Stellplätze, kein Trubel, keine Rezeption: Du rufst an, ob frei ist, suchst dir vor Ort deinen Platz und genießt den freien Blick über den Grundlsee bis zu den Gipfeln des Toten Gebirges.",
  },

  awards: [],

  // Quelle nennt keine konkreten Saison-Daten → saison bewusst weggelassen (nichts erfinden).

  hero: {
    aerial: {
      src: `${IMG}/hero-grundlsee-luftaufnahme.webp`,
      alt: "Luftaufnahme: See-Camping Grundlsee am Ufer des Grundlsees mit Kreisverkehr und Uferpromenade",
    },
  },

  // Full-Bleed-Atempause: Drohnen-Panorama des Grundlsees (eigenes Homepage-Video von Inhaber
  // Syen Andreas, zeigt den See, an dem der Platz liegt). Querformat → trägt das Band sauber.
  breather: {
    image: {
      src: `${IMG}/breather-grundlsee-morgennebel.webp`,
      alt: "Morgennebel über dem Grundlsee mit den umliegenden Bergen des Salzkammerguts",
    },
    line: "Stille Morgen über dem Grundlsee.",
  },

  // Keine weiteren belegbaren Feature-Fotos → features leer (CampingFeatures blendet sich aus).
  camping: {
    heading: "Camping am Grundlsee",
    intro:
      "Wiesen- und Schotterplätze direkt am Seeufer — kontaktlos, ruhig und mit kurzem Weg ins Wasser.",
    features: [],
  },

  // Einzige Ausnahme vom Quellzwang: allgemein bekanntes Routing ins Ausseerland.
  anreise: {
    heading: "Anfahrt nach Gößl",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die B145 Salzkammergut-Straße bis Bad Aussee, dann am Grundlsee entlang bis ans Ostufer nach Gößl — der Stellplatz liegt direkt an der Seepromenade.",
      },
      {
        title: "Mit der Bahn",
        text: "Der Bahnhof Bad Aussee liegt rund 10 km entfernt; von dort bringt dich ein regionaler Bus oder ein Taxi in wenigen Minuten nach Grundlsee.",
      },
      {
        title: "Mit dem Flugzeug",
        text: "Die Flughäfen Salzburg und Graz sind je rund 100 km entfernt — von dort weiter mit dem Mietwagen ins Ausseerland.",
      },
    ],
  },

  // Galerie braucht 4 belegbare Fotos — nur Hero + Breather vorhanden → images leer (Sektion blendet sich aus).
  galerie: {
    heading: "Eindrücke vom Grundlsee",
    headingEmphasis: "Grundlsee",
    intro: "Ein paar Eindrücke vom Platz und vom See.",
    tag: "Direkt am Grundlsee",
    images: [],
  },

  booking: {
    heading: "Sichere dir deinen Platz am Grundlsee",
    headingEmphasis: "am Grundlsee",
    intro:
      "Es gibt keine Reservierung: Ruf einfach an, ob frei ist, such dir vor Ort deinen Platz und melde dich kurz telefonisch zur Anmeldung.",
    pricesArePlaceholder: false,
    priceNote:
      "Tarif à la carte pro Nacht: Erwachsene € 11 (inkl. € 3 Kur- und Tourismusabgabe), Kind 3–14 J. € 4, Fahrzeug € 5, Zelt € 5, Strom € 4. Beispiel: 2 Erwachsene + Wohnmobil = € 27.",
    highlight: {
      title: "Direkt am Grundlsee",
      text: "Vom Stellplatz sind es nur wenige Schritte ans Seeufer.",
    },
    categories: [
      { id: "erwachsene", label: "Erwachsene", perNight: 11 },
      { id: "kind", label: "Kind (3–14 J.)", perNight: 4 },
      { id: "fahrzeug", label: "Fahrzeug", perNight: 5 },
    ],
  },

  kontakt: {
    tel: "+43 664 133 0634",
    telHref: "tel:+436641330634",
    mail: "office@sawerbung.at",
    adresse: "Gößl · 8993 Grundlsee · Österreich",
    coords: { lat: 47.6385027, lng: 13.9022535 },
  },

  languages: ["DE", "EN", "CS"],

  nav: [
    { label: "Der Platz", href: "#top" },
    { label: "Anfahrt", href: "#anreise" },
    { label: "Preise & Anfrage", href: "#booking" },
  ],
};

export default campinggrundlsee;
