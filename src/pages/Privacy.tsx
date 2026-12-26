import {useI18n} from "@/i18n";
import {privacy} from "@/privacy";

const Privacy = () => {
  const {locale} = useI18n();
  const {title, updated, sections} = privacy[locale];
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 leading-relaxed">
      <h1 className="text-3xl font-bold break-words hyphens-auto">{title}</h1>
      {sections.map(({heading, text}) => (
        <section key={heading}>
          <h2 className="mb-1 text-lg font-semibold">{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
      <p className="text-sm text-(--neu-text-muted)">{updated}</p>
    </article>
  );
};

export default Privacy;
