import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-main">
      <div><Link className="wordmark" href="/">NOIR <i>Essence</i></Link><p>Una selección de perfumes con carácter.</p></div>
      <nav aria-label="Enlaces del pie de página"><Link href="/coleccion">Colección <ArrowUpRight size={14} /></Link><Link href="/#familias">Familias olfativas <ArrowUpRight size={14} /></Link><Link href="/#la-firma">La firma <ArrowUpRight size={14} /></Link></nav>
    </div>
    <div className="shell footer-bottom"><span>NOIR ESSENCE · Lima, Perú</span><span>Tienda de demostración · PEN S/</span></div>
  </footer>;
}
