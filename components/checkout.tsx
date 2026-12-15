"use client";

import Link from "next/link";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { money } from "@/lib/catalog";
import { useShop } from "./shop";

export function Checkout() {
  const { lines, total, count, clearCart } = useShop();
  const [order, setOrder] = useState<{ reference: string; total: number } | null>(null);
  const submitted = useRef(false);
  const shipping = total >= 450 ? 0 : 15;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!lines.length || submitted.current) return;
    submitted.current = true;
    setOrder({ reference: `NE-${crypto.randomUUID().slice(0, 8).toUpperCase()}`, total: total + shipping });
    clearCart();
  }

  return <div className="shell interior checkout-page">
    <nav className="breadcrumbs" aria-label="Ruta de navegación"><Link href="/">Inicio</Link><span aria-hidden>/</span><Link href="/coleccion">Colección</Link><span aria-hidden>/</span><span aria-current="page">Checkout</span></nav>
    {order ? <div className="empty checkout-empty" role="status"><Check size={33} /><h1>Pedido simulado</h1><p>Referencia {order.reference} · {money(order.total)}</p><p>No se realizó ningún cobro ni envío.</p><Link className="button button-dark" href="/coleccion">Volver a la colección <ArrowRight size={16} /></Link></div> :
    !count ? <div className="empty checkout-empty"><ShoppingBag size={30} /><h1>Tu bolsa está vacía</h1><Link className="button button-dark" href="/coleccion">Explorar colección <ArrowRight size={16} /></Link></div> :
    <>
      <div className="section-intro"><h1>Finalizar pedido</h1><p>Checkout de demostración sin pagos reales. Usa datos ficticios.</p></div>
      <div className="checkout-grid">
        <form id="checkout-form" className="checkout-form" onSubmit={submit}>
          <h2>Datos de entrega</h2>
          <label>Nombre completo<input name="name" autoComplete="off" required maxLength={100} placeholder="Ej. Ana Pérez" /></label>
          <label>Correo electrónico<input type="email" name="email" autoComplete="off" required maxLength={150} placeholder="ana@example.com" /></label>
          <label>Dirección<input name="address" autoComplete="off" required maxLength={180} placeholder="Calle y número" /></label>
          <label>Distrito o ciudad<input name="city" autoComplete="off" required maxLength={100} placeholder="Ej. Miraflores, Lima" /></label>
          <p className="checkout-hint">Pago simulado. No se solicitan datos bancarios.</p>
        </form>
        <aside className="checkout-summary" aria-labelledby="summary-title">
          <h2 id="summary-title">Resumen del pedido</h2>
          <ul>{lines.map(({ perfume, quantity }) => <li key={perfume.slug}><span>{quantity} × {perfume.brand} {perfume.name}</span><span>{money(perfume.price * quantity)}</span></li>)}</ul>
          <dl><div><dt>Subtotal</dt><dd>{money(total)}</dd></div><div><dt>Envío simulado</dt><dd>{shipping ? money(shipping) : "Gratis"}</dd></div><div className="summary-total"><dt>Total</dt><dd>{money(total + shipping)}</dd></div></dl>
          <button form="checkout-form" type="submit" className="button button-dark">Confirmar pedido simulado <ArrowRight size={16} /></button>
        </aside>
      </div>
    </>}
  </div>;
}
