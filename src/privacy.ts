import type {Locale} from "@/i18n";

// The privacy notice. Keep it in step with what the site really does (contact.php, localStorage, hosting).
type Privacy = {link: string; title: string; updated: string; sections: {heading: string; text: string}[]};

export const privacy: Record<Locale, Privacy> = {
  de: {link: "Datenschutz", title: "Datenschutzerklärung", updated: "Stand: Dezember 2026", sections: [
    {heading: "Verantwortlicher", text: "Adel Haidar, Kuchen, Deutschland. E-Mail: info@adel-haidar.com"},
    {heading: "Hosting und Server-Protokolle", text: "Diese Website wird bei Hostinger gehostet und über deren Content Delivery Network ausgeliefert. Beim Aufruf werden technisch notwendige Daten verarbeitet, etwa IP-Adresse, Zeitpunkt, aufgerufene Seite und Browsertyp, um die Website sicher bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO)."},
    {heading: "Kontaktformular und E-Mail", text: "Wenn Sie das Formular nutzen oder mir schreiben, verarbeite ich Ihre Nachricht und, falls angegeben, Name und E-Mail-Adresse, um sie zu lesen und zu beantworten (Art. 6 Abs. 1 lit. f DSGVO). Die Nachricht wird per E-Mail an mein Postfach bei Hostinger geschickt und nicht in einer Datenbank gespeichert. Ich lösche sie, sobald sie erledigt ist, sofern keine gesetzliche Aufbewahrungspflicht besteht."},
    {heading: "Keine Cookies, kein Tracking", text: "Ich setze keine Analyse- oder Werbedienste ein. Ihre Wahl von Sprache und Design wird nur in Ihrem Browser gespeichert (Local Storage) und nicht an mich übertragen."},
    {heading: "Links zu anderen Seiten", text: "Für verlinkte Seiten, etwa LinkedIn, GitHub oder den App Store, gelten deren eigene Datenschutzhinweise."},
    {heading: "Ihre Rechte", text: "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Sie können sich außerdem bei einer Aufsichtsbehörde beschweren, etwa beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg."},
  ]},
  en: {link: "Privacy", title: "Privacy notice", updated: "Last updated: December 2026", sections: [
    {heading: "Controller", text: "Adel Haidar, Kuchen, Germany. Email: info@adel-haidar.com"},
    {heading: "Hosting and server logs", text: "This website is hosted by Hostinger and delivered through its content delivery network. When you visit, technically necessary data such as your IP address, time, requested page and browser type is processed to provide the site securely (Art. 6(1)(f) GDPR)."},
    {heading: "Contact form and email", text: "If you use the form or write to me, I process your message and, if given, your name and email address to read and answer it (Art. 6(1)(f) GDPR). The message is emailed to my mailbox at Hostinger and is not stored in a database. I delete it once it has been dealt with, unless the law requires me to keep it."},
    {heading: "No cookies, no tracking", text: "I use no analytics or advertising services. Your choice of language and theme is stored only in your browser (local storage) and is not sent to me."},
    {heading: "Links to other sites", text: "Linked sites such as LinkedIn, GitHub or the App Store have their own privacy notices."},
    {heading: "Your rights", text: "You have the right to access, rectification, erasure, restriction of processing, data portability and objection. You can also complain to a supervisory authority, such as the data protection commissioner of Baden-Württemberg."},
  ]},
  fr: {link: "Confidentialité", title: "Politique de confidentialité", updated: "Mise à jour : décembre 2026", sections: [
    {heading: "Responsable du traitement", text: "Adel Haidar, Kuchen, Allemagne. E-mail : info@adel-haidar.com"},
    {heading: "Hébergement et journaux du serveur", text: "Ce site est hébergé chez Hostinger et diffusé par son réseau de diffusion de contenu. Lors de votre visite, les données techniquement nécessaires (adresse IP, heure, page demandée, type de navigateur) sont traitées pour fournir le site en toute sécurité (art. 6, par. 1, point f du RGPD)."},
    {heading: "Formulaire de contact et e-mail", text: "Si vous utilisez le formulaire ou m’écrivez, je traite votre message et, si vous les indiquez, votre nom et votre adresse e-mail pour le lire et y répondre (art. 6, par. 1, point f du RGPD). Le message est envoyé par e-mail à ma boîte chez Hostinger et n’est pas enregistré dans une base de données. Je le supprime une fois traité, sauf obligation légale de conservation."},
    {heading: "Ni cookies ni suivi", text: "Je n’utilise aucun service d’analyse ou de publicité. Votre choix de langue et de thème reste dans votre navigateur (stockage local) et ne m’est pas transmis."},
    {heading: "Liens vers d’autres sites", text: "Les sites liés, comme LinkedIn, GitHub ou l’App Store, ont leurs propres politiques de confidentialité."},
    {heading: "Vos droits", text: "Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, de portabilité et d’opposition. Vous pouvez aussi saisir une autorité de contrôle, par exemple le commissaire à la protection des données du Bade-Wurtemberg."},
  ]},
  ar: {link: "الخصوصية", title: "سياسة الخصوصية", updated: "آخر تحديث: ديسمبر 2026", sections: [
    {heading: "المسؤول عن معالجة البيانات", text: "عادل حيدر، Kuchen، ألمانيا. البريد الإلكتروني: info@adel-haidar.com"},
    {heading: "الاستضافة وسجلات الخادم", text: "هذا الموقع مستضاف لدى Hostinger ويُقدَّم عبر شبكة توصيل المحتوى الخاصة بها. عند زيارتك تُعالَج البيانات الضرورية تقنياً، مثل عنوان IP والوقت والصفحة المطلوبة ونوع المتصفح، لتقديم الموقع بأمان (المادة 6 (1) (f) من اللائحة العامة لحماية البيانات GDPR)."},
    {heading: "نموذج التواصل والبريد الإلكتروني", text: "إذا استخدمت النموذج أو راسلتني، أعالج رسالتك واسمك وبريدك الإلكتروني إن ذكرتهما، لقراءتها والرد عليها (المادة 6 (1) (f) من GDPR). تُرسل الرسالة بالبريد الإلكتروني إلى صندوقي لدى Hostinger ولا تُخزَّن في قاعدة بيانات. أحذفها بعد الانتهاء منها ما لم يُلزمني القانون بحفظها."},
    {heading: "لا ملفات تعريف ارتباط ولا تتبّع", text: "لا أستخدم أي خدمات تحليل أو إعلانات. يُحفظ اختيارك للغة والمظهر في متصفحك فقط (التخزين المحلي) ولا يُرسل إليّ."},
    {heading: "روابط لمواقع أخرى", text: "للمواقع المرتبطة، مثل LinkedIn وGitHub وApp Store، سياسات خصوصية خاصة بها."},
    {heading: "حقوقك", text: "لك الحق في الاطلاع والتصحيح والحذف وتقييد المعالجة ونقل البيانات والاعتراض. ويمكنك أيضاً تقديم شكوى إلى سلطة رقابية، مثل مفوّض حماية البيانات في بادن-فورتمبيرغ."},
  ]},
};
