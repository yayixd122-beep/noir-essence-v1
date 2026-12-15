export const families = ["Ambarada", "Aromática", "Amaderada", "Floral", "Gourmand", "Frutal"] as const;
export type Family = (typeof families)[number];
export type Perfume = {
  slug: string;
  brand: string;
  name: string;
  family: Family;
  concentration: "Eau de Parfum" | "Eau de Toilette";
  size: number;
  price: number;
  description: string;
  notes: [string, string, string];
};

export const perfumes: Perfume[] = [
  { slug: "bharara-king", brand: "Bharara", name: "King", family: "Frutal", concentration: "Eau de Parfum", size: 100, price: 329, description: "Un destello de naranja y limón abre paso a un corazón de frutas maduras. La vainilla y el ámbar le dan una estela cálida que permanece cerca de la piel.", notes: ["Naranja, limón, bergamota", "Acorde de frutas", "Vainilla, ámbar, almizcle blanco"] },
  { slug: "versace-eros", brand: "Versace", name: "Eros", family: "Aromática", concentration: "Eau de Toilette", size: 100, price: 389, description: "Menta fría y manzana verde sobre un fondo de vainilla y cedro. Una fragancia de contrastes marcados, con un frescor que acompaña incluso al secarse.", notes: ["Menta, manzana verde, limón", "Haba tonka, ambroxan, geranio", "Vainilla, cedro, vetiver, musgo de roble"] },
  { slug: "lattafa-khamrah", brand: "Lattafa", name: "Khamrah", family: "Gourmand", concentration: "Eau de Parfum", size: 100, price: 249, description: "Canela y nuez moscada abren una composición que recuerda a dátiles y praliné. El benjuí y la mirra equilibran ese dulzor con un fondo resinoso.", notes: ["Canela, nuez moscada, bergamota", "Dátiles, praliné, nardo, muguete", "Vainilla, tonka tostada, benjuí, mirra, akigalawood, madera ambarada"] },
  { slug: "dior-sauvage", brand: "Dior", name: "Sauvage", family: "Aromática", concentration: "Eau de Toilette", size: 100, price: 529, description: "Bergamota de Calabria y especias frescas, seguidas por el aire mineral del ambroxan y una estela de maderas secas.", notes: ["Bergamota de Calabria, pimienta", "Lavanda, pimienta de Sichuan, geranio", "Ambroxan, cedro, ládano"] },
  { slug: "ysl-libre", brand: "Yves Saint Laurent", name: "Libre", family: "Floral", concentration: "Eau de Parfum", size: 90, price: 639, description: "La lavanda aporta un filo aromático a la flor de azahar. Un fondo de vainilla redondea la composición sin apagar su luminosidad.", notes: ["Lavanda, mandarina, grosella negra, petitgrain", "Azahar, jazmín, lavanda", "Vainilla, cedro, almizcle, ámbar gris"] },
  { slug: "carolina-herrera-good-girl", brand: "Carolina Herrera", name: "Good Girl", family: "Floral", concentration: "Eau de Parfum", size: 80, price: 549, description: "La luminosidad del jazmín y el nardo encuentra profundidad en el cacao y el haba tonka. La almendra introduce el lado más cálido de la fragancia.", notes: ["Almendra, café, bergamota", "Jazmín sambac, nardo, azahar", "Haba tonka, cacao, vainilla, sándalo"] },
  { slug: "montblanc-explorer", brand: "Montblanc", name: "Explorer", family: "Amaderada", concentration: "Eau de Parfum", size: 100, price: 319, description: "La bergamota de salida se transforma en vetiver terroso y cuero. El pachulí prolonga una estela seca, de maderas y tierra.", notes: ["Bergamota, pomarosa, salvia", "Vetiver, cuero, sándalo", "Pachulí, ambroxan, akigalawood"] },
  { slug: "armaf-club-de-nuit-intense-man", brand: "Armaf", name: "Club de Nuit Intense Man", family: "Amaderada", concentration: "Eau de Toilette", size: 105, price: 259, description: "Limón vibrante, un corazón de abedul ahumado y un fondo de pachulí. La manzana y la piña conservan una nota jugosa entre las maderas.", notes: ["Limón, piña, bergamota, manzana, grosella negra", "Abedul, rosa, jazmín", "Almizcle, ámbar gris, pachulí, vainilla"] },
  { slug: "afnan-9pm", brand: "Afnan", name: "9PM", family: "Ambarada", concentration: "Eau de Parfum", size: 100, price: 239, description: "Manzana especiada con canela y una flor de azahar que cede terreno a la vainilla y al haba tonka. Dulce y expansiva.", notes: ["Manzana, canela, lavanda, bergamota", "Azahar, muguete", "Vainilla, haba tonka, ámbar, pachulí"] },
  { slug: "burberry-her", brand: "Burberry", name: "Her", family: "Frutal", concentration: "Eau de Parfum", size: 100, price: 589, description: "Frutos rojos triturados, violeta y jazmín. El fondo ambarado aporta una textura cremosa que suaviza la acidez de las primeras notas.", notes: ["Fresa, frambuesa, mora", "Violeta, jazmín", "Ámbar, maderas, almizcle"] },
  { slug: "mancera-red-tobacco", brand: "Mancera", name: "Red Tobacco", family: "Ambarada", concentration: "Eau de Parfum", size: 120, price: 629, description: "Tabaco intenso y especias oscuras, con incienso y maderas. A medida que se asienta, la vainilla suaviza su fondo sin borrar el carácter del tabaco.", notes: ["Azafrán, canela, incienso, nuez moscada, oud, manzana verde, pera", "Pachulí, jazmín", "Tabaco, ámbar, maderas, vetiver, vainilla, almizcle blanco"] },
  { slug: "maison-margiela-jazz-club", brand: "Maison Margiela", name: "Jazz Club", family: "Ambarada", concentration: "Eau de Toilette", size: 100, price: 659, description: "Un acorde de ron sobre hojas de tabaco y vainilla. La pimienta rosa enciende la salida antes de que aparezca el fondo ahumado.", notes: ["Pimienta rosa, neroli, limón", "Ron, salvia esclarea, vetiver", "Tabaco, vainilla, estoraque"] },
];

export const perfumeBySlug = new Map(perfumes.map((perfume) => [perfume.slug, perfume]));
export const money = (amount: number) => `S/ ${amount.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const productImage = (slug: string) => `/media/${slug}.webp`;
export const productUrl = (slug: string) => `/perfumes/${slug}`;
