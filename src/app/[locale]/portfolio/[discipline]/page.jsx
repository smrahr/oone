import { notFound } from "next/navigation";
import { disciplines, WorkPage } from "@/container/pages/work-page";
import { getMessages, pageMetadata } from "@/i18n/messages";

export function generateStaticParams() {
  return disciplines.map((discipline) => ({ discipline }));
}

export async function generateMetadata({ params }) {
  const { locale, discipline } = await params;
  if (!disciplines.includes(discipline)) notFound();
  return pageMetadata(locale, getMessages(locale).work[discipline], `/portfolio/${discipline}`);
}

export default async function PortfolioPage({ params }) {
  const { locale, discipline } = await params;
  if (!disciplines.includes(discipline)) notFound();
  return <WorkPage locale={locale} messages={getMessages(locale)} discipline={discipline} />;
}
