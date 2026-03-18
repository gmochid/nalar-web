import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="px-6 py-12 border-t">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold">Nalar</span>
              <span className="text-xs text-muted-foreground">by Azura Labs</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              AI implementation partner untuk perusahaan dan instansi pemerintah Indonesia.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div className="space-y-3">
              <p className="font-medium">Produk</p>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#produk" className="hover:text-foreground transition-colors">Pandu</a></li>
                <li><a href="#produk" className="hover:text-foreground transition-colors">Brief</a></li>
                <li><a href="#produk" className="hover:text-foreground transition-colors">Sigap</a></li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="font-medium">Perusahaan</p>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#layanan" className="hover:text-foreground transition-colors">Layanan</a></li>
                <li><a href="#kenapa-nalar" className="hover:text-foreground transition-colors">Tentang</a></li>
                <li><a href="mailto:hello@nalar.id" className="hover:text-foreground transition-colors">Kontak</a></li>
              </ul>
            </div>
          </div>
        </div>
        <Separator />
        <div className="flex flex-col md:flex-row justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 Nalar. Bagian dari Azura Labs.</p>
          <p>hello@nalar.id</p>
        </div>
      </div>
    </footer>
  );
}
