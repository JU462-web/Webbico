import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Plan {
  name: string;
  startPrice: string;
  monthlyPrice: string;
  note?: string;
  popular?: boolean;
  features: string[];
}

const plans: Plan[] = [
  {
    name: "Webbico Start",
    startPrice: "1 999 kr",
    monthlyPrice: "299 kr/mån",
    note: "249 kr/mån vid 12 mån",
    features: [
      "1–5 sidor",
      "Anpassad design",
      "Mobilanpassad",
      "Hosting & drift",
      "Små ändringar",
    ],
  },
  {
    name: "Webbico Growth",
    startPrice: "3 999 kr",
    monthlyPrice: "499 kr/mån",
    note: "12 mån bindning",
    popular: true,
    features: [
      "Allt i Start",
      "Förbättrad copystruktur",
      "Grundläggande SEO",
      "Snabbare leverans",
      "Prioriterad support",
    ],
  },
  {
    name: "Webbico Premium",
    startPrice: "Offert",
    monthlyPrice: "från 999 kr/mån",
    features: [
      "Allt i Growth",
      "Löpande optimering",
      "Månatliga justeringar",
      "Rådgivning",
      "Högsta prioritet",
    ],
  },
];

export function Pricing() {
  return (
    <section id="priser" className="bg-accent/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Enkla, transparenta priser
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
          Välj det paket som passar ert företag.
        </p>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-card p-8 transition-shadow hover:shadow-lg",
                p.popular && "border-primary shadow-xl shadow-primary/10 ring-1 ring-primary"
              )}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                  Populärast
                </span>
              )}

              <h3 className="text-xl font-bold">{p.name}</h3>

              <div className="mt-6">
                <span className="text-4xl font-bold tracking-tight">{p.startPrice}</span>
                <span className="ml-1 text-sm text-muted-foreground">startavgift</span>
              </div>
              <p className="mt-1 text-lg font-semibold text-primary">{p.monthlyPrice}</p>
              {p.note && <p className="mt-1 text-xs text-muted-foreground">{p.note}</p>}

              <ul className="mt-8 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>

              <Button asChild className="mt-8 w-full" variant={p.popular ? "default" : "outline"}>
                <a href="#kontakt">Kom igång</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
