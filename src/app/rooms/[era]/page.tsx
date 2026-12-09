import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryRoom } from "@/components/room/gallery-room";
import { getRoom, nextRoom, rooms, worksIn } from "@/lib/gallery";

export function generateStaticParams() {
  return rooms.map((r) => ({ era: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ era: string }> }): Promise<Metadata> {
  const room = getRoom((await params).era);
  return { title: room ? `Room ${room.number}: ${room.title}` : "Room" };
}

export default async function RoomPage({ params }: { params: Promise<{ era: string }> }) {
  const room = getRoom((await params).era);
  if (!room) notFound();
  const after = nextRoom(room.slug);
  const next = after
    ? { href: `/rooms/${after.slug}/`, kicker: `Room ${after.number}`, title: after.title, wall: after.style.wall }
    : { href: "/hall/", kicker: "The end of the tour", title: "Back to the Great Hall", wall: "#3a2f24" };
  const { wing, ...rest } = room;
  return (
    <GalleryRoom
      room={{ ...rest, wing: { slug: wing.slug, numeral: wing.numeral, name: wing.name } }}
      works={worksIn(room.slug)}
      next={next}
    />
  );
}
