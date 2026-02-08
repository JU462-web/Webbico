import { AlertTriangle, HelpCircle, Clock, Frown } from "lucide-react";

const problems = [
  { icon: AlertTriangle, title: "Vår webbsida är gammal", desc: "Den speglar inte längre ert varumärke och skrämmer bort potentiella kunder." },
  { icon: HelpCircle, title: "Vi vet inte vem som ansvarar", desc: "Ingen intern kompetens och svårt att hitta rätt kontaktperson." },
  { icon: Clock, title: "Byråer är dyra och långsamma", desc: "Långa projekt, hög timkostnad och sällan snabba uppdateringar." },
  { icon: Frown, title: "Vi vill bara att det ska fungera", desc: "Ni vill fokusera på verksamheten, inte på webbhotell och plugins." },
];

export function Problem() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Känner du igen dig?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
          De flesta småföretagare vi träffar brottas med samma saker.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border bg-card p-6 transition-shadow hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
                <p.icon className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
