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
