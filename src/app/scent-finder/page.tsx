import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { Finder } from "./Finder";

export const metadata: Metadata = { title: "Scent finder", description: "Three questions to find the candle for your hour and your room." };

export default function FinderPage() {
  return (
    <>
      <PageHead title="Find your hour" line="Three questions, and we'll suggest the scents that suit them." />
      <Finder />
    </>
  );
}
