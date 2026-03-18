import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <Badge variant="secondary" className="text-xs font-medium">
          AI Implementation Partner · Indonesia
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight">
          AI Agent yang Benar-Benar{" "}
          <span className="text-primary">Bekerja</span>{" "}
          untuk Bisnis Kamu
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Nalar membantu perusahaan dan instansi pemerintah mengintegrasikan AI ke operasional —
          mulai dari solusi siap pakai hingga implementasi custom sesuai kebutuhan spesifik bisnis kamu.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" render={<a href="#konsultasi" />}>
            Jadwalkan Konsultasi
          </Button>
          <Button size="lg" variant="outline" render={<a href="#produk" />}>
            Lihat Produk Kami
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Dipercaya oleh perusahaan swasta & instansi pemerintah di Indonesia
        </p>
      </div>
    </section>
  );
}
