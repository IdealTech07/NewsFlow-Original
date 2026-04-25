export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'business' | 'technology' | 'lifestyle' | 'top';
  date: string;
  imageUrl: string;
  isBreaking?: boolean;
  isSponsored?: boolean;
  author: string;
}

export const articles: Article[] = [
  {
    id: '1',
    slug: 'ringgit-surges-to-multi-month-high',
    title: 'Ringgit surges to multi-month high against USD amid economic resilience',
    excerpt: 'The Malaysian Ringgit has seen a significant appreciation this week, bolstered by steady foreign direct investment and positive export data.',
    content: `The Malaysian Ringgit has continued its upward trajectory, reaching a new multi-month high against the US Dollar in early trading today. Analysts attribute this robust performance to a combination of steady foreign direct investment into the tech and manufacturing sectors and a notably positive trade surplus report released earlier this week.\n\nBank Negara Malaysia indicated that domestic monetary policies remain sound, ensuring that imported inflation remains contained while fostering a conducive environment for local businesses. The stabilization of global interest rates has also prompted investors to shift towards emerging markets, with Malaysia positioned as a prime destination in Southeast Asia.\n\n"We are observing a structural shift in investor confidence," stated a senior economist at a local financial institution. "The fundamentals are strong, and if this trend persists, we might see the Ringgit maintain its current levels through the end of the quarter."`,
    category: 'top',
    date: '2026-04-25T10:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    isBreaking: true,
    author: 'Ahmad Faiz'
  },
  {
    id: '2',
    slug: 'genting-quarterly-earnings-released',
    title: 'Genting quarterly earnings released, gaming sector shows steady recovery',
    excerpt: 'Genting Malaysia Berhad has reported its highest quarterly profit since the pandemic, driven by a surge in international tourism and robust gaming sector performance.',
    content: `Genting Malaysia Berhad released its highly anticipated quarterly earnings report today, showcasing a significant rebound in revenue and profitability. The gaming and hospitality conglomerate reported its highest quarterly profit in over five years, signaling a robust recovery in the entertainment and leisure sectors.\n\nThe surge in revenue was primarily driven by an influx of international tourists, particularly from the broader Asian region, combined with strong domestic demand during the recent holiday season. "Our integrated resort operations have seen visitation numbers that exceed our pre-pandemic benchmarks," the company noted in a press release.\n\nAnalysts have upgraded their outlook on the gaming sector as a whole, noting that entertainment platforms and leisure destinations are experiencing a sustained resurgence. Genting's management also outlined plans for further upgrades to its facilities and an expansion of its technological offerings within the resort to attract a younger demographic.`,
    category: 'business',
    date: '2026-04-25T08:30:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1596401057633-54a8fea656d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    author: 'Sarah Lim'
  },
  {
    id: '3',
    slug: 'platinum-casino-celebrates-5-years',
    title: 'Platinum Casino celebrates 5 years of premium entertainment',
    excerpt: 'Join the anniversary celebrations with exclusive promotions and exciting new features at one of the premier entertainment destinations.',
    content: `Platinum Casino is celebrating its 5th anniversary this month, marking half a decade of delivering premium entertainment experiences. Since its inception, Platinum has established itself as a leading destination for world-class gaming and leisure.\n\nTo commemorate this milestone, they are unrolling a series of exclusive anniversary promotions ranging from special VIP access events to enhanced member rewards systems. "Our success over the past five years is entirely due to our loyal patrons. This anniversary is our way of giving back and elevating their experience," a spokesperson mentioned.\n\nGuests visiting this month can expect upgraded amenities, special live performances, and new interactive gaming lounges designed to offer an unparalleled entertainment experience.`,
    category: 'business',
    date: '2026-04-24T14:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1518133835878-5a93ac3bfb4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    isSponsored: true,
    author: 'Sponsored Content'
  },
  {
    id: '4',
    slug: 'new-cyberjaya-data-center',
    title: 'Major tech firm to build $2B AI data center in Cyberjaya',
    excerpt: 'A leading global technology corporation has announced plans to establish a massive, state-of-the-art AI data center in Malaysia.',
    content: `Malaysia's digital infrastructure is set to receive a massive boost as a leading global technology firm announced a $2 billion investment to construct an AI-focused data center in Cyberjaya. The facility is expected to be one of the largest in Southeast Asia, aimed at supporting the growing demand for cloud computing and artificial intelligence services in the region.\n\nThe initiative aligns closely with the nation's digital economy blueprint, potentially creating thousands of high-skilled jobs in fields ranging from data engineering to cybersecurity. Government officials welcomed the announcement, highlighting Malaysia's strategic location, regulatory stability, and commitment to green energy as key factors in securing the deal.\n\nConstruction is slated to begin in Q3 2026, with the first phase becoming operational by late 2027. The facility will be powered predominantly by renewable energy sources, setting a new benchmark for sustainable tech infrastructure in the region.`,
    category: 'technology',
    date: '2026-04-24T11:15:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    author: 'Daniel Wong'
  },
  {
    id: '5',
    slug: 'kl-food-festival-2026',
    title: 'KL Food Festival 2026 returns with a focus on heritage cuisine',
    excerpt: 'The highly anticipated KL Food Festival kicks off next weekend, bringing together over 200 vendors to celebrate traditional Malaysian flavors.',
    content: `Food enthusiasts rejoice: the KL Food Festival is returning next weekend, and this year, the spotlight is firmly on heritage cuisine. Moving away from the fusion trends that dominated previous years, the 2026 edition aims to preserve and celebrate authentic, traditional flavors from across all states of Malaysia.\n\nOver 200 vendors, including legendary street food stalwarts and renowned traditional chefs, will gather at Dataran Merdeka. Attendees can look forward to masterclasses on making the perfect Nasi Kerabu from scratch, heritage dessert tasting sessions, and a showcase of indigenous ingredients rarely seen in urban markets.\n\n"We want to remind people of the rich culinary history we possess. It is not just about eating; it is about understanding the stories and people behind these ancestral recipes," said the festival organizer. The event will run from Friday to Sunday, and organizers are expecting a record turnout.`,
    category: 'lifestyle',
    date: '2026-04-23T16:45:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    author: 'Nadia Hassan'
  },
  {
    id: '6',
    slug: 'tech-startup-funding',
    title: 'Local fintech startup secures Series B funding to expand region-wide',
    excerpt: 'A Malaysian-born fintech company specializing in cross-border payments has successfully closed a $30M Series B funding round.',
    content: `Local fintech darling 'PayGate MY' has successfully closed its Series B funding round, securing $30 million from a consortium of regional venture capitalists. The company, which specializes in streamlining cross-border payments for small and medium enterprises (SMEs), plans to use the capital to aggressively expand its operations into Indonesia and Thailand.\n\nThe startup's proprietary platform reduces transaction times and fees significantly compared to traditional banking channels, a value proposition that has resonated strongly with local businesses. "Our mission has always been to remove friction in regional trade," said the CEO. "With this new injection of capital, we are poised to scale our infrastructure and bring our solution to millions of underserved SMEs across ASEAN."\n\nThe funding round underscores the continued investor appetite for robust Southeast Asian tech startups, despite broader global economic uncertainties.`,
    category: 'technology',
    date: '2026-04-23T09:20:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    author: 'Daniel Wong'
  },
  {
    id: '7',
    slug: 'new-electric-vehicle-policy',
    title: 'Government unveils expedited rollout for EV charging infrastructure',
    excerpt: 'The Ministry of Transport has announced an ambitious new timeline to double the number of public EV charging stations by the end of the year.',
    content: `In a decisive move to accelerate the adoption of electric vehicles (EVs) in Malaysia, the Ministry of Transport, in collaboration with energy providers, has announced a fast-tracked policy to expand the nation's public charging network. The new plan aims to double the current number of high-speed charging stations nationwide by December 2026.\n\nThe initiative addresses one of the primary concerns among potential EV buyers: range anxiety. The rollout will focus heavily on major interstate highways and key urban centers outside the Klang Valley. \n\n"We are building the foundation for a sustainable transportation future. The transition to electric mobility must point towards accessibility for all Malaysians, not just urban dwellers," stated the Minister during the press conference. Subsidies for private sector companies installing public chargers were also announced as part of the comprehensively revised National Energy Transition Roadmap.`,
    category: 'top',
    date: '2026-04-22T13:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1593941707882-a5bba14938cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    author: 'Ahmad Faiz'
  }
];
