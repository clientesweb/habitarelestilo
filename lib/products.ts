export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  tagline: string
  description: string
  isNew: boolean
  sizes: string[]
  colors: { name: string; hex: string }[]
  category: "ella" | "el" | "accesorios"
  subcategory: string
  material: string
  care: string[]
}

export const products: Product[] = [
  // ELLA - Women's Collection
  {
    id: "blazer-fluido-lino",
    name: "Blazer Fluido Lino",
    price: 189,
    image: "/elegant-oversized-linen-blazer-beige-minimalist-fa.jpg",
    images: [
      "/elegant-oversized-linen-blazer-beige-minimalist-fa.jpg",
      "/linen-blazer-back-view-beige.jpg",
      "/linen-blazer-detail-texture.jpg",
    ],
    tagline: "Para que te muevas libre",
    description:
      "Un blazer que fluye con vos. Confeccionado en lino europeo de primera calidad, con un corte oversized que abraza sin apretar. Perfecto para transicionar del día a la noche sin esfuerzo.",
    isNew: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Arena", hex: "#C4B7A6" },
      { name: "Terracota", hex: "#B87456" },
    ],
    category: "ella",
    subcategory: "Blazers",
    material: "100% Lino Europeo",
    care: ["Lavado a mano o en seco", "Planchar a temperatura media", "No usar secadora"],
  },
  {
    id: "vestido-midi-suelto",
    name: "Vestido Midi Suelto",
    price: 159,
    image: "/elegant-midi-flowing-dress-earth-tone-minimalist-f.jpg",
    images: [
      "/elegant-midi-flowing-dress-earth-tone-minimalist-f.jpg",
      "/midi-dress-back-view-earth-tone.jpg",
      "/midi-dress-detail-fabric.jpg",
    ],
    tagline: "Fluí con tu día",
    description:
      "Un vestido que te acompaña sin exigirte nada. Corte midi con caída natural, ideal para quienes buscan comodidad sin renunciar a la elegancia.",
    isNew: true,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Crudo", hex: "#F5F0E6" },
      { name: "Oliva", hex: "#8B8B6B" },
    ],
    category: "ella",
    subcategory: "Vestidos",
    material: "Viscosa y Lino",
    care: ["Lavado a máquina delicado", "No retorcer", "Secar a la sombra"],
  },
  {
    id: "pantalon-palazzo-ella",
    name: "Pantalón Palazzo",
    price: 139,
    image: "/wide-leg-palazzo-pants-beige-women-minimalist.jpg",
    images: ["/wide-leg-palazzo-pants-beige-women-minimalist.jpg", "/palazzo-pants-back-view.jpg", "/palazzo-pants-detail-waist.jpg"],
    tagline: "Libertad en cada paso",
    description: "Pantalón de pierna ancha con cintura elástica. Diseñado para moverse con vos, sin restricciones.",
    isNew: false,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Beige", hex: "#D4C4B0" },
      { name: "Negro", hex: "#2C2C2C" },
    ],
    category: "ella",
    subcategory: "Pantalones",
    material: "Tencel y Algodón Orgánico",
    care: ["Lavado a máquina 30°", "Planchar a baja temperatura"],
  },
  {
    id: "camisa-oversize-ella",
    name: "Camisa Oversize",
    price: 99,
    image: "/oversized-white-shirt-women-minimalist-fashion.jpg",
    images: ["/oversized-white-shirt-women-minimalist-fashion.jpg", "/white-shirt-back-view-women.jpg", "/white-shirt-detail-collar.jpg"],
    tagline: "El básico que lo cambia todo",
    description: "Una camisa que podés usar de mil formas. Dentro, fuera, abotonada o no. Tu regla, tu estilo.",
    isNew: false,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Blanco", hex: "#FFFFFF" },
      { name: "Celeste", hex: "#B5D4E8" },
    ],
    category: "ella",
    subcategory: "Camisas",
    material: "100% Algodón Orgánico",
    care: ["Lavado a máquina 40°", "Se puede usar secadora"],
  },
  {
    id: "falda-midi-lino",
    name: "Falda Midi Lino",
    price: 119,
    image: "/midi-linen-skirt-beige-women-minimalist.jpg",
    images: ["/midi-linen-skirt-beige-women-minimalist.jpg", "/linen-skirt-back-view.jpg", "/linen-skirt-detail-texture.jpg"],
    tagline: "Elegancia sin esfuerzo",
    description: "Falda midi con cintura elástica y caída fluida. Un clásico que nunca pasa de moda.",
    isNew: true,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Natural", hex: "#E8DFD0" },
      { name: "Terracota", hex: "#B87456" },
    ],
    category: "ella",
    subcategory: "Faldas",
    material: "100% Lino",
    care: ["Lavado a mano recomendado", "Planchar húmedo"],
  },
  {
    id: "top-tirantes-seda",
    name: "Top Tirantes Seda",
    price: 79,
    image: "/silk-camisole-top-cream-women-minimalist.jpg",
    images: ["/silk-camisole-top-cream-women-minimalist.jpg", "/silk-top-back-view.jpg", "/placeholder.svg?height=800&width=600"],
    tagline: "Suavidad sobre tu piel",
    description: "Top de tirantes en seda natural. Perfecto solo o para capas.",
    isNew: false,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Crema", hex: "#F5EDE4" },
      { name: "Negro", hex: "#2C2C2C" },
    ],
    category: "ella",
    subcategory: "Tops",
    material: "100% Seda Natural",
    care: ["Solo lavado en seco", "No planchar directamente"],
  },

  // ÉL - Men's Collection
  {
    id: "camisa-algodon-suave",
    name: "Camisa Algodón Suave",
    price: 89,
    image: "/white-organic-cotton-shirt-minimalist-fashion-men.jpg",
    images: [
      "/white-organic-cotton-shirt-minimalist-fashion-men.jpg",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Comodidad sin esfuerzo",
    description:
      "Una camisa que se siente como una segunda piel. Algodón orgánico de fibra larga para máxima suavidad.",
    isNew: false,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Blanco", hex: "#FFFFFF" },
      { name: "Celeste", hex: "#B5D4E8" },
      { name: "Arena", hex: "#C4B7A6" },
    ],
    category: "el",
    subcategory: "Camisas",
    material: "100% Algodón Orgánico",
    care: ["Lavado a máquina 40°", "Planchar a temperatura media"],
  },
  {
    id: "pantalon-holgado",
    name: "Pantalón Holgado",
    price: 129,
    image: "/wide-leg-trousers-brown-beige-minimalist-fashion.jpg",
    images: [
      "/wide-leg-trousers-brown-beige-minimalist-fashion.jpg",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Sin restricciones",
    description: "Pantalón de corte relajado con cintura ajustable. Para quienes valoran el movimiento.",
    isNew: false,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Marrón", hex: "#8B7355" },
      { name: "Beige", hex: "#D4C4B0" },
    ],
    category: "el",
    subcategory: "Pantalones",
    material: "Algodón y Lino",
    care: ["Lavado a máquina 30°", "No usar blanqueador"],
  },
  {
    id: "blazer-desestructurado",
    name: "Blazer Desestructurado",
    price: 199,
    image: "/placeholder.svg?height=800&width=600",
    images: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Elegancia relajada",
    description:
      "Un blazer sin hombreras ni formalidades. Perfecto para quienes quieren verse bien sin sentirse atados.",
    isNew: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Gris Piedra", hex: "#9B9B8E" },
      { name: "Azul Marino", hex: "#3D4F5F" },
    ],
    category: "el",
    subcategory: "Blazers",
    material: "Lana Merino y Lino",
    care: ["Lavado en seco recomendado", "Colgar para evitar arrugas"],
  },
  {
    id: "remera-basica-el",
    name: "Remera Básica",
    price: 49,
    image: "/placeholder.svg?height=800&width=600",
    images: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Lo esencial, perfeccionado",
    description: "La remera que vas a querer tener en todos los colores. Corte regular, ni muy ajustada ni muy suelta.",
    isNew: false,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Blanco", hex: "#FFFFFF" },
      { name: "Negro", hex: "#2C2C2C" },
      { name: "Gris", hex: "#7A7A7A" },
    ],
    category: "el",
    subcategory: "Remeras",
    material: "100% Algodón Pima",
    care: ["Lavado a máquina 40°", "Se puede usar secadora"],
  },
  {
    id: "short-lino-el",
    name: "Short Lino",
    price: 79,
    image: "/placeholder.svg?height=800&width=600",
    images: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Verano sin complicaciones",
    description: "Short de lino con cintura elástica y cordón. Fresco, cómodo, versátil.",
    isNew: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Natural", hex: "#E8DFD0" },
      { name: "Oliva", hex: "#8B8B6B" },
    ],
    category: "el",
    subcategory: "Shorts",
    material: "100% Lino",
    care: ["Lavado a máquina delicado", "Planchar húmedo"],
  },
  {
    id: "cardigan-liviano",
    name: "Cardigan Liviano",
    price: 119,
    image: "/placeholder.svg?height=800&width=600",
    images: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Abrigo sin peso",
    description: "Un cardigan que casi no sentís. Perfecto para las tardes de entretiempo.",
    isNew: false,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Gris Claro", hex: "#BEBEBE" },
      { name: "Azul", hex: "#5A7A8A" },
    ],
    category: "el",
    subcategory: "Tejidos",
    material: "Algodón y Cashmere",
    care: ["Lavado a mano con agua fría", "Secar en horizontal"],
  },

  // ACCESORIOS
  {
    id: "bolso-cuero-natural",
    name: "Bolso Cuero Natural",
    price: 249,
    image: "/placeholder.svg?height=800&width=600",
    images: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Compañero de todos los días",
    description: "Bolso tote en cuero vacuno curtido vegetal. Se vuelve más lindo con el uso.",
    isNew: true,
    sizes: ["Único"],
    colors: [
      { name: "Caramelo", hex: "#A67B5B" },
      { name: "Negro", hex: "#2C2C2C" },
    ],
    category: "accesorios",
    subcategory: "Bolsos",
    material: "Cuero Vacuno",
    care: ["Limpiar con paño húmedo", "Aplicar crema de cuero ocasionalmente"],
  },
  {
    id: "bufanda-lana-merino",
    name: "Bufanda Lana Merino",
    price: 89,
    image: "/placeholder.svg?height=800&width=600",
    images: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Calidez que abraza",
    description: "Bufanda amplia en lana merino extrafina. Suave, cálida, sin picazón.",
    isNew: false,
    sizes: ["Único"],
    colors: [
      { name: "Crema", hex: "#F5EDE4" },
      { name: "Gris", hex: "#9B9B8E" },
      { name: "Terracota", hex: "#B87456" },
    ],
    category: "accesorios",
    subcategory: "Bufandas",
    material: "100% Lana Merino",
    care: ["Lavado a mano con agua fría", "Secar en horizontal"],
  },
  {
    id: "cinturon-cuero-trenzado",
    name: "Cinturón Cuero Trenzado",
    price: 69,
    image: "/placeholder.svg?height=800&width=600",
    images: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "El detalle que completa",
    description: "Cinturón trenzado en cuero genuino. Flexible y ajustable a cualquier talle.",
    isNew: false,
    sizes: ["S/M", "M/L", "L/XL"],
    colors: [
      { name: "Marrón", hex: "#6B4423" },
      { name: "Negro", hex: "#2C2C2C" },
    ],
    category: "accesorios",
    subcategory: "Cinturones",
    material: "Cuero Genuino",
    care: ["Evitar contacto con agua", "Guardar enrollado"],
  },
  {
    id: "sombrero-paja",
    name: "Sombrero Paja Natural",
    price: 79,
    image: "/placeholder.svg?height=800&width=600",
    images: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Sol sin preocupaciones",
    description: "Sombrero artesanal de paja toquilla. Ligero, elegante, protector.",
    isNew: true,
    sizes: ["S", "M", "L"],
    colors: [{ name: "Natural", hex: "#E8DFD0" }],
    category: "accesorios",
    subcategory: "Sombreros",
    material: "Paja Toquilla",
    care: ["No exponer a lluvia", "Guardar en lugar seco"],
  },
  {
    id: "cartera-crossbody",
    name: "Cartera Crossbody",
    price: 159,
    image: "/placeholder.svg?height=800&width=600",
    images: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Lo esencial, siempre cerca",
    description: "Cartera compacta con correa ajustable. Perfecta para llevar lo justo y necesario.",
    isNew: false,
    sizes: ["Único"],
    colors: [
      { name: "Arena", hex: "#C4B7A6" },
      { name: "Negro", hex: "#2C2C2C" },
    ],
    category: "accesorios",
    subcategory: "Bolsos",
    material: "Cuero Vacuno",
    care: ["Limpiar con paño seco", "Evitar exposición prolongada al sol"],
  },
  {
    id: "panuelo-seda",
    name: "Pañuelo Seda",
    price: 59,
    image: "/placeholder.svg?height=800&width=600",
    images: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
    tagline: "Un toque de color",
    description: "Pañuelo cuadrado de seda con estampado exclusivo. Usalo en el cuello, en el pelo o en tu bolso.",
    isNew: true,
    sizes: ["Único"],
    colors: [
      { name: "Terracota Mix", hex: "#B87456" },
      { name: "Azul Mix", hex: "#5A7A8A" },
    ],
    category: "accesorios",
    subcategory: "Pañuelos",
    material: "100% Seda",
    care: ["Solo lavado en seco", "Guardar enrollado"],
  },
]

export function getProductsByCategory(category: "ella" | "el" | "accesorios") {
  return products.filter((p) => p.category === category)
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id)
}

export function getRelatedProducts(productId: string, limit = 4) {
  const product = getProductById(productId)
  if (!product) return []
  return products.filter((p) => p.category === product.category && p.id !== productId).slice(0, limit)
}
