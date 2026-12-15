import type { Metadata } from "next";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/dm-sans/wght.css";
import { Header, ShopDrawer } from "@/components/chrome";
import { Footer } from "@/components/footer";
import { ShopProvider } from "@/components/shop";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "NOIR ESSENCE | Perfumería en Perú", template: "%s | NOIR ESSENCE" },
  description: "Explora una selección de perfumes de culto y de autor. Descubre sus notas olfativas y precios referenciales en soles peruanos.",
  applicationName: "NOIR ESSENCE",
  openGraph: { siteName: "NOIR ESSENCE", locale: "es_PE", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-PE"><body>
    <ShopProvider>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Header />
      <main id="contenido">{children}</main>
      <Footer />
      <ShopDrawer />
    </ShopProvider>
  </body></html>;
}
