import {Link} from "react-router-dom";
import type {Article} from "@/articles";
import {Badge} from "@/components/ui/neu/badge";
import {Card, CardDescription, CardHeader, CardTitle} from "@/components/ui/neu/card";

const ArticleGrid = ({articles, className = "sm:grid-cols-2"}: {articles: Article[]; className?: string}) => (
  <div className={`grid gap-8 ${className}`}>
    {articles.map((article) => (
      <Link key={article.to} to={article.to} className="group rounded-(--neu-radius)">
        <Card className="h-full overflow-hidden">
          <img src={article.image} alt="" className="aspect-video w-full object-cover"/>
          <CardHeader>
            <Badge variant="secondary">{article.tag}</Badge>
            <CardTitle className="mt-1 text-lg leading-snug underline-offset-4 group-hover:underline">{article.title}</CardTitle>
            <CardDescription>{article.description}</CardDescription>
          </CardHeader>
        </Card>
      </Link>
    ))}
  </div>
);

export default ArticleGrid;
