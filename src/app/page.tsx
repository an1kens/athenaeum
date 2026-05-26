import { Hero } from "@/components/home/hero";
import { TimelineScroll } from "@/components/home/timeline-scroll";
import { FeaturedMovements } from "@/components/home/featured-movements";
import { FeaturedArtists } from "@/components/home/featured-artists";
import { QuotesCarousel } from "@/components/home/quotes-carousel";
import { StoryScroll } from "@/components/home/story-scroll";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TimelineScroll />
      <FeaturedMovements />
      <QuotesCarousel />
      <StoryScroll />
      <FeaturedArtists />
      <section className="relative overflow-hidden py-32 grain">
        <div className="absolute inset-0 bg-gradient-to-br from-brown-deep via-charcoal to-charcoal" />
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
