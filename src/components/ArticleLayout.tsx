import {useLayoutEffect, type ReactNode} from "react";
import {Link} from "react-router-dom";
import {ArrowLeft} from "lucide-react";
import {useI18n} from "@/i18n";
import {coverArrived} from "@/motion";
import {Button} from "@/components/ui/neu/button";
import {Card, CardContent} from "@/components/ui/neu/card";

type Props = {image: string; alt: string; title: string; lang: string; back: string; children: ReactNode};

const ArticleLayout = ({image, alt, title, lang, back, children}: Props) => {
  const {t} = useI18n();
  useLayoutEffect(coverArrived, []);
  return (
  <article className="mx-auto w-full max-w-3xl">
    <Button asChild size="sm" className="mb-8 rounded-full [--neu-depth:0.5]">
      <Link to={back}><ArrowLeft className="rtl:rotate-180"/> {t.allArticles}</Link>
    </Button>
    <Card className="overflow-hidden pt-0">
      <img data-cover src={image} alt={alt} className="blend aspect-video w-full object-cover"/>
      <CardContent className="prose relative -mt-12 sm:-mt-24 sm:px-10" lang={lang} dir="ltr">
        <h1 className="mt-2 mb-6 !text-2xl sm:!text-4xl"><span data-title className="inline-block">{title}</span></h1>
        {children}
      </CardContent>
    </Card>
  </article>
  );
};

export default ArticleLayout;
