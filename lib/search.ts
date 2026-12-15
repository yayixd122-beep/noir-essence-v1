import { perfumes } from "./catalog";

const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
export function searchPerfumes(query: string) {
  const terms = normalize(query.trim()).split(/\s+/);
  return perfumes.filter((perfume) => {
    const searchable = normalize([perfume.brand, perfume.name, perfume.family, ...perfume.notes].join(" "));
    return terms.every((term) => searchable.includes(term));
  });
}
