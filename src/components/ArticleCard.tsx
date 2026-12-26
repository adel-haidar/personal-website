import {Link} from "react-router-dom";
import type {Article} from "@/articles";
import {useI18n} from "@/i18n";
import {Badge} from "@/components/ui/neu/badge";
import {Card, CardDescription, CardHeader, CardTitle} from "@/components/ui/neu/card";

const ArticleCard = ({article}: {article: Article}) => {
  const {t} = useI18n();
  return (
  <Link to={article.to} className="group block h-full rounded-(--neu-radius)">
    <Card className="h-full overflow-hidden">
      <img src={article.image} alt="" className="aspect-video w-full object-cover"/>
      <CardHeader>
        <Badge variant="secondary" lang={article.lang}>{article.tag}</Badge>
        <CardTitle dir="auto" lang={article.lang} className="mt-1 text-lg leading-snug underline-offset-4 group-hover:underline">{article.title}</CardTitle>
        <CardDescription dir="auto" lang={article.descriptionKey ? undefined : article.lang}>{article.descriptionKey ? t[article.descriptionKey] : article.description}</CardDescription>
      </CardHeader>
    </Card>
  </Link>
  );
};

export default ArticleCard;
