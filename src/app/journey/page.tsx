import type { Metadata } from "next";
import { JourneyView } from "@/components/journey/journey-view";

export const metadata: Metadata = {
  title: "The Journey",
  description:
    "Twelve chronological eras—from the Ancient World to Contemporary art.",
};

export default function JourneyPage() {
  return <JourneyView />;
}
