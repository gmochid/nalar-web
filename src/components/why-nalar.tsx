const reasons = [
  {
    title: "Bukan Konsultan Biasa",
    description:
      "Tim kami membangun AI agent yang sudah berjalan di lingkungan produksi — bukan presentasi PowerPoint tentang AI.",
  },
  {
    title: "Paham Konteks Indonesia",
    description:
      "Bahasa Indonesia, regulasi lokal, sistem pemerintahan, dan cara kerja enterprise Indonesia bukan sesuatu yang kami pelajari dari luar.",
  },
  {
    title: "Software House + AI Expertise",
    description:
      "Azura Labs sudah 10+ tahun di custom software dan system integration. AI bukan pivot — ini ekstensi natural dari apa yang kami kuasai.",
  },
  {
    title: "Dari Consulting ke Produk Siap Pakai",
    description:
      "Butuh solusi cepat? Pandu, Brief, atau Sigap bisa langsung deploy. Butuh solusi custom? Tim kami siap bangun dari nol.",
  },
];

export function WhyNalar() {
  return (
    <section id="kenapa-nalar" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Kenapa Nalar?</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Ada banyak yang bicara soal AI. Kami yang membuatnya bekerja.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, i) => (
            <div key={reason.title} className="flex gap-5">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
