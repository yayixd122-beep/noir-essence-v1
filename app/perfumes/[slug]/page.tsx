import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { ProductActions, ProductCard } from "@/components/product";
import { money, perfumeBySlug, perfumes, productImage } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => perfumes.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const perfume = perfumeBySlug.get((await params).slug);
  if (!perfume) return {};
  const title = `${perfume.brand} ${perfume.name} · ${perfume.size} ml`;
  return { title, description: perfume.description, openGraph: { title, description: perfume.description } };
}

export default async function PerfumePage({ params }: Props) {
  const perfume = perfumeBySlug.get((await params).slug);
  if (!perfume) notFound();
  const otherPerfumes = perfumes.filter(({ slug }) => slug !== perfume.slug);
  const related = [...otherPerfumes.filter(({ family }) => family === perfume.family), ...otherPerfumes.filter(({ family }) => family !== perfume.family)].slice(0, 3);
  const structured = { "@context": "https://schema.org", "@type": "Product", name: `${perfume.brand} ${perfume.name}`, description: perfume.description, image: productImage(perfume.slug), brand: { "@type": "Brand", name: perfume.brand } };

  return <div className="shell interior detail-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }} />
    <nav aria-label="Ruta de navegación" className="breadcrumbs"><Link href="/">Inicio</Link><span aria-hidden>/</span><Link href="/coleccion">Colección</Link><span aria-hidden>/</span><span aria-current="page">{perfume.name}</span></nav>
    <div className="detail-grid">
      <figure><div className="detail-photo"><Image src={productImage(perfume.slug)} alt={`Frasco ilustrativo de ${perfume.brand} ${perfume.name}`} fill preload sizes="(max-width: 740px) 100vw, 48vw" /></div><figcaption>Imagen ilustrativa del frasco</figcaption></figure>
      <div className="detail-info">
        <p className="eyebrow">{perfume.brand}</p>
        <h1>{perfume.name}</h1>
        <p className="detail-meta">{perfume.concentration} · {perfume.size} ml</p>
        <p className="detail-description">{perfume.description}</p>
        <Link className="family-link" href={`/coleccion?familia=${encodeURIComponent(perfume.family)}`}>Familia {perfume.family.toLowerCase()} <ArrowUpRight size={14} /></Link>
        <div className="detail-price">{money(perfume.price)} <small>Precio referencial</small></div>
        <ProductActions perfume={perfume} />
        <section className="notes" aria-labelledby="notes-title">
          <h2 id="notes-title">Pirámide olfativa</h2>
          <dl>{["Salida", "Corazón", "Fondo"].map((label, index) => <div key={label}><dt>{label}</dt><dd>{perfume.notes[index]}</dd></div>)}</dl>
        </section>
      </div>
    </div>
    <section className="related"><div className="section-intro"><h2>También en la colección</h2></div><div className="product-grid">{related.map((item) => <ProductCard key={item.slug} perfume={item} />)}</div></section>
  </div>;
}
