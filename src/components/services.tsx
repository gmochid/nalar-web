const services = [
  {
    title: "Agentic Workflow Automation",
    description:
      "Otomatiskan alur kerja repetitif dengan AI agent — dari routing tiket operasional, incident response, hingga koordinasi internal yang berjalan sendiri.",
  },
  {
    title: "RAG-Based Knowledge System",
    description:
      "Bangun sistem tanya-jawab berbasis dokumen internal: regulasi, kebijakan, manual teknis. Karyawan dapat jawaban akurat dalam detik, bukan jam.",
  },
  {
    title: "Integrasi AI ke Sistem Existing",
    description:
      "Sambungkan LLM ke ERP, database, atau sistem legacy yang sudah berjalan. Tidak perlu ganti sistem lama — AI bekerja di atasnya.",
  },
  {
    title: "Custom AI Agent Development",
    description:
      "Untuk kebutuhan yang tidak terpenuhi oleh produk standar — kami rancang, bangun, dan deploy agent AI sesuai proses bisnis spesifik kamu.",
  },
];

export function Services() {
  return (
    <section id="layanan" className="py-24 px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Layanan Konsultasi</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Setiap bisnis punya kebutuhan berbeda. Kami implementasikan solusi AI yang sesuai — bukan template generik.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.title} className="space-y-3 p-6 rounded-lg border border-border">
              <h3 className="font-semibold text-lg">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
