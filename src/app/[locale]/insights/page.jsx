import { NotesPage } from "@/container/pages/notes-page";
import { getMessages, pageMetadata } from "@/i18n/messages";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata(locale, getMessages(locale).notes.title, "/insights");
}

export default async function NotesRoute({ params }) {
  const { locale } = await params;
  return <NotesPage locale={locale} messages={getMessages(locale)} />;
}
