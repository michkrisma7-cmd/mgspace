import type { Metadata } from "next";
import SpaceDetail from "@/components/SpaceDetail";
import { spaces } from "@/lib/site";

const space = spaces.find((s) => s.slug === "meeting-room")!;

export const metadata: Metadata = {
  title: "Meeting Room — Ruko No. 10",
  description: space.summary,
};

export default function MeetingRoomPage() {
  return (
    <SpaceDetail
      space={space}
      gallery={["Meeting Room — Ruko No. 10", "Interior Ruang Meeting", "Tampak Depan Ruko No. 10"]}
    />
  );
}
