import { useParams, Link } from 'react-router-dom';
import { Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { articles } from '../data/news';
import { formatDate } from '../lib/utils';
import ArticleCard from '../components/ArticleCard';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find(a => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center min-h-screen">
        <h1 className="text-3xl font-serif font-bold mb-4">Article Not Found</h1>
        <Link to="/" className="text-accent hover:underline">Return to Home</Link>
      </div>
    );
  }

  // Related stories (just picking 3 other articles from same category or fallback)
  const related = articles
    .filter(a => a.id !== article.id && (a.category === article.category || true))
    .slice(0, 3);

  // Split content by newline to render paragraphs
  const paragraphs = article.content.split('\n\n');

  return (
    <main className="bg-bg">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <header className="mb-8 border-b border-gray-200 pb-8">
          <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-accent mb-6">
            <Link to={`/category/${article.category === 'technology' ? 'tech' : article.category}`} className="hover:text-gray-700 transition-colors">
              {article.category}
            </Link>
            <span className="text-secondary">&bull;</span>
            <span className="text-secondary">{formatDate(article.date)}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-[1.1] mb-6">
            {article.title}
          </h1>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between pt-4">
            <div className="mb-4 md:mb-0 text-[10px] font-bold text-secondary uppercase tracking-widest">
              <span>BY {article.author}</span>
            </div>
            
            {/* Share buttons */}
            <div className="flex items-center space-x-4">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Share</span>
              <button className="text-primary hover:text-accent transition-colors"><Facebook className="w-4 h-4" /></button>
              <button className="text-primary hover:text-accent transition-colors"><Twitter className="w-4 h-4" /></button>
              <button className="text-primary hover:text-accent transition-colors"><Linkedin className="w-4 h-4" /></button>
              <button className="text-primary hover:text-accent transition-colors"><Share2 className="w-4 h-4" /></button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <figure className="mb-10">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-auto object-cover aspect-[3/2] bg-gray-200"
          />
          <figcaption className="text-[10px] text-gray-500 mt-2 text-right uppercase tracking-widest font-bold">
            Image: Representative photo
          </figcaption>
        </figure>

        {/* Content */}
        <div className="max-w-none text-charcoal font-sans space-y-6">
          <p className="text-lg md:text-xl leading-relaxed text-primary font-medium pb-4 border-b border-gray-200 mb-6">
            {article.excerpt}
          </p>
          {paragraphs.map((p, i) => (
            <p key={i} className="leading-relaxed text-base" dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </div>
        
        {/* Sponsored Disclaimer */}
        {article.isSponsored && (
          <div className="mt-12 p-4 bg-white border border-gray-200 text-xs text-gray-600 italic">
            This article was produced in partnership with the sponsor. The editorial team at Newsflow MY was not involved in its creation.
          </div>
        )}
      </article>

      {/* Related Stories */}
      <section className="border-t border-gray-200 mt-8 py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 pb-2 border-b border-primary text-primary inline-block">
            Related Stories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {related.map(rel => (
              <ArticleCard key={rel.id} article={rel} showImage={true} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
