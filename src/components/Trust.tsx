import { ShieldCheck, Settings, DoorOpen } from "lucide-react";

const points = [
  { icon: ShieldCheck, title: "Ni äger ert innehåll", desc: "Allt material och innehåll tillhör er." },
  { icon: Settings, title: "Vi hanterar tekniken", desc: "Hosting, uppdateringar och säkerhet – vi tar hand om det." },
  { icon: DoorOpen, title: "Assisted exit", desc: "Vill ni byta? Vi hjälper er med en smidig övergång." },
];

export function Trust() {
  return (
    <section className="bg-accent/40 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Ägande & trygghet
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
          Transparens och kontroll – alltid.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border bg-card">
                <p.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
