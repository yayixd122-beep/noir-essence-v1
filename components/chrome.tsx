"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { money, perfumeBySlug, productImage, productUrl, type Perfume } from "@/lib/catalog";
import { searchPerfumes } from "@/lib/search";
import { Favorite, Quantity } from "./product";
import { useShop } from "./shop";

const navigation = [
  { label: "Colección", href: "/coleccion" },
  { label: "Familias olfativas", href: "/#familias" },
  { label: "La firma", href: "/#la-firma" },
];

function Navigation({ close }: { close?: () => void }) {
  return <>{navigation.map(({ label, href }) => <Link key={href} href={href} onClick={close}>{label}</Link>)}</>;
}

export function Header() {
  const { count, setPanel } = useShop();
  return <>
    <div className="announcement"><span aria-hidden>✦</span> Perfumería de autor y de culto <span aria-hidden>✦</span></div>
    <header className="site-header">
      <div className="header-inner">
        <nav className="desktop-nav" aria-label="Navegación principal"><Navigation /></nav>
        <button className="icon menu-trigger" aria-label="Abrir menú" onClick={() => setPanel("menu")}><Menu size={22} /></button>
        <Link className="wordmark" href="/" aria-label="Noir Essence, inicio">NOIR <i>Essence</i></Link>
        <div className="header-actions">
          <button className="icon" aria-label="Buscar perfumes" onClick={() => setPanel("search")}><Search size={21} /></button>
          <button className="icon header-heart" aria-label="Abrir favoritos" onClick={() => setPanel("favorites")}><Heart size={21} /></button>
          <button className="icon bag" aria-label={`Abrir bolsa, ${count} artículos`} onClick={() => setPanel("cart")}><ShoppingBag size={20} /><span aria-hidden>{count}</span></button>
        </div>
      </div>
    </header>
  </>;
}

function PerfumeRow({ perfume, close, children }: { perfume: Perfume; close: () => void; children?: React.ReactNode }) {
  return <li className="drawer-row">
    <Link href={productUrl(perfume.slug)} onClick={close} className="drawer-thumb" tabIndex={-1} aria-hidden><Image src={productImage(perfume.slug)} alt="" width={76} height={76} /></Link>
    <div className="drawer-info">
      <p className="eyebrow">{perfume.brand}</p>
      <Link className="drawer-product" href={productUrl(perfume.slug)} onClick={close}>{perfume.name}</Link>
      <p>{money(perfume.price)}</p>
      {children}
    </div>
  </li>;
}

export function ShopDrawer() {
  const { panel, setPanel, favorites, lines, total, setQuantity } = useShop();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const [query, setQuery] = useState("");
  const close = () => setPanel(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (panel && dialog && !dialog.open) dialog.showModal();
    if (!panel && dialog?.open) dialog.close();
  }, [panel]);

  const results = panel === "search" ? searchPerfumes(query) : [];
  const title = panel === "search" ? "Buscar perfume" : panel === "favorites" ? "Favoritos" : panel === "menu" ? "Explorar" : "Tu bolsa";

  return <dialog ref={dialogRef} className="drawer-dialog" aria-labelledby="drawer-title" onCancel={(event) => { event.preventDefault(); close(); }} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
    {panel && <motion.div key={panel} className="drawer" initial={reduced ? false : { x: 36, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.28, ease: "easeOut" }}>
      <div className="drawer-head"><h2 id="drawer-title">{title}</h2><button className="icon" aria-label="Cerrar panel" onClick={close}><X size={23} /></button></div>
      <div className="drawer-body">
        {panel === "menu" && <nav className="menu-links" aria-label="Navegación móvil"><Navigation close={close} /><button onClick={() => setPanel("favorites")}>Favoritos <Heart size={19} /></button></nav>}
        {panel === "search" && <>
          <label className="search-field drawer-search"><Search size={18} /><span className="sr-only">Buscar por perfume, casa o nota</span><input autoFocus type="search" placeholder="Perfume, casa o nota olfativa" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <p className="drawer-count" aria-live="polite">{query.trim() ? `${results.length} ${results.length === 1 ? "resultado" : "resultados"}` : "Selección de la casa"}</p>
          <ul>{(query.trim() ? results : results.slice(0, 3)).map((perfume) => <PerfumeRow key={perfume.slug} perfume={perfume} close={close} />)}</ul>
          {query.trim() && !results.length && <p>Prueba con otro perfume, marca o nota.</p>}
        </>}
        {panel === "favorites" && (favorites.length ? <ul>{favorites.map((slug) => {
          const perfume = perfumeBySlug.get(slug);
          return perfume && <PerfumeRow key={slug} perfume={perfume} close={close}><Favorite perfume={perfume} /></PerfumeRow>;
        })}</ul> : <div className="drawer-empty"><Heart size={28} /><p>Guarda los aromas que quieras volver a encontrar.</p><Link className="text-action" href="/coleccion" onClick={close}>Explorar la colección</Link></div>)}
        {panel === "cart" && (lines.length ? <ul>{lines.map(({ perfume, quantity }) => <PerfumeRow key={perfume.slug} perfume={perfume} close={close}>
          <div className="drawer-quantity"><Quantity label={`Cantidad de ${perfume.name}`} value={quantity} onChange={(value) => setQuantity(perfume.slug, value)} /><button className="text-action" onClick={() => setQuantity(perfume.slug, 0)} aria-label={`Retirar ${perfume.name}`}>Retirar</button></div>
        </PerfumeRow>)}</ul> : <div className="drawer-empty"><ShoppingBag size={28} /><p>Tu bolsa está vacía.</p><Link href="/coleccion" className="text-action" onClick={close}>Explorar la colección</Link></div>)}
      </div>
      {panel === "cart" && !!lines.length && <div className="drawer-foot"><p><span>Subtotal</span><strong>{money(total)}</strong></p><Link className="button button-dark" href="/checkout" onClick={close}>Continuar al checkout <ArrowRight size={17} /></Link></div>}
    </motion.div>}
  </dialog>;
}
