import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/product";
import { perfumes } from "@/lib/catalog";

const families = [
  { name: "Ambarada", description: "Resinas, vainilla y especias" },
  { name: "Amaderada", description: "Vetiver, cedro y pachulí" },
  { name: "Gourmand", description: "Praliné, dátiles y tonka" },
  { name: "Floral", description: "Azahar, nardo y jazmín" },
];

export default function Home() {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <picture>
        <source media="(max-width: 740px)" srcSet="/media/hero-mobile.webp" />
        <Image src="/media/hero.webp" alt="" className="hero-photo" fill sizes="100vw" loading="eager" fetchPriority="high" />
      </picture>
      <div className="hero-shade" />
      <div className="hero-inner shell">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span /> PERFUMERÍA SELECTA · PERÚ</p>
          <h1 id="hero-title">El arte de<br /><em>dejar huella.</em></h1>
          <p className="hero-description">Perfumes con carácter. Descubre el tuyo.</p>
          <Link className="button hero-button" href="/coleccion">Explorar colección <ArrowUpRight size={17} /></Link>
        </div>
        <a className="hero-down" href="#seleccion" aria-label="Ir a la selección de perfumes"><ArrowDown size={18} /></a>
        <span className="hero-caption">NOIR ESSENCE <b /> CAMPAÑA DE LA CASA</span>
      </div>
    </section>

    <section id="seleccion" className="shell home-products">
      <div className="section-intro">
        <p className="eyebrow section-kicker"><span /> LA EDICIÓN NOIR <span /></p>
        <h2>La selección de la casa</h2>
        <p>Tres maneras de llevar una fragancia con carácter.</p>
      </div>
      <div className="product-grid">{perfumes.slice(0, 3).map((perfume) => <ProductCard perfume={perfume} key={perfume.slug} />)}</div>
      <div className="section-action"><Link className="button button-outline" href="/coleccion">Ver las 12 fragancias <ArrowRight size={17} /></Link></div>
    </section>

    <section id="la-firma" className="editorial" aria-labelledby="editorial-title">
      <div className="editorial-image"><Image src="/media/editorial.webp" alt="Canela, resina de ámbar y humo sobre piedra oscura" fill sizes="(max-width: 740px) 100vw, 55vw" /></div>
      <div className="editorial-copy">
        <p className="eyebrow">LA FIRMA NOIR ESSENCE</p>
        <h2 id="editorial-title">Lo que queda <em>en la piel.</em></h2>
        <p>El primer destello abre la historia. Horas después, cuando el perfume ya se ha mezclado con tu piel, aparece la parte que solo tú puedes llevar.</p>
        <a className="editorial-link" href="#familias">Descubrir las familias olfativas <ArrowUpRight size={16} /></a>
      </div>
    </section>

    <section id="familias" className="shell family-section">
      <div className="section-intro"><h2>Familias olfativas</h2><p>Empieza por las notas que más te atraen.</p></div>
      <div className="family-grid">{families.map(({ name, description }) => <Link key={name} href={`/coleccion?familia=${encodeURIComponent(name)}`}><div><h3>{name}</h3><p>{description}</p></div><ArrowUpRight size={19} /></Link>)}</div>
    </section>
  </>;
}
