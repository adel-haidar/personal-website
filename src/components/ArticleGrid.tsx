import type {Article} from "@/articles";
import ArticleCard from "@/components/ArticleCard";

const ArticleGrid = ({articles, className = "sm:grid-cols-2"}: {articles: Article[]; className?: string}) => (
  <div className={`grid gap-8 ${className}`}>
    {articles.map((article) => <ArticleCard key={article.to} article={article}/>)}
  </div>
);

export default ArticleGrid;
