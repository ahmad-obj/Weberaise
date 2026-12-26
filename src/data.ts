export const whatsapp = "https://wa.me/923259622759";
export const phone = "+92 325 9622759";
export const socials = [
  ["LinkedIn", "https://www.linkedin.com/company/140193912/"],
  ["Instagram", "https://instagram.com/weberaise"],
];
export const nav = ["Work", "Services", "About", "Contact"];
export interface Project {
  slug: string;
  title: string;
  category: string;
  url: string;
  intro: string;
  detail: string;
  alt: string;
  tone: string;
  still: number;
}
export const projects: Project[] = [
  {
    slug: "porsche-911-gt3-r",
    title: "Porsche 911 GT3 R",
    category: "3D automotive experience",
    url: "https://3dcarweb.manbtd0.workers.dev",
    intro:
      "What changes when a race car stands still? The light, the perspective, and the paint.",
    detail:
      "We built a dark virtual studio around the 911 GT3 R. As the camera travels around the body, bright rings trace its contours. The same light falls across each livery, so you can compare finishes without losing your bearings.",
    alt: "Golden 911 GT3 R under white studio light arches",
    tone: "#ffbc48",
    still: 7,
  },
  {
    slug: "sound-angels",
    title: "Sound Angels",
    category: "3D product experience",
    url: "https://coil-head-phones3d.vercel.app",
    intro:
      "A headphone product page that puts finishes and construction within a turn of the dial.",
    detail:
      "We designed a rotating lineup of headphones so visitors can bring a finish to the front. Further down, the view moves inside the ear cup to show the angle of the driver and how the parts fit together.",
    alt: "Graphite and blue headphones on the Sound Angels website",
    tone: "#a5bfff",
    still: 9,
  },
  {
    slug: "playstation-collection",
    title: "PlayStation CD Collection",
    category: "Interactive collection",
    url: "https://playstation1cds.manbtd0.workers.dev/collection",
    intro:
      "A collection you can browse the way you might flip through a shelf of games.",
    detail:
      "We made the disc artwork the starting point. Each choice brings one title into focus, reveals its release details and offers a closer look at the game. A change of scale takes you from the whole collection to a single disc.",
    alt: "PlayStation game discs arranged around Final Fantasy VII",
    tone: "#c8e6ac",
    still: 11,
  },
];
export const poster = (slug: string) =>
  "/media/" + slug + "/showcase-poster.webp";
export const services = [
  {
    name: "Web design & development",
    short: "A new website",
    description:
      "We map out what visitors need to find, design the pages around those decisions, then build a responsive site you can keep up to date.",
    scope:
      "Site planning, UX and UI design, development, CMS setup and launch testing.",
    path: "M4 5h32v30H4zM4 13h32M9 9h1m3 0h1M10 19h11v10H10zm16 0h4m-4 5h4",
  },
  {
    name: "Website redesign",
    short: "A fresh start",
    description:
      "If your business has outgrown its site, we review what still works, rethink the confusing parts and move the content worth keeping.",
    scope:
      "Site audit, navigation, visual design, content migration and redirects.",
    path: "M34 18A14 14 0 0 0 9 11l-3 5m0-10v10h10M6 22a14 14 0 0 0 25 7l3-5m0 10V24H24",
  },
  {
    name: "Landing pages",
    short: "A campaign",
    description:
      "Give one offer a page of its own. We shape the message, bring supporting evidence forward and make the next step easy to take.",
    scope:
      "Copy direction, responsive design, development and conversion tracking.",
    path: "M5 6h30v28H5zM5 13h30M12 20h16M16 27h8",
  },
  {
    name: "E-commerce & integrations",
    short: "An online store",
    description:
      "We design how people browse, compare and buy, then connect the storefront to the systems that handle products, payments and orders.",
    scope:
      "Storefront design, product pages, checkout flows and business integrations.",
    path: "M7 13h26l2 22H5zM14 17V10a6 6 0 0 1 12 0v7",
  },
  {
    name: "Optimization & support",
    short: "A faster site",
    description:
      "When a site feels slow or a key page is hard to find, we trace the problem, make targeted changes and check the result.",
    scope:
      "Performance improvements, technical SEO, analytics and ongoing updates.",
    path: "M5 31a17 17 0 1 1 30 0H5zm15-7 8-10M10 23h2M20 11v2M28 23h2",
  },
];
