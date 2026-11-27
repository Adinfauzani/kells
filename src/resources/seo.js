// IMPORTANT: Replace with your own domain address - it's used for SEO in meta tags and schema
const baseURL = process.env.appurl || "https://kellentertainment.com";

// metadata for pages
const meta = {
  home: {
    path: "/",
    title: "KELL Entertainment — Creative Media & Entertainment",
    description:
      "KELL Entertainment is a creative media and entertainment studio producing podcasts, video series, and immersive digital experiences. Discover our productions, shows, and creative philosophy.",
    image: "/images/og/home.jpg",
    canonical: "https://kellentertainment.com",
    robots: "index,follow",
    alternates: [{ href: "https://kellentertainment.com", hrefLang: "en" }],
  },
};

// default schema data
const schema = {
  logo: "/trademarks/icon-dark.svg",
  type: "Organization",
  name: "KELL Entertainment",
  description: meta.home.description,
  email: "hello@kellentertainment.com",
  url: "https://kellentertainment.com",
  sameAs: [
    "https://instagram.com/kellentertainment",
    "https://youtube.com/@kellentertainment",
    "https://tiktok.com/@kellentertainment",
    "https://linkedin.com/company/kellentertainment",
  ],
};

export { meta, schema, baseURL };
