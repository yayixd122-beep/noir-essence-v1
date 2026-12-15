"use client";

import { ArrowDownWideNarrow, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { families } from "@/lib/catalog";
import { searchPerfumes } from "@/lib/search";
import { ProductCard } from "./product";

export function Catalog({ initialFamily }: { initialFamily: string }) {
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState(initialFamily);
  const [budget, setBudget] = useState("");
  const [sort, setSort] = useState("");
  const results = searchPerfumes(query).filter((perfume) =>
    (!family || perfume.family === family) &&
    (!budget || (budget === "low" ? perfume.price < 350 : perfume.price >= 350)),
  );
  if (sort === "asc") results.sort((a, b) => a.price - b.price);
  if (sort === "desc") results.sort((a, b) => b.price - a.price);
  if (sort === "name") results.sort((a, b) => a.name.localeCompare(b.name, "es"));

  function reset() {
    setQuery("");
    setFamily("");
    setBudget("");
    setSort("");
  }

  return <>
    <div className="filters">
      <label className="search-field"><Search size={18} /><span className="sr-only">Buscar perfumes</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Perfume, casa o nota olfativa" /></label>
      <label><SlidersHorizontal size={17} /><span className="sr-only">Familia olfativa</span><select value={family} onChange={(event) => setFamily(event.target.value)}><option value="">Todas las familias</option>{families.map((label) => <option key={label}>{label}</option>)}</select></label>
      <label><span className="sr-only">Rango de precios</span><select value={budget} onChange={(event) => setBudget(event.target.value)}><option value="">Todos los precios</option><option value="low">Menos de S/ 350</option><option value="high">Desde S/ 350</option></select></label>
      <label><ArrowDownWideNarrow size={18} /><span className="sr-only">Ordenar perfumes</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="">Selección editorial</option><option value="asc">Menor precio</option><option value="desc">Mayor precio</option><option value="name">Nombre de A a Z</option></select></label>
    </div>
    <div className="filter-status"><p aria-live="polite">{results.length} {results.length === 1 ? "fragancia" : "fragancias"}</p>{(query || family || budget || sort) && <button className="text-action" onClick={reset}>Limpiar filtros</button>}</div>
    {results.length ? <div className="product-grid">{results.map((perfume) => <ProductCard key={perfume.slug} perfume={perfume} />)}</div> : <div className="empty"><h2>No encontramos fragancias</h2><p>Prueba con otra nota, marca o familia olfativa.</p><button className="button button-outline" onClick={reset}>Ver toda la colección</button></div>}
  </>;
}
