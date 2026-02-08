import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="kontakt" className="py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          Redo att komma igång?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground">
          Boka en kostnadsfri genomgång så berättar vi hur Webbico kan hjälpa just er.
        </p>
        <Button asChild size="lg" className="mt-10 gap-2 px-10 text-base">
          <a href="mailto:hej@webbico.se">
            Boka gratis genomgång <ArrowRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </section>
  );
}
