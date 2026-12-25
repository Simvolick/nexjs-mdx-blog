export const SITE = "https://www.klimy.co";
export const MAGAZINE = "Klimy Magazine";
export const AUTHOR = "Klim Yadrintsev";
export const AUTHOR_PATH = "/klim-yadrintsev";
export const BOOKING = "https://calendly.com/klimyadrintsev/meeting";
export const INSTAGRAM = "https://www.instagram.com/klimyadrintsev/";
export const INSTAGRAM_DM = "https://ig.me/m/klimyadrintsev";
/** Public contact address. Email links stay hidden while this is empty. */
export const EMAIL: string = "";
/** Calendly stores the campaign with the booking, so each call shows which page it came from. */
export const bookingFrom = (page: string) => `${BOOKING}?utm_source=klimy.co&utm_campaign=${page}`;
/** The one offer, worded the same everywhere. */
export const CALL = "Book your free 30-minute call";
export const CALL_GIFT = "You get a full strategy for your ads.";
export const START = "Start working with me";

export const PROFILES = [
  "https://www.linkedin.com/in/klim-yadrintsev/",
  INSTAGRAM,
  "https://www.youtube.com/@KlimYadrintsev",
];

export const person = {
  "@type": "Person",
  "@id": `${SITE}${AUTHOR_PATH}#person`,
  name: AUTHOR,
  url: `${SITE}${AUTHOR_PATH}`,
  image: `${SITE}/klim-yadrintsev.jpg`,
  jobTitle: "Facebook and Instagram ads manager",
  sameAs: PROFILES,
};

export const publisher = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: MAGAZINE,
  url: `${SITE}/magazine`,
  logo: `${SITE}/icon.svg`,
  founder: { "@id": person["@id"] },
  sameAs: PROFILES,
};

/** Tells Google which name to show for the site. It belongs on the homepage only. */
export const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: `${SITE}/`,
  name: AUTHOR,
  alternateName: [MAGAZINE, "klimy.co"],
  inLanguage: "en",
  publisher: { "@id": publisher["@id"] },
};

/** Serialise JSON-LD so article text can never close the script tag. */
export const jsonLd = (data: object) =>
  JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
