import {Link, useNavigate} from "react-router-dom";
import type {Article} from "@/articles";
import {useI18n} from "@/i18n";
import {growCover} from "@/motion";
import {Badge} from "@/components/ui/neu/badge";
import {Card, CardDescription, CardHeader, CardTitle} from "@/components/ui/neu/card";

const ArticleCard = ({article}: {article: Article}) => {
  const {t} = useI18n();
  const navigate = useNavigate();
  return (
  <Link to={article.to} onClick={(event) => !article.to.startsWith("/presentations/") && growCover(event, () => navigate(article.to))}
        className="group block h-full rounded-(--neu-radius)">
    <Card className="h-full overflow-hidden pt-0">
      <span className="drift-frame blend block aspect-video w-full"><img data-drift={article.image.endsWith(".svg") ? undefined : ""} src={article.image} alt=""/></span>
      <CardHeader className={article.image.endsWith(".svg") ? "" : "relative -mt-16"}>
        <Badge variant="secondary" lang={article.lang}>{article.tag}</Badge>
        <CardTitle dir="auto" lang={article.lang} className="mt-1 text-lg leading-snug underline-offset-4 group-hover:underline"><h2 data-title className="w-fit">{article.title}</h2></CardTitle>
        <CardDescription dir="auto" lang={article.descriptionKey ? undefined : article.lang}>{article.descriptionKey ? t[article.descriptionKey] : article.description}</CardDescription>
      </CardHeader>
    </Card>
  </Link>
  );
};

export default ArticleCard;
