import type { Metadata } from "next";
import Link from "next/link";
import { Catalog } from "@/components/catalog";
import { families } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Colección de perfumes",
  description: "Encuentra tu fragancia entre 12 perfumes de culto y de autor. Filtra por familia olfativa y precio en soles.",
};

export default async function CollectionPage({ searchParams }: { searchParams: Promise<{ familia?: string | string[] }> }) {
  const { familia } = await searchParams;
  const initialFamily = families.find((family) => family === familia) ?? "";
  return <div className="shell interior collection-page">
    <nav aria-label="Ruta de navegación" className="breadcrumbs"><Link href="/">Inicio</Link><span aria-hidden>/</span><span aria-current="page">Colección</span></nav>
    <div className="section-intro">
      <p className="eyebrow section-kicker"><span /> PERFUMERÍA SELECTA <span /></p>
      <h1>La colección</h1>
      <p>Encuentra una fragancia por casa, familia o por esa nota que siempre recuerdas.</p>
    </div>
    <Catalog key={initialFamily} initialFamily={initialFamily} />
  </div>;
}
