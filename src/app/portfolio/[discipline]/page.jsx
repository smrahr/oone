import { notFound } from "next/navigation";
import { disciplines, WorkPage } from "@/container/pages/work-page";

export function generateStaticParams() {
  return Object.keys(disciplines).map((discipline) => ({ discipline }));
}

export async function generateMetadata({ params }) {
  const { discipline } = await params;
  if (!Object.hasOwn(disciplines, discipline)) notFound();
  return { title: `${disciplines[discipline]} — O·One` };
}

export default async function PortfolioPage({ params }) {
  const { discipline } = await params;
  if (!Object.hasOwn(disciplines, discipline)) notFound();
  return <WorkPage discipline={discipline} />;
}
