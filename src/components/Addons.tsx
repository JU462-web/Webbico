import { FileText, Search, PenLine, MessageSquare, Zap } from "lucide-react";

const addons = [
  { icon: FileText, label: "Extra sidor" },
  { icon: Search, label: "SEO-paket" },
  { icon: PenLine, label: "Copywriting" },
  { icon: MessageSquare, label: "AI-chatt / formulär" },
  { icon: Zap, label: "Automation & integrationer" },
];

export function Addons() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Tilläggstjänster
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
          Bygg vidare efter behov.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {addons.map((a) => (
            <div
              key={a.label}
              className="flex items-center gap-3 rounded-xl border bg-card px-5 py-3 text-sm font-medium shadow-sm"
            >
              <a.icon className="h-5 w-5 text-primary" />
              {a.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
