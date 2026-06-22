import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={cn("py-16 md:py-24 animate-fade-in-up", className)} {...props}>
      <div className="mx-auto max-w-[1200px] px-4">{children}</div>
    </section>
  );
}

export function SectionHeading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "text-center text-3xl font-bold tracking-tight text-brand-ink md:text-4xl",
        className
      )}
    >
      {children}
    </h2>
  );
}
