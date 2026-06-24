import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/service";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

async function getCount(table: string, status = "new") {
  const supabase = createServiceClient();
  const { count } = await supabase
    .from(table)
    .select("*", { count: "exact", head: true })
    .eq("status", status);
  return count ?? 0;
}

export default async function AdminDashboard() {
  const [vendorCount, performanceCount, messageCount] = await Promise.all([
    getCount("vendor_applications"),
    getCount("performance_applications"),
    getCount("contact_messages"),
  ]);

  const cards = [
    {
      title: "Vendor Applications",
      count: vendorCount,
      href: "/admin/vendors",
      color: "text-brand-red",
    },
    {
      title: "Performance Applications",
      count: performanceCount,
      href: "/admin/performances",
      color: "text-brand-gold",
    },
    {
      title: "Contact Messages",
      count: messageCount,
      href: "/admin/messages",
      color: "text-brand-green",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-ink">Dashboard</h1>
      <p className="mt-1 text-muted-foreground">
        Overview of new submissions awaiting review.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Card key={card.title} className="glass card-hover border-0 rounded-2xl">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">{card.title}</p>
              <p className={cn("mt-2 text-4xl font-bold", card.color)}>
                {card.count}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                new submissions
              </p>
              <Link
                href={card.href}
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "mt-4 bg-brand-ink text-white hover:bg-brand-ink/90"
                )}
              >
                Review
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
