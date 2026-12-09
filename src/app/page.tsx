import { Hero } from "@/components/home/hero";
import { MasterpieceMarquee } from "@/components/home/masterpiece-marquee";
import { TimelineScroll } from "@/components/home/timeline-scroll";
import { FeaturedMovements } from "@/components/home/featured-movements";
import { FeaturedArtists } from "@/components/home/featured-artists";
import { QuotesCarousel } from "@/components/home/quotes-carousel";
import { StoryScroll } from "@/components/home/story-scroll";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { artImage } from "@/lib/wikimedia";
import { RemoteImage } from "@/components/shared/remote-image";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MasterpieceMarquee />
      <TimelineScroll />
      <FeaturedMovements />
      <QuotesCarousel />
      <StoryScroll />
      <FeaturedArtists />
      <section className="relative flex min-h-[70vh] items-center overflow-hidden py-32 grain">
        <RemoteImage
          src={artImage("ghent-altarpiece-closed", 1920)}
          alt="Ghent Altarpiece"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/20" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <p className="editorial-caption text-gold">Your invitation</p>
          <h2 className="mt-6 font-display text-4xl font-light text-ivory md:text-6xl">
            The story begins in the dark—
            <br />
            <span className="italic text-beige/90">and ends in light you have learned to see.</span>
          </h2>
          <Button asChild size="lg" className="mt-12">
            <Link href="/journey">Begin the Story</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
