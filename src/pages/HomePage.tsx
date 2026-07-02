import { articles } from '../data/news';
import ArticleCard from '../components/ArticleCard';
import BreakingTicker from '../components/BreakingTicker';

export default function HomePage() {
  const featuredArticle = articles.find(a => a.category === 'top');
  const otherArticles = articles.filter(a => a.id !== featuredArticle?.id).slice(0, 6);

  return (
    <>
      <BreakingTicker articles={articles} />
      <main className="max-w-7xl mx-auto w-full px-4 md:px-10 py-10 grid grid-cols-1 md:grid-cols-12 gap-10 min-h-screen">
        
        {/* Left: Featured Story */}
        <section className="md:col-span-7 flex flex-col">
          <div className="bg-gray-50 p-8 mb-8 border-l-4 border-primary">
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">Welcome to News Flow</h2>
            <p className="text-gray-700 leading-relaxed">
              Your premier destination for daily news and insights. Stay updated with the latest trends in business, technology, and lifestyle, carefully curated for you.
            </p>
          </div>

          {/* Weather Info */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { name: 'Kuala Lumpur', temp: 31, condition: 'Partly Cloudy' },
              { name: 'Penang', temp: 30, condition: 'Sunny' },
              { name: 'Johor Bahru', temp: 32, condition: 'Cloudy' },
              { name: 'Kuching', temp: 29, condition: 'Rainy' },
            ].map((city, index) => (
              <div key={index} className="bg-white p-4 border border-gray-200 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-secondary">{city.name}</p>
                <p className="text-2xl font-serif font-bold text-primary mt-1">{city.temp}&deg;C</p>
                <p className="text-sm text-gray-600">{city.condition}</p>
              </div>
            ))}
          </div>
          {featuredArticle && <ArticleCard article={featuredArticle} featured />}
        </section>

        {/* Right: Sidebar Latest News */}
        <section className="md:col-span-5 flex flex-col md:border-l md:border-gray-200 md:pl-10">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 pb-2 border-b border-primary text-primary">
            Latest Updates
          </h3>
          
          <div className="space-y-6 flex-grow">
            {otherArticles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          
          <div className="mt-8 pt-6">
            <button className="w-full py-3 bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-colors">
              View All Headlines
            </button>
          </div>
        </section>

      </main>
    </>
  );
}
