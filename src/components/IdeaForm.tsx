import {useState, type FormEvent} from "react";
import {Link} from "react-router-dom";
import {useI18n} from "@/i18n";
import {privacy} from "@/privacy";
import {sideProjects} from "@/sideProjects";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/neu/card";
import {Button} from "@/components/ui/neu/button";

const address = "info@adel-haidar.com";
const field = "neu-pressed w-full rounded-xl border border-(--neu-text-muted) bg-transparent px-4 py-2.5 text-sm [--neu-depth:0.3] focus-visible:outline-2";

// Posts to public/contact.php, which emails the message.
const IdeaForm = ({topic}: {topic?: string}) => {
  const {t, locale} = useI18n();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setState("sending");
    try {
      const response = await fetch("/contact.php", {method: "POST", body: new FormData(form)});
      // A host without PHP would answer 200 with the file or the app, so the body is checked too.
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error();
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  return (
    <Card>
      <CardHeader><CardTitle className="text-xl"><h2>{t.form.title}</h2></CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm">
            {t.form.name}
            <input name="name" autoComplete="name" maxLength={100} className={field}/>
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            {t.form.email}
            <input name="email" type="email" autoComplete="email" maxLength={200} dir="ltr" className={field}/>
          </label>
          <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
            {t.form.about}
            <select name="topic" defaultValue={topic} className={`${field} bg-(--neu-surface)`}>
              {sideProjects.map(({key, name}) => <option key={key} value={name}>{name}</option>)}
              <option value="Other">{t.form.general}</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
            {t.form.message}
            <textarea name="message" required maxLength={4000} rows={5} dir="auto" className={field}/>
          </label>
          {/* Bots fill in every field; people never see this one. */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden"/>
          <div className="flex flex-col items-start gap-3 sm:col-span-2">
            <p className="text-xs text-(--neu-text-muted)">{t.form.privacy} <Link to="/datenschutz" className="underline">{privacy[locale].link}</Link></p>
            <Button type="submit" className="accent" disabled={state === "sending"}>{state === "sending" ? t.form.sending : t.form.send}</Button>
            <p role="status" className="text-sm">
              {state === "sent" && t.form.sent}
              {state === "failed" && <>{t.form.failed} <a className="underline" href={`mailto:${address}`} dir="ltr">{address}</a></>}
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default IdeaForm;
