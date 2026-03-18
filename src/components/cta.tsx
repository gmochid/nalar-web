import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section id="konsultasi" className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Siap Mengimplementasikan AI di Organisasi Kamu?
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Ceritakan tantangan operasional kamu. Kami akan bantu identifikasi di mana AI bisa memberikan
          dampak paling nyata — dan bagaimana cara mengimplementasikannya.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" render={<a href="mailto:hello@nalar.id" />}>
            Jadwalkan Konsultasi
          </Button>
          <Button size="lg" variant="outline" render={<a href="mailto:hello@nalar.id" />}>
            Kirim Email
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Cocok untuk perusahaan swasta (revenue ≥5M/tahun) dan instansi pemerintah
        </p>
      </div>
    </section>
  );
}
