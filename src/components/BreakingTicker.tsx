import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Article } from '../data/news';

export default function BreakingTicker({ articles }: { articles: Article[] }) {
  const breakingNews = articles.filter(a => a.isBreaking);

  if (breakingNews.length === 0) return null;

  return (
    <div className="bg-accent text-white py-1.5 px-4 md:px-10 flex items-center gap-4">
      <span className="font-bold text-[10px] uppercase tracking-widest whitespace-nowrap">Breaking News</span>
      <div className="h-4 w-[1px] bg-white/30 hidden sm:block"></div>
      <div className="flex-1 overflow-hidden relative h-[18px]">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            repeatType: 'loop',
            duration: 25,
            ease: 'linear',
          }}
          className="absolute whitespace-nowrap flex items-center h-full space-x-8"
        >
          {breakingNews.map((article, i) => (
            <span key={`${article.id}-${i}`} className="flex items-center text-xs font-medium truncate">
              <Link to={`/news/${article.slug}`} className="hover:text-gray-200 transition-colors">
                {article.title}
              </Link>
            </span>
          ))}
           {breakingNews.map((article, i) => (
            <span key={`dup-${article.id}-${i}`} className="flex items-center text-xs font-medium truncate">
               <span className="w-1.5 h-1.5 bg-white rounded-full mr-3" />
              <Link to={`/news/${article.slug}`} className="hover:text-gray-200 transition-colors">
                {article.title}
              </Link>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
