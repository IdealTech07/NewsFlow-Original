import { Link } from 'react-router-dom';
import { Article } from '../data/news';

export default function ArticleCard({ article, featured = false, showImage = false }: { article: Article, featured?: boolean, showImage?: boolean }) {
  const isSponsored = article.isSponsored;
  const isLinkable = article.isLinkable !== false; // Default to true

  const CardWrapper = ({ children, className }: { children: React.ReactNode; className?: string }) => {
    if (isLinkable) {
      return <Link to={`/news/${article.slug}`} className={className}>{children}</Link>;
    }
    return <div className={className}>{children}</div>;
  };

  if (featured) {
    return (
      <CardWrapper className="flex flex-col group h-full mb-8">
         <span className="text-[10px] font-bold text-accent uppercase mb-2 tracking-widest flex items-center gap-2">
            {article.category}
            <span className="text-secondary">&bull;</span>
            <span className="text-secondary">{new Date(article.date).toLocaleDateString()}</span>
         </span>
         <h2 className="text-3xl md:text-4xl font-bold font-serif leading-[1.1] mb-6 text-primary group-hover:text-accent transition-colors">
           {article.title}
         </h2>
         <div className="w-full relative aspect-video bg-gray-200 mb-6 overflow-hidden">
           <img 
              src={article.imageUrl} 
              alt={article.title} 
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
            />
         </div>
         <p className="text-base md:text-lg leading-relaxed mb-6 text-charcoal">
           {article.excerpt}
         </p>
         <div className="mt-auto flex items-center gap-4 text-[10px] font-bold text-secondary uppercase tracking-widest">
            <span>4 MIN READ</span>
            <span>&bull;</span>
            <span>BY {article.author}</span>
         </div>
      </CardWrapper>
    );
  }

  if (isSponsored) {
    return (
      <CardWrapper className="block bg-white p-5 border border-gray-200 hover:border-gray-300 transition-colors">
        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Sponsored</span>
        <h4 className="text-lg font-bold font-serif text-primary leading-tight hover:text-gray-700 transition-colors">
          {article.title}
        </h4>
        <p className="text-xs text-gray-600 mt-2 italic leading-relaxed">
          {article.excerpt}
        </p>
      </CardWrapper>
    );
  }

  return (
    <CardWrapper className="group block">
      {showImage && (
        <div className="w-full relative aspect-[3/2] bg-gray-200 mb-4 overflow-hidden">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      )}
      <span className="text-[9px] font-bold text-secondary uppercase tracking-widest">
        {article.category}
      </span>
      <h4 className={`text-lg md:text-xl font-bold font-serif text-primary leading-tight group-hover:text-accent transition-colors mt-1.5 ${showImage ? 'mb-3' : 'mb-2'}`}>
        {article.title}
      </h4>
      <p className="text-[13px] text-gray-500 leading-relaxed font-medium">
        {article.excerpt}
      </p>
    </CardWrapper>
  );
}
