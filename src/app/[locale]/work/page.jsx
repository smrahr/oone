import { WorkPage } from "@/container/pages/work-page";
import { getMessages, pageMetadata } from "@/i18n/messages";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata(locale, getMessages(locale).nav.work, "/work");
}

export default async function WorkRoute({ params }) {
  const { locale } = await params;
  return <WorkPage locale={locale} messages={getMessages(locale)} />;
}
