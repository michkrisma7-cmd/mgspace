import type { Metadata } from "next";
import SpaceDetail from "@/components/SpaceDetail";
import { spaces } from "@/lib/site";

const space = spaces.find((s) => s.slug === "event-space")!;

export const metadata: Metadata = {
  title: "Event Space — Ruko No. 25",
  description: space.summary,
};

export default function EventSpacePage() {
  return (
    <SpaceDetail
      space={space}
      gallery={["Event Space — Ruko No. 25", "Lantai 1", "Lantai 2"]}
    />
  );
}
