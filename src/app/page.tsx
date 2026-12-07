import type { Metadata } from "next";
import Home from "@/container/home";

export const metadata: Metadata = {
  description: "O·One — Multidisciplinary thinking, one integrated vision. Architecture, interiors, industrial design and fashion.",
};

export default function HomePage() {
  return <Home />;
}
