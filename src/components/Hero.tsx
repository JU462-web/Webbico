import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-primary/8 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[400px] w-[400px] rounded-full bg-primary/6 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
          Professionella webbsidor
          <br />
          <span className="text-primary">– som en tjänst.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
          Vi bygger, driver och underhåller din webbsida till ett fast pris.
          Inget krångel, inga dyra byråer.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="gap-2 px-8 text-base">
            <a href="#kontakt">
              Kom igång <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="px-8 text-base">
            <a href="#hur-det-fungerar">Se hur det fungerar</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
