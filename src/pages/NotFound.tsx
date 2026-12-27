import {Link} from "react-router-dom";
import {useI18n} from "@/i18n";
import {Button} from "@/components/ui/neu/button";

const NotFound = () => {
  const {t} = useI18n();
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 leading-relaxed">
      <h1 className="text-3xl font-bold">{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <Button asChild><Link to="/">{t.notFound.home}</Link></Button>
    </div>
  );
};

export default NotFound;
