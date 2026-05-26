import type { Metadata } from "next";
import { CompareView } from "@/components/interactive/compare-view";

export const metadata: Metadata = {
  title: "Compare Paintings",
  description: "Interactive side-by-side analysis of masterpieces across eras.",
};

export default function ComparePage() {
  return <CompareView />;
}
