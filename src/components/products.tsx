import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const products = [
  {
    name: "Pandu",
    tagline: "Internal Knowledge Assistant",
    description:
      "Chatbot AI yang menjawab pertanyaan karyawan langsung dari dokumen internal — SOP, kebijakan, regulasi, dan manual — tanpa perlu cari manual.",
    usecases: ["SOP & Kebijakan", "Regulasi & Peraturan", "Manual Produk"],
    badge: "Tersedia",
  },
  {
    name: "Brief",
    tagline: "Meeting Intelligence Agent",
    description:
      "AI yang join rapat Zoom atau Google Meet, lalu otomatis menghasilkan ringkasan, action items, dan pemilik tugas — langsung dikirim ke Slack atau email.",
    usecases: ["Ringkasan Rapat", "Action Items Otomatis", "Integrasi Slack & Email"],
    badge: "Tersedia",
  },
  {
    name: "Sigap",
    tagline: "AI Onboarding & Assessment",
    description:
      "Karyawan baru practice skenario kerja nyata melalui roleplay dengan AI. HR mendapat proficiency report objektif tanpa perlu babysit satu per satu.",
    usecases: ["Onboarding Terstruktur", "Roleplay Skenario Nyata", "Proficiency Report"],
    badge: "Segera Hadir",
  },
];

export function Products() {
  return (
    <section id="produk" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Produk Kami</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Tiga produk yang sudah siap deploy — bukan proof of concept, tapi sistem yang benar-benar bekerja.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.name} className="flex flex-col">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">{product.name}</span>
                  <Badge
                    variant={product.badge === "Tersedia" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {product.badge}
                  </Badge>
                </div>
                <p className="text-sm font-medium text-primary">{product.tagline}</p>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 flex-1">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {product.description}
                </p>
                <ul className="space-y-2 mt-auto">
                  {product.usecases.map((uc) => (
                    <li key={uc} className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {uc}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
