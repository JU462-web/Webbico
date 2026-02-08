export function Footer() {
  return (
    <footer className="border-t bg-card py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 md:flex-row md:justify-between">
        <div>
          <span className="text-lg font-bold tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Webbico
          </span>
          <p className="mt-1 text-sm text-muted-foreground">Professionella webbsidor – som en tjänst.</p>
        </div>

        <nav className="flex gap-6 text-sm text-muted-foreground">
          <a href="#hur-det-fungerar" className="transition-colors hover:text-foreground">Så fungerar det</a>
          <a href="#priser" className="transition-colors hover:text-foreground">Priser</a>
          <a href="#kontakt" className="transition-colors hover:text-foreground">Kontakt</a>
        </nav>

        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Webbico. Alla rättigheter förbehållna.</p>
      </div>
    </footer>
  );
}
