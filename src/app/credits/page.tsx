import type { Metadata } from "next";
import { TopBar } from "@/components/museum";
import { imagedWorks, rooms } from "@/lib/gallery";

export const metadata: Metadata = { title: "Image credits" };

export default function Credits() {
  const works = imagedWorks();
  return (
    <div className="marble min-h-screen">
      <TopBar trail={[{ label: "Great Hall", href: "/hall/" }, { label: "Credits" }]} />
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-6 sm:px-10">
        <h1 className="font-display text-4xl font-light text-ivory">Image credits</h1>
        <p className="mt-4 text-beige/80">
          Every image comes from Wikimedia Commons or Wikipedia. The paintings in rooms 1–11 are in the public domain;
          photographs of sculpture and architecture are credited to their photographers under the licences shown.
        </p>
        <p className="mt-4 text-beige/80">
          The works in Room 12 are still in copyright and belong to their artists or estates. They are shown as small,
          low-resolution images alongside commentary, for education, under fair use. If you hold the rights to one of
          them and would like it removed, please{" "}
          <a href="https://github.com/an1kens/athenaeum/issues" target="_blank" rel="noreferrer" className="underline hover:text-gold">
            open an issue
          </a>{" "}
          and it will be taken down.
        </p>
        {rooms.map((room) => {
          const list = works.filter((w) => w.era === room.slug);
          if (!list.length) return null;
          return (
            <section key={room.slug} className="mt-10">
              <h2 className="editorial-caption text-gold">
                Room {room.number} · {room.title}
              </h2>
              <ul className="mt-3 divide-y divide-ivory/10 text-sm">
                {list.map((w) => (
                  <li key={w.id} className="py-3">
                    <span className="font-display text-lg italic text-ivory">{w.title}</span>
                    <span className="text-beige/70">, {w.artist}</span>
                    {w.credit && (
                      <span className="block text-beige/55">
                        <a href={w.credit.page} target="_blank" rel="noreferrer" className="underline hover:text-gold">
                          {w.credit.file.replace(/^File:/, "")}
                        </a>
                        {" · "}
                        {w.credit.author.length < 80 ? `${w.credit.author} · ` : ""}
                        {w.credit.license}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>
    </div>
  );
}
