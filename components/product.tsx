"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { money, productImage, productUrl, type Perfume } from "@/lib/catalog";
import { useShop } from "./shop";
import { useState } from "react";

export function Favorite({ perfume }: { perfume: Perfume }) {
  const { favorites, toggleFavorite } = useShop();
  const selected = favorites.includes(perfume.slug);
  return <button type="button" className="icon favorite" aria-label={`Guardar ${perfume.brand} ${perfume.name} en favoritos`} aria-pressed={selected} onClick={() => toggleFavorite(perfume.slug)}>
    <Heart size={19} fill={selected ? "currentColor" : "none"} />
  </button>;
}

export function ProductCard({ perfume }: { perfume: Perfume }) {
  const { add } = useShop();
  return <article className="product-card">
    <div className="product-media">
      <Link href={productUrl(perfume.slug)} className="product-photo" aria-label={`Ver ${perfume.brand} ${perfume.name}`}>
        <Image src={productImage(perfume.slug)} alt={`Frasco ilustrativo de ${perfume.brand} ${perfume.name}`} fill sizes="(max-width: 700px) 50vw, 32vw" />
      </Link>
      <Favorite perfume={perfume} />
    </div>
    <div className="product-copy">
      <p className="eyebrow product-brand">{perfume.brand}</p>
      <h3><Link href={productUrl(perfume.slug)}>{perfume.name} <ArrowUpRight size={15} aria-hidden /></Link></h3>
      <p className="product-meta">{perfume.concentration} · {perfume.size} ml</p>
      <div className="product-bottom">
        <p>{money(perfume.price)}</p>
        <button className="icon quick-add" type="button" onClick={() => add(perfume.slug)} aria-label={`Añadir ${perfume.name} a la bolsa`}><Plus size={19} /></button>
      </div>
    </div>
  </article>;
}

export function Quantity({ value, onChange, label }: { value: number; onChange: (value: number) => void; label: string }) {
  return <div className="quantity" role="group" aria-label={label}>
    <button type="button" className="icon" aria-label="Reducir cantidad" disabled={value <= 1} onClick={() => onChange(value - 1)}><Minus size={15} /></button>
    <output aria-live="polite">{value}</output>
    <button type="button" className="icon" aria-label="Aumentar cantidad" disabled={value >= 20} onClick={() => onChange(value + 1)}><Plus size={15} /></button>
  </div>;
}

export function ProductActions({ perfume }: { perfume: Perfume }) {
  const [quantity, setQuantity] = useState(1);
  const { add } = useShop();
  return <div className="product-actions">
    <Quantity value={quantity} onChange={setQuantity} label="Cantidad del perfume" />
    <button className="button button-dark" type="button" onClick={() => add(perfume.slug, quantity)}>Añadir a la bolsa <ShoppingBag size={16} /></button>
    <Favorite perfume={perfume} />
  </div>;
}
