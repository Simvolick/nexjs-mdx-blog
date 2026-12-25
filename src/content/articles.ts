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
  /** YouTube id of the short video this story expands on. Its details live in videos.json. */
  video?: string;
  related: string[];
  offer: { title: string; text: string };
};

/** Newest or most important first: the first entry leads the magazine. */
export const articles: Article[] = [
  {
    slug: "alex-hormozi-750-ads",
    seoTitle: "Alex Hormozi’s 750 Ads Formula, for a Small Business",
    title: "Hormozi’s formula makes 750 ads. Meta lets most small businesses run 250.",
    dek: "He gave it to a company that spent $200,000 a month. This is the version for one phone and $50 a day.",
    description: "Alex Hormozi’s 750 ads formula explained: hooks, meats and CTAs, why it breaks on a small budget, and how to film ten good ads in one afternoon.",
    topic: "facebook-ads",
    also: [
      "opinion",
    ],
    keyword: "alex hormozi 750 ads",
    published: "2026-12-25",
    minutes: 6,
    video: "a5rDXmkHijQ",
    hero: {
      src: "/magazine/clapperboard.jpg",
      alt: "Illustration of a clapperboard next to six strips of film",
      credit: "Illustration for Klimy Magazine.",
    },
    related: [
      "customer-avatar-example",
      "how-many-ads-per-ad-set",
      "facebook-ads-for-clothing-brands",
    ],
    offer: {
      title: "If you don’t know what to film first",
      text: "Tell me what you sell and who buys it, and we’ll plan your first ads together on the call.",
    }
  },
  {
    slug: "facebook-pixel-not-tracking-purchases",
    seoTitle: "Facebook Pixel Not Tracking Purchases? Check This First",
    title: "Two lines in Events Manager show if your Facebook pixel is broken",
    dek: "Compare them with the orders in your shop. It takes about five minutes, and you should do it before you change any ad.",
    description: "Facebook pixel not tracking purchases? Compare browser events, server events and shop orders, see what each pattern means and what to fix first.",
    topic: "facebook-ads",
    keyword: "facebook pixel not tracking purchases",
    published: "2026-12-25",
    minutes: 6,
    video: "xWoWsQCHPm8",
    hero: {
      src: "/magazine/two-jugs.jpg",
      alt: "Illustration of two measuring jugs, one blue and one red, filled to almost the same line",
      credit: "Illustration for Klimy Magazine.",
    },
    related: [
      "facebook-ads-clicks-but-no-sales",
      "facebook-ads-not-working",
      "good-cost-per-purchase-facebook-ads",
    ],
    offer: {
      title: "If your numbers don’t match",
      text: "Show me your Events Manager and your orders. We’ll find out which sales Meta doesn’t see and what has to be fixed.",
    }
  },
  {
    slug: "customer-avatar-example",
    seoTitle: "Customer Avatar Example: Who Is Your Facebook Ad For?",
    title: "Before you film the ad, write down who it’s for",
    dek: "Five lines about one real customer help you more than two pages with a name and a favourite magazine.",
    description: "A customer avatar example you can copy for Facebook ads: the five things to write down, where to find them and how to turn them into one ad.",
    topic: "facebook-ads",
    keyword: "customer avatar example",
    published: "2026-12-25",
    minutes: 5,
    video: "DLfsZvhcWNs",
    hero: {
      src: "/magazine/five-letterboxes.jpg",
      alt: "Illustration of five letterboxes in a row, with a letter in the only red one",
      credit: "Illustration for Klimy Magazine.",
    },
    related: [
      "alex-hormozi-750-ads",
      "how-many-ads-per-ad-set",
      "facebook-ads-for-clothing-brands",
    ],
    offer: {
      title: "If your ads talk to everybody",
      text: "Bring your best and your worst ad. We’ll look at who they speak to and what I would change.",
    }
  },
  {
    slug: "how-many-ads-per-ad-set",
    seoTitle: "How Many Ads per Ad Set? Keep New Ads Away From Winners",
    title: "Don’t put the new ad next to the one that sells",
    dek: "Three or four ads in an ad set are enough. Give the new ones their own place, if your budget can pay for it.",
    description: "How many ads per ad set on Facebook? Three or four. Why a new ad can restart learning, how to test in packs and what budget you need for it.",
    topic: "facebook-ads",
    keyword: "how many ads per ad set",
    published: "2026-12-25",
    minutes: 6,
    video: "FJiD2yY2GZM",
    hero: {
      src: "/magazine/two-fishbowls.jpg",
      alt: "Illustration of a large and a small fishbowl standing apart, with one fish in each",
      credit: "Illustration for Klimy Magazine.",
    },
    related: [
      "customer-avatar-example",
      "alex-hormozi-750-ads",
      "facebook-ads-clicks-but-no-sales",
    ],
    offer: {
      title: "If you’re afraid to touch the ad that works",
      text: "We’ll look at your ad sets together and plan where the next ads should go.",
    }
  },
  {
    slug: "good-cost-per-purchase-facebook-ads",
    seoTitle: "What Is a Good Cost per Purchase on Facebook Ads?",
    title: "Would you pay $100 for a customer when the shop next door pays $20?",
    dek: "It can be the better deal if she comes back. First check that she really does, and that you have the cash to wait.",
    description: "What is a good cost per purchase on Facebook ads? Compare a $20 and a $100 customer, count your repeat orders and find the most you can pay.",
    topic: "crm",
    also: [
      "facebook-ads",
    ],
    keyword: "what is a good cost per purchase facebook ads",
    published: "2026-12-25",
    minutes: 6,
    video: "P_Wau_2Z0dI",
    hero: {
      src: "/magazine/boomerang.jpg",
      alt: "Illustration of a red boomerang flying back over green hills",
      credit: "Illustration for Klimy Magazine.",
    },
    related: [
      "good-roas-for-meta-ads",
      "loyalty-strategies-fashion-brands",
      "facebook-ads-cost",
    ],
    offer: {
      title: "If you don’t know what a customer is worth",
      text: "We can work it out from your own orders, and then you’ll know what your ads are allowed to cost.",
    }
  },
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
    slug: "marketing-agency-cost-per-month",
    seoTitle: "How Much Does a Marketing Agency Cost per Month in the UK?",
    title: "The agency quotes £1,500 a month. With ads, plan for £2,700.",
    dek: "The fee is only the first line of the bill. Here are UK and US prices by service, and a quick way to see if your business can carry them.",
    description: "What a UK marketing agency costs per month: £500 to £3,500 for one service, from £3,500 for all of them, and what a £1,500 quote leaves out.",
    topic: "opinion",
    also: [
      "facebook-ads"
    ],
    keyword: "how much does a marketing agency cost per month",
    published: "2026-12-22",
    updated: "2026-12-25",
    minutes: 6,
    hero: {
      src: "/magazine/long-receipt.jpg",
      alt: "Illustration of a very long paper receipt rolling out across a red floor",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "facebook-ads-management-fees",
      "marketing-agency-red-flags",
      "commission-only-marketing-agency"
    ],
    offer: {
      title: "Before you say yes to a monthly fee",
      text: "Send me the quote you got. On the call we’ll add up the full monthly bill and see how many new customers it needs."
    }
  },
  {
    slug: "marketing-agency-red-flags",
    seoTitle: "Marketing Agency Red Flags: 9 Checks Before You Sign",
    title: "Nine checks to do before you sign with a marketing agency",
    dek: "I used to be the one with the budget. Now I’m the one who wants the job, so I know which questions agencies don’t like.",
    description: "Marketing agency red flags for small business owners: nine questions to ask before you sign, with a good answer and a bad answer to listen for.",
    topic: "opinion",
    also: [
      "failures"
    ],
    keyword: "marketing agency red flags",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/red-flag.jpg",
      alt: "Illustration of a red flag standing in the hole of a golf green",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "fire-your-marketing-agency",
      "marketing-agency-cost-per-month",
      "marketing-agency-vs-freelancer"
    ],
    offer: {
      title: "Use the nine checks on me",
      text: "Book a call and ask me all of them. I’ll also look at your ads while we talk."
    }
  },
  {
    slug: "fire-your-marketing-agency",
    seoTitle: "How to Fire Your Marketing Agency Without Losing Your Data",
    title: "Before you fire your marketing agency, find out who owns the ad account",
    dek: "Do it in the right order and you lose much less. There’s an email here that you can copy.",
    description: "How to fire your marketing agency and keep what is yours: who owns the ad account, what to download first and an email you can copy.",
    topic: "opinion",
    also: [
      "facebook-ads"
    ],
    keyword: "how to fire your marketing agency",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/empty-hook.jpg",
      alt: "Illustration of three keys hanging on a wooden rack with one hook empty",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "marketing-agency-red-flags",
      "hire-someone-to-run-facebook-ads",
      "marketing-agency-vs-freelancer"
    ],
    offer: {
      title: "I’ll look at what they leave behind",
      text: "We’ll open the account together and go through what is worth keeping, before you decide who runs it next."
    }
  },
  {
    slug: "ad-automation-tools-fashion-brands",
    seoTitle: "Ad Automation Tools for Fashion Brands at $50K a Month",
    title: "Before you pay €499 a month to automate your fashion ads",
    dek: "Meta gives you the first rules for free, and no rule will tell you that the dress sold out in two sizes.",
    description: "Ad automation tools for fashion brands spending $50K+ a month: what Bïrch costs, who hides the price, and what Meta does for free.",
    topic: "facebook-ads",
    keyword: "ad automation tools for fashion brands",
    published: "2026-12-23",
    minutes: 6,
    hero: {
      src: "/magazine/dress-conveyor.jpg",
      alt: "Illustration of red dresses on a conveyor rail with one empty hanger between them",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "facebook-ads-for-clothing-brands",
      "facebook-ads-management-fees",
      "fashion-ecommerce-consultant"
    ],
    offer: {
      title: "Before you buy a tool for your ads",
      text: "Show me what you change by hand every week. We’ll see which part Meta can do for free and if the rest is worth paying for."
    }
  },
  {
    slug: "nano-influencers",
    seoTitle: "What Is a Nano Influencer? Cost, Rules and When to Pay",
    title: "In 2020 I told you to use nano influencers every day. I never counted the cost.",
    dek: "365 posts cost between $3,650 and $109,500, depending on whose price list you believe. The film may be worth more to you than the followers.",
    description: "What a nano influencer is, what one post costs in 2026, how many orders it has to bring and when Meta ads are the better way to spend the money.",
    topic: "opinion",
    also: [
      "facebook-ads"
    ],
    keyword: "nano influencer",
    published: "2026-12-23",
    minutes: 6,
    hero: {
      src: "/magazine/two-megaphones.jpg",
      alt: "Illustration of a very large blue megaphone and a small red one next to it",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "facebook-ads-for-clothing-brands",
      "boost-post-vs-ads-manager",
      "instagram-ads-cost"
    ],
    offer: {
      title: "If you’re choosing between influencers and ads",
      text: "Tell me what you keep from an order and what you’ve tried. We’ll work out where the first money should go."
    }
  },
  {
    slug: "hire-someone-to-run-facebook-ads",
    seoTitle: "Hire Someone to Run Facebook Ads: Who, Cost, First Month",
    title: "How to hire someone to run your Facebook ads and not regret it",
    dek: "What each option costs, a job post you can copy and what should happen in the first month.",
    description: "Want to hire someone to run Facebook ads? What a freelancer, agency or employee costs, a job post you can copy and what the first month should look like.",
    topic: "facebook-ads",
    also: [
      "opinion"
    ],
    keyword: "hire someone to run facebook ads",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/empty-chair.jpg",
      alt: "Illustration of an empty wooden chair under a hanging lamp",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "marketing-agency-vs-freelancer",
      "facebook-ads-management-fees",
      "marketing-agency-red-flags"
    ],
    offer: {
      title: "I could be the person you hire",
      text: "Tell me what a customer is worth to you and what you spend now. I’ll show you what I’d do first."
    }
  },
  {
    slug: "are-facebook-ads-worth-it-for-small-business",
    seoTitle: "Are Facebook Ads Worth It for a Small Business?",
    title: "A $62 lead can be cheap for a dentist. A $27 one can ruin a gym.",
    dek: "You can find out on paper if Facebook ads will pay for your business. It takes two numbers.",
    description: "Are Facebook ads worth it for a small business? What one customer costs in five trades, who should advertise, who should wait and how much to risk.",
    topic: "facebook-ads",
    also: [
      "opinion"
    ],
    keyword: "are facebook ads worth it for small business",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/scales.jpg",
      alt: "Illustration of a balance scale with a small shop on one side and coins on the other",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "facebook-ads-cost",
      "google-ads-vs-facebook-ads-small-business",
      "facebook-ads-not-working"
    ],
    offer: {
      title: "We’ll find out if it’s worth it for you",
      text: "Bring what you keep from a customer and I’ll bring the prices. You’ll know by the end of the call."
    }
  },
  {
    slug: "facebook-ads-not-working",
    seoTitle: "Facebook Ads Not Working? What to Check, in Order",
    title: "Facebook ads not working? Look at three numbers first.",
    dek: "Two accounts can have the same bad month for opposite reasons. New photos fix one of them and do nothing for the other.",
    description: "Facebook ads not working anymore? How to find out if the ad, the website or the price of views is the problem, and what to change first.",
    topic: "facebook-ads",
    also: [
      "failures"
    ],
    keyword: "facebook ads not working",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/unplugged.jpg",
      alt: "Illustration of a black power plug lying a short distance from a wall socket",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "facebook-ads-clicks-but-no-sales",
      "are-facebook-ads-worth-it-for-small-business",
      "facebook-leads-not-answering"
    ],
    offer: {
      title: "Let me find what broke",
      text: "Give me access to look at the account and I’ll tell you on the call which of the three numbers moved."
    }
  },
  {
    slug: "facebook-leads-not-answering",
    seoTitle: "Facebook Leads Not Answering? How to Get Them to Reply",
    title: "They filled in your form, and now they won’t answer the phone",
    dek: "Most of them aren’t fake. They sent the form in two taps and forgot about you.",
    description: "Facebook leads not answering? Why it happens, a test with your last 20 leads, the form settings to change and a first message you can copy.",
    topic: "facebook-ads",
    also: [
      "crm"
    ],
    keyword: "facebook leads not answering",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/off-the-hook.jpg",
      alt: "Illustration of a red telephone with its receiver hanging off the edge of a table",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "facebook-ads-not-working",
      "are-facebook-ads-worth-it-for-small-business",
      "facebook-ads-cost"
    ],
    offer: {
      title: "We’ll look at your last 20 leads",
      text: "Bring the list to the call. We’ll sort out if the form, the ad or the follow-up is losing them."
    }
  },
  {
    slug: "google-ads-vs-facebook-ads-small-business",
    seoTitle: "Google Ads vs Facebook Ads for Small Business: Cost per Lead",
    title: "Google leads cost more in 13 trades out of 14, and you may still want them",
    dek: "A real estate lead costs $13.74 on Facebook and $102.51 on Google. That doesn’t tell you yet what a customer costs.",
    description: "Google Ads vs Facebook Ads for small business: what a lead costs on each in 13 trades in 2026, and how to choose one when the budget is small.",
    topic: "facebook-ads",
    keyword: "google ads vs facebook ads for small business",
    published: "2026-12-22",
    minutes: 5,
    hero: {
      src: "/magazine/two-doors.jpg",
      alt: "Illustration of two doors side by side, a closed blue one and an open red one",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "are-facebook-ads-worth-it-for-small-business",
      "facebook-ads-cost",
      "facebook-ads-vs-instagram-ads"
    ],
    offer: {
      title: "Not sure which one to start with?",
      text: "Tell me what you sell and where. If Google suits you better I’ll say so, and you still get the strategy."
    }
  },
  {
    slug: "instagram-ads-cost",
    seoTitle: "How Much Do Instagram Ads Cost? Per Day and per Month",
    title: "What $5, $20 and $50 a day buys you on Instagram",
    dek: "Clicks, likely sales and the price of one sale, for each budget.",
    description: "How much Instagram ads cost: $0.50 to $1.20 for a click to your website, what $5 to $50 a day buys, and a first month you can copy.",
    topic: "facebook-ads",
    keyword: "how much do instagram ads cost",
    published: "2026-12-22",
    updated: "2026-12-25",
    minutes: 5,
    hero: {
      src: "/magazine/phone-coins.jpg",
      alt: "Illustration of a phone showing a photo post beside three growing stacks of coins",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "facebook-ads-cost",
      "facebook-ads-vs-instagram-ads",
      "boost-post-vs-ads-manager"
    ],
    offer: {
      title: "Find your number before you spend",
      text: "Tell me your price and what you keep from a sale. We’ll work out the daily budget on the call."
    }
  },
  {
    slug: "commission-only-marketing-agency",
    seoTitle: "Commission-Only Marketing Agency: What It Really Costs",
    title: "A commission-only marketing agency can cost more than a monthly fee",
    dek: "In this example the shop sells £10,000 more a month, and the owner has £1,000 less, before paying for the ads.",
    description: "A commission-only marketing agency sounds free of risk. A worked example of what it can cost, what to agree in writing and when it is a fair deal.",
    topic: "opinion",
    keyword: "commission only marketing agency",
    published: "2026-12-22",
    updated: "2026-12-25",
    minutes: 6,
    hero: {
      src: "/magazine/big-slice.jpg",
      alt: "Illustration of a white cake with a large slice taken out and served on its own plate",
      credit: "Illustration for Klimy Magazine."
    },
    related: [
      "marketing-agency-cost-per-month",
      "marketing-agency-red-flags",
      "facebook-ads-management-fees"
    ],
    offer: {
      title: "Bring me the commission offer",
      text: "We’ll put last year’s sales into it and see what you would have paid."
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
    seoTitle: "What Is a Good ROAS for Meta Ads? Work Out Your Own",
    title: "What’s a good return on Facebook ads for your shop?",
    dek: "At Allure, our dress ad brought in $10 for every $1 we spent. Use your own margin and return rate to see what your ads need to earn.",
    description: "What is a good ROAS for Meta ads? Use your own margin and returns to work out your break-even point and see how I judged a 10× return at Allure.",
    topic: "opinion",
    also: [
      "facebook-ads",
    ],
    keyword: "good roas for meta ads",
    published: "2026-12-22",
    updated: "2026-12-25",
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
    title: "Facebook ads vs Instagram ads: Instagram won by 129% per view",
    dek: "One ad for our boutique, 717,342 impressions, nearly five months. Facebook still brought slightly more visits in total.",
    description: "Facebook ads vs Instagram ads, using our own boutique’s figures. The same ad had 717,342 impressions and got 129% more visits per view on Instagram.",
    topic: "facebook-ads",
    keyword: "facebook ads vs instagram ads",
    published: "2026-12-22",
    updated: "2026-12-25",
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
    updated: "2026-12-25",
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
    updated: "2026-12-25",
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
