import type { CampsiteConfig } from "../types";

/**
 * See-Camping am Grundlsee — honest, source-grounded config (caged build).
 * Quelle: raw/digest (eigene Website campinggrundlsee.at). Bildarmut: nur 3 starke,
 * provenienz-gebundene Fotos vorhanden → bewusst schlanke, ehrliche Belegung
 * (Hero + Camping-Spotlight; Pillars/Galerie/Saison ehrlich ausgeblendet).
 */
const IMG = "/campsites/campinggrundlsee";

const campinggrundlsee: CampsiteConfig = {
  name: "See-Camping am Grundlsee",
  shortName: "See-Camping",
  slug: "campinggrundlsee",
  ort: "Gößl am Grundlsee",
  region: "Salzkammergut",
  brandKind: "Stellplatz",
  see: "Grundlsee",
  regionLong: "Ausseerland · Salzkammergut · Steiermark · Österreich",

  // ⛔ KEIN theme-Feld (Original-Palette). heroVariant immer "center".
  heroVariant: "center",

  claim: "Direkt am Grundlsee — ganz ohne Reservierung",
  claimEmphasis: "am Grundlsee",
  emailDetail: "euer kleiner Stellplatz mit nur zehn Plätzen direkt am Grundlsee",
  intro:
    "Umgeben von der glitzernden Wasserlandschaft des Grundlsees liegt unser kleiner Stellplatz mit nur zehn Plätzen — kontaktlos, unkompliziert und mit dem Toten Gebirge als Kulisse.",

  statement: {
    text: "Mit nur zehn Stellplätzen bleibt es hier ruhig, privat und nie überlaufen.",
    emphasis: "nur zehn Stellplätzen",
  },

  // Keine Pillars: nur 3 starke Fotos vorhanden, alle anderswo platziert → Sektion blendet sich ehrlich aus.
  pillars: [],

  usps: [
    "Direkt am Grundlsee",
    "Nur zehn Stellplätze",
    "Hunde kostenlos",
    "Strom am Platz",
    "Keine Reservierung",
  ],

  trust: {
    heading: "Klein, ruhig und direkt am Ufer",
    headingEmphasis: "direkt am Ufer",
    intro:
      "Nur zehn Plätze, von einer Laubhecke gegen die Straße geschützt, mit Blick über den Grundlsee und das Tote Gebirge. Kein Trubel, keine Reservierung — wer Ruhe und kurze Wege zum Wasser sucht, ist hier richtig.",
  },

  awards: [],

  // Keine Saison-Angabe in der Quelle → Feld weglassen (nichts erfinden).

  hero: {
    aerial: {
      src: `${IMG}/hero-luftbild.webp`,
      alt: "Luftaufnahme des See-Camping am Grundlsee mit Stellplatz, Uferpromenade und See",
    },
  },

  camping: {
    heading: "Zehn Plätze, ein See, kein Papierkram",
    intro:
      "Unser Stellplatz funktioniert kontaktlos und ohne Rezeption: Du wählst vor Ort einen der zehn nummerierten Plätze und rufst kurz an. Hunde kostenlos, Strom am Platz, das Seeufer nur Schritte entfernt.",
    features: [
      {
        title: "Komm an, wähl deinen Platz",
        text: "Zehn nummerierte Plätze, keine Rezeption: Du suchst dir vor Ort einen freien aus und meldest dich kurz telefonisch an — den Rest klärt ihr am Telefon.",
        image: {
          src: `${IMG}/camping-stellplatz.webp`,
          alt: "Camper am Wohnmobil auf dem Stellplatz am Grundlsee",
        },
      },
      {
        title: "Morgenstimmung am See",
        text: "Wenn der Nebel über dem Grundlsee aufzieht und die Gipfel des Toten Gebirges erscheinen — der beste Grund, früh aus dem Schlafsack zu kommen.",
        image: {
          src: `${IMG}/grundlsee-morgennebel.webp`,
          alt: "Morgennebel über dem Grundlsee mit den Bergen des Toten Gebirges",
        },
      },
    ],
  },

  anreise: {
    heading: "Anfahrt nach Gößl",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A9 bis Liezen, weiter über Bad Aussee nach Grundlsee und am Ufer entlang bis Gößl — der Stellplatz liegt direkt an der Seepromenade.",
      },
      {
        title: "Mit der Bahn",
        text: "Bahnhof Bad Aussee an der Salzkammergutbahn, von dort rund 15 Minuten weiter mit Bus oder Taxi nach Gößl.",
      },
      {
        title: "Am Wasser",
        text: "Die Anlegestelle der Grundlsee-Schifffahrt liegt nur 50 Meter entfernt, Boots- und SUP-Verleih in unmittelbarer Nähe.",
      },
    ],
  },

  // Galerie: keine vier ungenutzten Fotos vorhanden → leer, Sektion blendet sich ehrlich aus.
  galerie: {
    heading: "Eindrücke vom Grundlsee",
    headingEmphasis: "Grundlsee",
    intro: "Ein paar Aufnahmen vom Platz und vom See.",
    tag: "Gößl am Grundlsee",
    images: [],
  },

  booking: {
    heading: "Ruf an und sichere dir deinen Platz",
    headingEmphasis: "deinen Platz",
    intro:
      "Reserviert wird hier nicht — du wählst deinen Platz vor Ort und meldest dich kurz telefonisch. Die aktuelle Auslastung erfährst du jederzeit per Anruf.",
    pricesArePlaceholder: false,
    priceNote:
      "Preise pro Person & Nacht — Erwachsene € 11 (inkl. € 3 Kur- und Tourismusabgabe), Kinder von 3 bis 14 Jahren € 4. Dazu je Nacht: Fahrzeug € 5, Zelt (bis 3 Pers.) € 5, Strom € 4. Keine Reservierung — Platz vor Ort wählen.",
    highlight: {
      title: "Keine Reservierung",
      text: "Die Plätze wechseln täglich am Vormittag — der beste Moment, um einen freien zu ergattern.",
    },
    categories: [
      { id: "erwachsene", label: "Erwachsene", perNight: 11, perExtraGuest: 11 },
      { id: "kinder", label: "Kinder (3–14 J.)", perNight: 4, perExtraGuest: 4 },
      { id: "fahrzeug", label: "Fahrzeug", perNight: 5 },
    ],
  },

  kontakt: {
    tel: "+43 664 133 0634",
    telHref: "tel:+436641330634",
    adresse: "Gößl · 8993 Grundlsee · Steiermark",
    coords: { lat: 47.6385027, lng: 13.9022535 },
  },

  languages: ["DE", "EN", "CS"],

  nav: [
    { label: "Stellplatz", href: "#camping" },
    { label: "Anreise", href: "#anreise" },
    { label: "Preise", href: "#booking" },
  ],
};

export default campinggrundlsee;
