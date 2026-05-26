import type { Metadata } from "next";
import { TrainEyeView } from "@/components/interactive/train-eye-view";

export const metadata: Metadata = {
  title: "Train Your Eye",
  description: "Guided visual analysis exercises to deepen how you see art.",
};

export default function TrainYourEyePage() {
  return <TrainEyeView />;
}
