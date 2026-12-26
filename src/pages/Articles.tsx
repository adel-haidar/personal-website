import type {Article} from "@/articles";
import ArticleGrid from "@/components/ArticleGrid";

const Articles = ({title, articles}: {title: string; articles: Article[]}) => (
  <div className="mx-auto w-full max-w-6xl">
    <h1 className="mb-8 text-3xl font-bold">{title}</h1>
    <ArticleGrid articles={articles} className="sm:grid-cols-2 lg:grid-cols-3"/>
  </div>
);

export default Articles;
