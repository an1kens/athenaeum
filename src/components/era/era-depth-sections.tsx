"use client";

import { motion } from "framer-motion";
import type { Era, EssayPrompt, ReadingItem } from "@/lib/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Scale, Sparkles, Users, MessageCircle } from "lucide-react";

interface EraDepthSectionsProps {
  era: Era;
}

export function EraDepthSections({ era }: EraDepthSectionsProps) {
  const { depth } = era;
  const atmosphere = depth.historicalAtmosphere;

  return (
    <>
      {/* Historical Atmosphere — expanded */}
      <section className="border-y border-ivory/5 bg-brown-deep/30 py-24 grain">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Historical Atmosphere"
            title="The world that produced this art"
            description="To read paintings, you must first feel the century that made them."
          />
          <p className="mt-10 max-w-3xl text-xl leading-relaxed text-beige/90 md:text-2xl">
            {atmosphere.narrative}
          </p>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <AtmosphereCard title="What they feared" items={atmosphere.fears} />
            <AtmosphereCard title="What they worshipped" items={atmosphere.worships} />
            <div className="rounded-lg border border-ivory/5 bg-charcoal/40 p-6">
              <p className="editorial-caption text-gold">What they found beautiful</p>
              <p className="mt-3 text-sm leading-relaxed text-beige/80">{atmosphere.beauty}</p>
            </div>
            <div className="rounded-lg border border-ivory/5 bg-charcoal/40 p-6">
              <p className="editorial-caption text-gold">Ordinary life</p>
              <p className="mt-3 text-sm leading-relaxed text-beige/80">{atmosphere.ordinaryLife}</p>
            </div>
            <div className="rounded-lg border border-ivory/5 bg-charcoal/40 p-6">
              <p className="editorial-caption text-gold">Elite life</p>
              <p className="mt-3 text-sm leading-relaxed text-beige/80">{atmosphere.eliteLife}</p>
            </div>
            <div className="rounded-lg border border-ivory/5 bg-charcoal/40 p-6">
              <p className="editorial-caption text-gold">Political tensions</p>
              <p className="mt-3 text-sm leading-relaxed text-beige/80">{atmosphere.politicalTensions}</p>
            </div>
            <div className="rounded-lg border border-ivory/5 bg-charcoal/40 p-6">
              <p className="editorial-caption text-gold">Technology</p>
              <p className="mt-3 text-sm leading-relaxed text-beige/80">{atmosphere.technologicalDevelopments}</p>
            </div>
            <div className="rounded-lg border border-ivory/5 bg-charcoal/40 p-6">
              <p className="editorial-caption text-gold">Urban life</p>
              <p className="mt-3 text-sm leading-relaxed text-beige/80">{atmosphere.urbanLife}</p>
            </div>
            <div className="rounded-lg border border-ivory/5 bg-charcoal/40 p-6">
              <p className="editorial-caption text-gold">Class structure</p>
              <p className="mt-3 text-sm leading-relaxed text-beige/80">{atmosphere.classStructure}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Intellectual History */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading
          eyebrow="Philosophy"
          title="Ideas that changed how artists see"
          description={depth.philosophicalContext.narrative}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {depth.philosophicalContext.thinkers.map((thinker) => (
            <Card key={thinker.name} className="border-ivory/5 bg-charcoal/30">
              <CardHeader>
                <CardTitle className="font-display text-xl">{thinker.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm italic text-beige/70">{thinker.idea}</p>
                <p className="text-sm text-beige/90">{thinker.impact}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="editorial-caption mt-10 border-l border-gold/40 pl-6 text-beige/80">
          {depth.philosophicalContext.intellectualShift}
        </p>
      </section>

      {/* Emotional narrative throughline */}
      <section className="border-y border-ivory/5 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <Sparkles className="mx-auto text-gold" size={24} />
          <p className="editorial-caption mt-4 text-gold">Civilization&apos;s emotional arc</p>
          <p className="mt-6 font-display text-2xl italic leading-relaxed text-ivory md:text-3xl">
            {depth.emotionalArc}
          </p>
        </div>
      </section>

      {/* Comparative thinking */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading
          eyebrow="Comparative Thinking"
          title="Worldviews in dialogue"
          description="Visual differences are always philosophical differences."
        />
        <div className="mt-12 space-y-8">
          {depth.comparisons.map((comp) => (
            <motion.div
              key={comp.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid gap-6 border border-ivory/5 bg-charcoal/20 p-8 lg:grid-cols-3"
            >
              <div>
                <p className="editorial-caption text-gold">{comp.title}</p>
              </div>
              <div>
                <p className="text-sm leading-relaxed text-beige/90">{comp.comparison}</p>
              </div>
              <div>
                <p className="editorial-caption text-beige/60">Worldview difference</p>
                <p className="mt-2 text-sm text-ivory">{comp.worldviewDifference}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cultural connections */}
      <section className="bg-brown-deep/40 py-24 grain">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Cultural Connections"
            title="How this era still lives"
            description={depth.culturalConnections.narrative}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {depth.culturalConnections.connections.map((conn) => (
              <Card key={conn.domain} className="border-ivory/5 bg-charcoal/30">
                <CardHeader>
                  <CardTitle className="text-lg">{conn.domain}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-beige/80">{conn.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-lg leading-relaxed text-beige/90">
            <span className="text-gold">Modern legacy: </span>
            {depth.culturalConnections.modernLegacy}
          </p>
        </div>
      </section>

      {/* Seminar-level interpretation */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading
          eyebrow="Seminar"
          title="How historians argue"
          description="Ambiguity is not failure—it is the condition of serious looking."
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <SeminarBlock icon={Scale} title="What historians debate">
            <ul className="space-y-3">
              {depth.seminar.historiansDebate.map((q) => (
                <li key={q} className="flex gap-3 text-sm text-beige/90">
                  <span className="text-gold">?</span>
                  {q}
                </li>
              ))}
            </ul>
          </SeminarBlock>
          <SeminarBlock icon={MessageCircle} title="Multiple interpretations">
            <ul className="space-y-4">
              {depth.seminar.multipleInterpretations.map((interp) => (
                <li key={interp.reading} className="text-sm">
                  <p className="text-beige/90">{interp.reading}</p>
                  {interp.scholar && (
                    <p className="editorial-caption mt-1 text-gold">{interp.scholar}</p>
                  )}
                </li>
              ))}
            </ul>
          </SeminarBlock>
          <SeminarBlock icon={Users} title="How it was received at the time">
            <p className="text-sm leading-relaxed text-beige/90">
              {depth.seminar.contemporaryReception}
            </p>
          </SeminarBlock>
          <SeminarBlock icon={Scale} title="Why critics loved / hated this">
            <div className="space-y-4 text-sm">
              <div>
                <p className="editorial-caption text-gold">Loved</p>
                <p className="mt-1 text-beige/90">{depth.seminar.criticalResponse.loved}</p>
              </div>
              <div>
                <p className="editorial-caption text-beige/60">Hated</p>
                <p className="mt-1 text-beige/90">{depth.seminar.criticalResponse.hated}</p>
              </div>
            </div>
          </SeminarBlock>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <p className="editorial-caption text-gold">Modern reinterpretations</p>
            <ul className="mt-4 space-y-2">
              {depth.seminar.modernReinterpretations.map((r) => (
                <li key={r} className="text-sm text-beige/90">
                  — {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="editorial-caption text-gold">Gender, class & political readings</p>
            <ul className="mt-4 space-y-2">
              {depth.seminar.genderClassPoliticalReadings.map((r) => (
                <li key={r} className="text-sm text-beige/90">
                  — {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Influence genealogy */}
      <section className="border-y border-ivory/5 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Influence"
            title="Genealogy of forms"
            description="Art never begins from nothing."
          />
          <div className="mt-12 flex flex-wrap gap-4">
            {depth.influences.map((node) => (
              <div key={node.name} className="glass px-6 py-4">
                <p className="font-display text-lg text-ivory">{node.name}</p>
                <p className="editorial-caption mt-1 text-beige/60">{node.relation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reading & scholarship */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading
          eyebrow="Reading"
          title="Scholarship & sources"
          description="Primary texts, critics, documentaries—the seminar continues off the page."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {depth.reading.map((item) => (
            <ReadingCard key={item.title + (item.author ?? "")} item={item} />
          ))}
        </div>
      </section>

      {/* Elite discussion questions */}
      <section className="bg-brown-deep/50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Tutorial"
            title="Questions that train the mind"
            description="These are not for memorization. Sit with them."
          />
          <ul className="mt-10 space-y-6">
            {[...depth.eliteQuestions, ...era.discussionQuestions].map((q) => (
              <li
                key={q}
                className="border-l-2 border-gold/40 pl-6 font-display text-xl leading-relaxed text-ivory md:text-2xl"
              >
                {q}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Essay system */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading
          eyebrow="Writing"
          title="Seminar essays"
          description="How elite humanities essays are constructed—with thesis, evidence, and argument."
        />
        <div className="mt-12 space-y-12">
          {depth.essays.map((essay) => (
            <EssayBlock key={essay.prompt} essay={essay} />
          ))}
          {era.essayPrompts.map((prompt) => (
            <div key={prompt} className="border border-ivory/5 p-8">
              <p className="editorial-caption text-gold">Additional prompt</p>
              <p className="mt-3 font-display text-xl text-ivory">{prompt}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function AtmosphereCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-ivory/5 bg-charcoal/40 p-6">
      <p className="editorial-caption text-gold">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="text-sm text-beige/80">
            — {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SeminarBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <Icon size={18} className="text-gold" />
        <p className="editorial-caption text-gold">{title}</p>
      </div>
      {children}
    </div>
  );
}

function ReadingCard({ item }: { item: ReadingItem }) {
  const typeLabels: Record<ReadingItem["type"], string> = {
    primary: "Primary text",
    critic: "Critic / theorist",
    essay: "Essay",
    documentary: "Documentary",
    museum: "Museum scholarship",
  };
  return (
    <div className="flex gap-4 border border-ivory/5 bg-charcoal/20 p-6">
      <BookOpen size={20} className="mt-1 shrink-0 text-gold" />
      <div>
        <p className="editorial-caption text-gold">{typeLabels[item.type]}</p>
        <p className="mt-1 font-display text-lg text-ivory">
          {item.title}
          {item.author && (
            <span className="text-beige/70"> — {item.author}</span>
          )}
        </p>
        <p className="mt-2 text-sm text-beige/80">{item.description}</p>
      </div>
    </div>
  );
}

function EssayBlock({ essay }: { essay: EssayPrompt }) {
  return (
    <div className="border border-gold/20 bg-charcoal/20 p-8 lg:p-10">
      <p className="font-display text-2xl text-ivory md:text-3xl">{essay.prompt}</p>
      <div className="mt-8">
        <p className="editorial-caption text-gold">Sample thesis statements</p>
        <ul className="mt-4 space-y-3">
          {essay.thesisExamples.map((thesis) => (
            <li key={thesis} className="text-sm italic leading-relaxed text-beige/90">
              &ldquo;{thesis}&rdquo;
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8">
        <p className="editorial-caption text-gold">Visual evidence training</p>
        <p className="mt-2 text-sm leading-relaxed text-beige/80">{essay.visualEvidence}</p>
      </div>
    </div>
  );
}
