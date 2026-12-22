export const TOPICS = {
  "facebook-ads": {
    name: "Facebook ads",
    title: "Facebook and Instagram Ads for Small Businesses",
    intro: "What Facebook and Instagram ads cost, how to set them up and how to know if they pay. I use figures from my own accounts where I have them.",
  },
  failures: {
    name: "Failures",
    title: "Failed Ads: What Went Wrong and What It Cost",
    intro: "Money that went nowhere. $673 of it was mine, and the budgets at Uber, eBay and Adidas were much bigger.",
  },
  crm: {
    name: "CRM",
    title: "CRM Marketing for Small Businesses",
    intro: "Getting people to buy from you again: what to send after the first order, how fast to reply and which loyalty schemes to skip.",
  },
  opinion: {
    name: "Opinion",
    title: "Opinion: Klim Yadrintsev on Ads and Retail",
    intro: "What I think about ads, consultants and online retail after eight years of running a fashion retailer.",
  },
} as const;

export type Topic = keyof typeof TOPICS;

export type Article = {
  slug: string;
  /** Search title, keyword first, 60 characters or fewer. */
  seoTitle: string;
  /** Headline a reader sees. */
  title: string;
  dek: string;
  description: string;
  topic: Topic;
  /** Topics this story also belongs to. */
  also?: Topic[];
  keyword: string;
  published: string;
  /** Set only after a real change to the content. */
  updated?: string;
  minutes: number;
  hero: { src: string; alt: string; credit: string };
  related: string[];
  offer: { title: string; text: string };
};

/** Newest or most important first: the first entry leads the magazine. */
export const articles: Article[] = [
  {
    slug: "facebook-ads-clicks-but-no-sales",
    seoTitle: "Facebook Ads: Clicks but No Sales After Spending $673",
    title: "I spent $673 on Facebook ads and got zero orders",
    dek: "I got 1,333 clicks and ten carts, and nobody paid. Here are the numbers and the four mistakes behind them.",
    description: "I spent $673 on Facebook ads and got 1,333 clicks but no sales. The numbers at each step, what I did wrong and what to check in your own store.",
    topic: "failures",
    also: [
      "facebook-ads",
    ],
    keyword: "facebook ads clicks but no sales",
    published: "2026-12-22",
    minutes: 7,
    hero: {
      src: "/magazine/empty-ice.jpg",
      alt: "Old drawing of a hunter and his dog at the edge of a wide, almost empty frozen river",
      credit: "Follower of Hendrick Avercamp, Winter Landscape with a Hunter and his Dog, 17th century. The Metropolitan Museum of Art, New York. Public domain.",
    },
    related: [
      "wasted-ad-spend",
      "facebook-ads-for-clothing-brands",
      "good-roas-for-meta-ads",
    ],
    offer: {
      title: "If you’re getting clicks and no customers",
      text: "We can open the ad account together and look for the step where people drop out. I’ll tell you what I would fix first.",
    }
  },
  {
    slug: "wasted-ad-spend",
    seoTitle: "Wasted Ad Spend: What Uber, eBay and Adidas Found Out",
    title: "Uber cut two-thirds of its ad spend. The installs kept coming.",
    dek: "eBay was paying for people who typed “eBay”. Adidas found out when Google broke. You can find out for much less.",
    description: "Uber, eBay and Adidas paid for sales they would have got anyway. How they found out, and how to look for wasted ad spend in your own account.",
    topic: "failures",
    also: [
      "opinion",
    ],
    keyword: "wasted ad spend",
    published: "2026-12-22",
    minutes: 6,
    hero: {
      src: "/magazine/gold-coin.jpg",
      alt: "Both faces of an old gold Venetian coin with a hole near the rim",
      credit: "A Venetian gold zecchino, 1659–75, with a hole in it. The Metropolitan Museum of Art, New York. Public domain.",
    },
    related: [
      "facebook-ads-clicks-but-no-sales",
      "good-roas-for-meta-ads",
      "facebook-ads-management-fees",
    ],
    offer: {
      title: "I’ll go through your ads with you",
      text: "We’ll start with anything I think you should switch off. After that we can talk about whether to spend more.",
    }
  },
  {
    slug: "facebook-ads-cost",
    seoTitle: "How Much Do Facebook Ads Cost? What I Paid in 2026",
    title: "I paid 22 cents for one Facebook click and $1.18 for another",
    dek: "What I paid, what dentists, gyms and restaurants pay, and the only sum that tells you if it’s worth it for you.",
    description: "How much Facebook ads cost in 2026: my own click prices, average click and lead costs by type of business, and how to set a first budget.",
    topic: "facebook-ads",
    keyword: "how much do facebook ads cost",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/badminton.jpg",
      alt: "Illustration of a badminton player in red shorts stretching for a shot on a green court",
      credit: "Badminton illustration from our work with Hong Kong Parkview.",
    },
    related: [
      "facebook-ads-management-fees",
      "good-roas-for-meta-ads",
      "facebook-ads-clicks-but-no-sales",
    ],
    offer: {
      title: "Find out what a customer would cost you",
      text: "Tell me what you sell and what you keep from a sale. We’ll work out on the call if ads can pay for themselves, and how much to risk on the first test.",
    }
  },
  {
    slug: "facebook-ads-management-fees",
    seoTitle: "Facebook Ads Management Fees: 7 Agencies’ Real Prices",
    title: "Seven agencies that publish what they charge for Facebook ads",
    dek: "47 out of 50 hide the price. These seven don’t, and one “15% fee” turns out to be 97.5% on a small budget.",
    description: "Facebook ads management fees from seven agencies that publish them, what the fee leaves out, and how to add up your first three months.",
    topic: "facebook-ads",
    keyword: "facebook ads management fees",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/grand-hotel.jpg",
      alt: "Black and white photo of skaters on an ice rink below a large hotel in St Moritz",
      credit: "The Kurverein rink and the Palace Hotel, St Moritz, 1910. Photoglob-Wehrli, Swiss National Library. Public domain."
    },
    related: [
      "marketing-agency-vs-freelancer",
      "boost-post-vs-ads-manager",
      "good-roas-for-meta-ads"
    ],
    offer: {
      title: "I’ll give you a price for your business",
      text: "Tell me what you sell and what you spend on ads. I’ll send you a price in writing after the call, and you can compare it with the table above."
    }
  },
  {
    slug: "marketing-agency-vs-freelancer",
    seoTitle: "Marketing Agency vs Freelancer: Who Should Run Your Ads?",
    title: "I’m the freelancer, and sometimes you should hire the agency",
    dek: "£1,000 buys about one day from an agency or more than two days from a freelancer. Sometimes the one day is the better deal.",
    description: "Marketing agency vs freelancer: what £1,000 a month buys from each, when I would choose an agency, and how to keep your own ad account.",
    topic: "opinion",
    also: [
      "facebook-ads"
    ],
    keyword: "marketing agency vs freelancer",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/crowd-on-ice.jpg",
      alt: "Drawing of a crowd of skaters on a frozen river outside a city",
      credit: "Hans Bol, Ice skaters on the Amstel in Amsterdam, 1589. The Metropolitan Museum of Art, New York. Public domain."
    },
    related: [
      "facebook-ads-management-fees",
      "fashion-ecommerce-consultant",
      "facebook-ads-clicks-but-no-sales"
    ],
    offer: {
      title: "We can work out which one you need",
      text: "If I think you need an agency I’ll say so on the call. If you only need someone to run your Meta ads, I can do that."
    }
  },
  {
    slug: "boost-post-vs-ads-manager",
    seoTitle: "Boost Post vs Ads Manager: Which Is Worth Your Money?",
    title: "Why your boosted posts get likes and no customers",
    dek: "A boost mostly finds people who like and comment. For sales, use Ads Manager, even on a small budget.",
    description: "Boost post vs Ads Manager: what each can do, two tests with real costs, the Apple fee on iPhones, and how to set up a first campaign.",
    topic: "facebook-ads",
    keyword: "boost post vs ads manager",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/red-muff.jpg",
      alt: "Bright red feather muff photographed against a pale grey background",
      credit: "Muff, French, early 19th century. Feathers and wool. The Metropolitan Museum of Art, New York. Public domain."
    },
    related: [
      "facebook-ads-clicks-but-no-sales",
      "facebook-ads-management-fees",
      "facebook-ads-vs-instagram-ads"
    ],
    offer: {
      title: "If you’ve been boosting posts and want more customers",
      text: "I’ll look at the posts you’ve boosted and at your site, and tell you what to run instead."
    }
  },
  {
    slug: "good-roas-for-meta-ads",
    seoTitle: "Good ROAS for Meta Ads: How to Work Out Your Own",
    title: "The 10× on my homepage was ten sales",
    dek: "It’s true and I’m proud of it. It also tells you nothing about the return you need, so I made a calculator for that.",
    description: "A good ROAS for Meta ads depends on your margin and returns. Work out your break-even number with a free calculator and see why 10× can mislead.",
    topic: "opinion",
    also: [
      "facebook-ads",
    ],
    keyword: "good roas for meta ads",
    published: "2026-12-22",
    minutes: 6,
    hero: {
      src: "/magazine/dress-film.jpg",
      alt: "Three stills from a film of a model in a white Magda Butrym dress on a yacht quay",
      credit: "Stills from the Magda Butrym film we ran for Allure in June 2026.",
    },
    related: [
      "facebook-ads-clicks-but-no-sales",
      "facebook-ads-vs-instagram-ads",
      "wasted-ad-spend",
    ],
    offer: {
      title: "Work out your break-even with me",
      text: "Bring your average order, your margin and your return rate to the call, and we’ll see whether your ads make money after returns.",
    }
  },
  {
    slug: "facebook-ads-vs-instagram-ads",
    seoTitle: "Facebook Ads vs Instagram Ads: 717,342 Impressions Compared",
    title: "Instagram beat Facebook by 129% per view. I would still pay for both.",
    dek: "One ad for our boutique, 717,342 impressions, nearly five months. Facebook still brought slightly more visits in total.",
    description: "Facebook ads vs Instagram ads, using our own boutique’s figures. The same ad had 717,342 impressions and got 129% more visits per view on Instagram.",
    topic: "facebook-ads",
    keyword: "facebook ads vs instagram ads",
    published: "2026-12-22",
    minutes: 4,
    hero: {
      src: "/magazine/catalogue-looks.jpg",
      alt: "A model in a grey sports bra, shorts and blazer beside a pale blue T-shirt and matching shorts",
      credit: "The look that opened our Allure ad, with two examples from the catalogue.",
    },
    related: [
      "good-roas-for-meta-ads",
      "boost-post-vs-ads-manager",
      "facebook-ads-clicks-but-no-sales",
    ],
    offer: {
      title: "If you don’t want to read the reports",
      text: "I run Facebook and Instagram ads for small companies. Once a week I send you a short update in plain words, and you can have the full numbers if you want them.",
    }
  },
  {
    slug: "facebook-ads-for-clothing-brands",
    seoTitle: "Facebook Ads for Clothing Brands: How I Would Start",
    title: "If I started a clothing brand tomorrow, these would be my first ads",
    dek: "One campaign, one country and six ads you can shoot in a day, with a look at what Sézane and Reformation are running.",
    description: "Facebook ads for clothing brands: how to set up the account, how much to spend first and which six ads to shoot, from someone who managed $1M a year.",
    topic: "facebook-ads",
    keyword: "facebook ads for clothing brands",
    published: "2026-12-22",
    minutes: 7,
    hero: {
      src: "/magazine/fashion-plates.jpg",
      alt: "Two hand-coloured fashion plates of women in winter dress from 1799 and 1800",
      credit: "Nicolaus Heideloff’s Gallery of Fashion, London, 1799 and 1800. The Metropolitan Museum of Art, New York. Public domain.",
    },
    related: [
      "facebook-ads-clicks-but-no-sales",
      "facebook-ads-management-fees",
      "good-roas-for-meta-ads",
    ],
    offer: {
      title: "I can run the ads for your clothing brand",
      text: "I’ll set up the campaign, tell you what to photograph and keep an eye on what each customer costs you.",
    }
  },
  {
    slug: "loyalty-strategies-fashion-brands",
    seoTitle: "Loyalty Strategies for Fashion Brands Under $10M Revenue",
    title: "Your fashion brand doesn’t need a points card yet",
    dek: "I would start with the first 60 days, easy exchanges and answers on the same day. You can do all of that without an app.",
    description: "Loyalty strategies I would use for fashion brands under $10M in revenue: the first 60 days, easier exchanges, same-day replies and how to measure it.",
    topic: "crm",
    also: [
      "opinion",
    ],
    keyword: "loyalty strategies for fashion brands",
    published: "2026-12-22",
    minutes: 6,
    hero: {
      src: "/magazine/portrait.jpg",
      alt: "Painted portrait of a dark-haired woman in black, looking straight at the viewer",
      credit: "Madame Leblanc, painted by Ingres in 1823. The Metropolitan Museum of Art, New York. Public domain.",
    },
    related: [
      "fashion-ecommerce-consultant",
      "good-roas-for-meta-ads",
      "facebook-ads-for-clothing-brands",
    ],
    offer: {
      title: "We can look at your follow-up too",
      text: "We’ll go through what happens after someone writes to you or places a first order, and I’ll tell you where I think you’re losing people.",
    }
  },
  {
    slug: "fashion-ecommerce-consultant",
    seoTitle: "Fashion Ecommerce Consultant: Cost, Job, When to Hire",
    title: "Before you hire a fashion ecommerce consultant, ask these eight questions",
    dek: "I do some of this work myself, so ask me too. And in three cases, keep your money.",
    description: "What a fashion ecommerce consultant does, when to hire one instead of an agency, and eight questions to ask first. By a founder of a fashion retailer.",
    topic: "opinion",
    also: [
      "crm",
    ],
    keyword: "fashion ecommerce consultant",
    published: "2026-12-22",
    minutes: 6,
    hero: {
      src: "/magazine/masked-ball.jpg",
      alt: "Painting of a crowded costume ball with guests at supper tables around a fountain",
      credit: "Raimundo de Madrazo, Masquerade Ball, 1909. The Metropolitan Museum of Art, New York. Public domain.",
    },
    related: [
      "loyalty-strategies-fashion-brands",
      "good-roas-for-meta-ads",
      "marketing-agency-vs-freelancer",
    ],
    offer: {
      title: "Ask me what I would change first",
      text: "Bring last year’s numbers and tell me what worries you. If you don’t need me for it, I’ll say so.",
    }
  },
];

export const articlePath = (slug: string) => `/magazine/${slug}`;
export const findArticle = (slug: string) => articles.find((article) => article.slug === slug);
export const inTopic = (topic: Topic) =>
  articles.filter((article) => article.topic === topic || article.also?.includes(topic));

export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
