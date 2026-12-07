import Home from "@/container/home";
import { getMessages, pageMetadata } from "@/i18n/messages";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata(locale, null, "", getMessages(locale).description);
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  return <Home locale={locale} messages={getMessages(locale)} />;
}
