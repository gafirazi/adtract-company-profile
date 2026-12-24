import type { Metadata } from "next";
import Landing from "@/components/Landing";

export const metadata: Metadata = {
  title: "Adtract — Professional websites, no upfront cost",
  description:
    "A professional website for your business with one monthly fee. Domain, hosting, security and maintenance included. Brand and design studio.",
};

export default function HomeEn() {
  return <Landing lang="en" />;
}
