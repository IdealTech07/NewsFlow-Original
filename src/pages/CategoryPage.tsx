import { useParams } from 'react-router-dom';
import { articles } from '../data/news';
import ArticleCard from '../components/ArticleCard';

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  
  // Filter articles by category
  const categoryArticles = articles.filter(
    a => a.category.toLowerCase() === categoryId?.toLowerCase() || 
         (categoryId === 'tech' && a.category === 'technology')
  );

  const categoryName = categoryId === 'tech' ? 'Technology' : categoryId;

  return (
    <main className="max-w-7xl mx-auto w-full px-4 md:px-10 py-10 min-h-screen">
      <div className="mb-10 text-center">
        <h1 className="text-5xl font-serif font-bold text-primary uppercase tracking-tight mb-2">
          {categoryName}
        </h1>
        <p className="text-secondary text-xs uppercase tracking-widest font-bold">Latest in {categoryName}</p>
        <div className="w-16 h-[2px] bg-primary mx-auto mt-6"></div>
      </div>

      {categoryArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {categoryArticles.map(article => (
            <ArticleCard key={article.id} article={article} showImage={true} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-gray-500 font-medium text-sm">
          No articles found for this section.
        </div>
      )}
    </main>
  );
}
