import { notFound } from "next/navigation";
import { order } from "@/container/home/content.json";
import { ProjectPage } from "@/container/pages/project-page";
import { getMessages, pageMetadata } from "@/i18n/messages";

export function generateStaticParams() {
  return order.map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { locale, id } = await params;
  if (!order.includes(id)) notFound();
  return pageMetadata(locale, getMessages(locale).projects[id].title, `/project/${id}`);
}

export default async function ProjectRoute({ params }) {
  const { locale, id } = await params;
  if (!order.includes(id)) notFound();
  return <ProjectPage locale={locale} messages={getMessages(locale)} id={id} />;
}
