import { Hammer, Server, Wrench, Smile } from "lucide-react";

const items = [
  { icon: Hammer, title: "Vi bygger webbsidan", desc: "Anpassad design som matchar ert varumärke." },
  { icon: Server, title: "Vi hostar & driver den", desc: "Snabb, säker hosting som alltid är uppe." },
  { icon: Wrench, title: "Vi gör ändringar", desc: "Behöver ni uppdatera? Vi fixar det snabbt." },
  { icon: Smile, title: "Ni slipper tekniken", desc: "Fokusera på er verksamhet – vi sköter resten." },
];

export function Solution() {
  return (
    <section className="bg-accent/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Lösningen – Webbico
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
          Er webbsida som en tjänst. Vi tar hand om allt.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s) => (
            <div key={s.title} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
