import { PackageCheck, PenTool, Rocket } from "lucide-react";

const steps = [
  { num: "1", icon: PackageCheck, title: "Välj paket", desc: "Välj det paket som passar er bäst." },
  { num: "2", icon: PenTool, title: "Vi bygger webbsidan", desc: "Vi designar och utvecklar er nya sajt." },
  { num: "3", icon: Rocket, title: "Vi driver den", desc: "Vi sköter drift, hosting och uppdateringar – ni fokuserar på ert företag." },
];

export function HowItWorks() {
  return (
    <section id="hur-det-fungerar" className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Hur det fungerar
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
          Tre enkla steg till en professionell webbsida.
        </p>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.num} className="relative text-center">
              {/* Connector line (hidden on last & mobile) */}
              {i < steps.length - 1 && (
                <div className="absolute right-0 top-8 hidden h-0.5 w-[calc(100%-3rem)] translate-x-[calc(50%+1.5rem)] bg-border md:block" />
              )}
              <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold shadow-lg shadow-primary/20">
                {s.num}
              </div>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
