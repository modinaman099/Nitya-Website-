import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { ReviewsView } from "./ReviewsView";

export const metadata: Metadata = { title: "Reviews", description: "What people say after the candle has burned down." };

export default function ReviewsPage() {
  return (
    <>
      <PageHead title="Read by candlelight" line="Reviews from people who have burned our candles down to the last centimetre." />
      <ReviewsView />
    </>
  );
}
