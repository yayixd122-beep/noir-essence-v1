import Link from "next/link";

export default function NotFound() {
  return <section className="shell empty checkout-empty"><h1>Página no encontrada</h1><Link className="button button-dark" href="/coleccion">Ir a la colección</Link></section>;
}
