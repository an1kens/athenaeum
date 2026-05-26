import type { Metadata } from "next";
import { HowToLookView } from "@/components/interactive/how-to-look-view";

export const metadata: Metadata = {
  title: "How to Look at Art",
  description:
    "An interactive guide to slow looking—light, line, color, surface, and context.",
};

export default function HowToLookPage() {
  return <HowToLookView />;
}
