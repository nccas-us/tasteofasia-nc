import type { Metadata } from "next";
import { Download, Mic } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/site/section";
import { PROGRAM, PROGRAM_PDF, type ProgramBlock } from "@/content/program";
import { PAST_EVENT } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Stage Program",
  description:
    "The full stage performance schedule for Taste of Asia NC on October 3, 2026.",
};

export default function ProgramPage() {
  return (
    <Section>
      <SectionHeading>Stage Performance Schedule</SectionHeading>
      <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
        2026 Festival Archive · {PAST_EVENT.eventDate} &middot; {PAST_EVENT.location}
      </p>
      <div className="mt-6 text-center">
        <a
          href={PROGRAM_PDF}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
        >
          <Download className="h-4 w-4" />
          Download Program (PDF)
        </a>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        {PROGRAM.map((part) => (
          <div key={part.name}>
            <div className="rounded-xl bg-brand-red px-4 py-3 text-center text-white">
              <h3 className="text-xl font-bold uppercase tracking-wide">{part.name}</h3>
              <p className="text-sm text-white/85">{part.time}</p>
            </div>
            <div className="mt-6 space-y-6">
              {part.blocks.map((block) => (
                <ProgramBlockCard key={`${block.time}-${block.title}`} block={block} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function ProgramBlockCard({ block }: { block: ProgramBlock }) {
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-brand-ink/10 bg-brand-cream px-4 py-3">
        <span className="font-semibold text-brand-red">{block.time}</span>
        <h4 className="font-semibold text-brand-ink">{block.title}</h4>
        {block.subtitle && (
          <span className="text-sm text-muted-foreground">{block.subtitle}</span>
        )}
        {block.mcs && <McLine mcs={block.mcs} className="basis-full" />}
      </div>
      {block.items.length > 0 && (
        <ol className="divide-y divide-brand-ink/5">
          {block.items.map((item) => {
            const shift = block.mcShifts?.find((s) => s.startsAt === item.no);
            return (
              <li key={item.no}>
                {shift && (
                  <div className="bg-brand-gold/15 px-4 py-2">
                    <McLine mcs={shift.mcs} time={shift.time} />
                  </div>
                )}
                <div className="flex gap-3 px-4 py-2.5 text-sm">
                  <span className="w-6 shrink-0 text-right font-semibold text-muted-foreground">
                    {item.no}
                  </span>
                  <div>
                    <p className="font-medium text-brand-ink">{item.title}</p>
                    <p className="text-muted-foreground">{item.performer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

function McLine({
  mcs,
  time,
  className,
}: {
  mcs: string[];
  time?: string;
  className?: string;
}) {
  return (
    <p className={cn("flex items-center gap-1.5 text-sm text-brand-ink", className)}>
      <Mic className="h-3.5 w-3.5 shrink-0 text-brand-red" aria-hidden="true" />
      {time && <span className="font-semibold text-brand-red">{time}</span>}
      <span>
        <span className="font-medium">{mcs.length > 1 ? "MCs" : "MC"}:</span>{" "}
        {mcs.join(", ")}
      </span>
    </p>
  );
}
