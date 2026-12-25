import type { Metadata } from "next";
import Landing from "@/components/Landing";

export const metadata: Metadata = {
  title: "Adtract — Website profesional tanpa biaya pembuatan",
  description:
    "Website profesional untuk bisnismu dengan satu biaya bulanan. Domain, hosting, keamanan, dan perawatan sudah termasuk. Studio brand dan desain.",
};

export default function Home() {
  return <Landing lang="id" />;
}
