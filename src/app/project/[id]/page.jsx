import { notFound } from "next/navigation";
import { order, projects } from "@/container/home/content.json";
import { ProjectPage } from "@/container/pages/project-page";

export function generateStaticParams() {
  return order.map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  if (!Object.hasOwn(projects, id)) notFound();
  return { title: `${projects[id].title} — O·One` };
}

export default async function ProjectRoute({ params }) {
  const { id } = await params;
  if (!Object.hasOwn(projects, id)) notFound();
  return <ProjectPage id={id} />;
}
