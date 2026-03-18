import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight">Nalar</span>
          <span className="text-xs text-muted-foreground font-medium">by Azura Labs</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#produk" className="hover:text-foreground transition-colors">Produk</a>
          <a href="#layanan" className="hover:text-foreground transition-colors">Layanan</a>
          <a href="#kenapa-nalar" className="hover:text-foreground transition-colors">Kenapa Nalar</a>
        </nav>
        <Button size="sm" render={<a href="#konsultasi" />}>
          Jadwalkan Konsultasi
        </Button>
      </div>
    </header>
  );
}
