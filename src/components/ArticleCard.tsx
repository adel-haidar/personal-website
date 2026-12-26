import {Link} from "react-router-dom";
import type {Article} from "@/articles";
import {Badge} from "@/components/ui/neu/badge";
import {Card, CardDescription, CardHeader, CardTitle} from "@/components/ui/neu/card";

const ArticleCard = ({article}: {article: Article}) => (
  <Link to={article.to} className="group block h-full rounded-(--neu-radius)">
    <Card className="h-full overflow-hidden">
      <img src={article.image} alt="" className="aspect-video w-full object-cover"/>
      <CardHeader>
        <Badge variant="secondary">{article.tag}</Badge>
        <CardTitle className="mt-1 text-lg leading-snug underline-offset-4 group-hover:underline">{article.title}</CardTitle>
        <CardDescription>{article.description}</CardDescription>
      </CardHeader>
    </Card>
  </Link>
);

export default ArticleCard;
