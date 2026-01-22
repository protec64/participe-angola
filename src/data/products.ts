export interface Product {
  id: number;
  name: string;
  image: string;
  images: string[];
  originalPrice: number;
  price: number;
  discount: number;
  rating: number;
  stock: number;
  isLast: boolean;
  description: string;
  specs: { label: string; value: string }[];
  checkoutUrl: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Smartphone Xiaomi Redmi 15C 256GB 8GB RAM - Preto",
    image: "https://natalina-pro.online/assets/redmi-15c-transparent-CgzIyhAy.png",
    images: [
      "https://natalina-pro.online/assets/redmi-15c-transparent-CgzIyhAy.png",
      "https://natalina-pro.online/assets/redmi-15c-transparent-CgzIyhAy.png",
      "https://natalina-pro.online/assets/redmi-15c-transparent-CgzIyhAy.png",
    ],
    originalPrice: 927.00,
    price: 0.00,
    discount: 100,
    rating: 5.0,
    stock: 15,
    isLast: true,
    description: "O Xiaomi Redmi 15C é o smartphone perfeito para quem busca desempenho e qualidade. Com 256GB de armazenamento interno e 8GB de RAM, você terá espaço de sobra para todos os seus aplicativos, fotos e vídeos. A tela de alta resolução proporciona imagens nítidas e vibrantes, ideal para assistir vídeos ou jogar.",
    specs: [
      { label: "Memória RAM", value: "8GB" },
      { label: "Armazenamento", value: "256GB" },
      { label: "Cor", value: "Preto" },
      { label: "Sistema", value: "Android 14" },
      { label: "Garantia", value: "12 meses" },
    ],
    checkoutUrl: "https://pay.contato-mi.site/checkout?product=540e5f3e-e3fe-11f0-b2a5-46da4690ad53",
  },
  {
    id: 2,
    name: "Smartphone Xiaomi Redmi Note 13 Pro 5G 256GB 8GB RAM Global - Azul",
    image: "https://natalina-pro.online/assets/redmi-note-13-pro-transparent-CpPC-YWT.png",
    images: [
      "https://natalina-pro.online/assets/redmi-note-13-pro-transparent-CpPC-YWT.png",
      "https://natalina-pro.online/assets/redmi-note-13-pro-transparent-CpPC-YWT.png",
      "https://natalina-pro.online/assets/redmi-note-13-pro-transparent-CpPC-YWT.png",
    ],
    originalPrice: 1878.00,
    price: 0.00,
    discount: 100,
    rating: 5.0,
    stock: 8,
    isLast: true,
    description: "O Redmi Note 13 Pro 5G é a escolha ideal para quem deseja velocidade e conectividade de última geração. Com suporte a redes 5G, você terá downloads ultra-rápidos e streaming sem interrupções. A câmera de alta resolução captura fotos incríveis em qualquer cenário.",
    specs: [
      { label: "Memória RAM", value: "8GB" },
      { label: "Armazenamento", value: "256GB" },
      { label: "Cor", value: "Azul" },
      { label: "Conectividade", value: "5G" },
      { label: "Versão", value: "Global" },
      { label: "Garantia", value: "12 meses" },
    ],
    checkoutUrl: "https://pay.contato-mi.site/checkout?product=87361f49-8a15-11f0-9f10-46da4690ad53",
  },
  {
    id: 3,
    name: "Smartphone POCO X7 Pro 256GB 8GB RAM - Preto",
    image: "https://natalina-pro.online/assets/poco-x7-pro-transparent-DQq3e0Nw.png",
    images: [
      "https://natalina-pro.online/assets/poco-x7-pro-transparent-DQq3e0Nw.png",
      "https://natalina-pro.online/assets/poco-x7-pro-transparent-DQq3e0Nw.png",
      "https://natalina-pro.online/assets/poco-x7-pro-transparent-DQq3e0Nw.png",
    ],
    originalPrice: 927.00,
    price: 97.90,
    discount: 90,
    rating: 5.0,
    stock: 12,
    isLast: true,
    description: "O POCO X7 Pro é um smartphone de alto desempenho com processador potente e bateria de longa duração. Perfeito para gamers e usuários exigentes que precisam de velocidade e eficiência no dia a dia.",
    specs: [
      { label: "Memória RAM", value: "8GB" },
      { label: "Armazenamento", value: "256GB" },
      { label: "Cor", value: "Preto" },
      { label: "Processador", value: "MediaTek Dimensity" },
      { label: "Garantia", value: "12 meses" },
    ],
    checkoutUrl: "https://pay.contato-mi.site/checkout?product=a74ee311-e3fe-11f0-b2a5-46da4690ad53",
  },
  {
    id: 4,
    name: "Tablet Xiaomi Pad 6 - Preto",
    image: "https://natalina-pro.online/assets/xiaomi-pad-6-transparent-CiFJfrUB.png",
    images: [
      "https://natalina-pro.online/assets/xiaomi-pad-6-transparent-CiFJfrUB.png",
      "https://natalina-pro.online/assets/xiaomi-pad-6-transparent-CiFJfrUB.png",
      "https://natalina-pro.online/assets/xiaomi-pad-6-transparent-CiFJfrUB.png",
    ],
    originalPrice: 2899.90,
    price: 126.90,
    discount: 90,
    rating: 5.0,
    stock: 22,
    isLast: false,
    description: "O Xiaomi Pad 6 oferece uma experiência premium em tablet. Com tela de alta definição, processador rápido e design elegante, é perfeito para entretenimento, trabalho e estudos.",
    specs: [
      { label: "Tela", value: "11 polegadas" },
      { label: "Resolução", value: "2.8K" },
      { label: "Cor", value: "Preto" },
      { label: "Bateria", value: "8840mAh" },
      { label: "Garantia", value: "12 meses" },
    ],
    checkoutUrl: "https://pay.contato-mi.site/checkout?product=81f2d365-8a16-11f0-9f10-46da4690ad53",
  },
  {
    id: 5,
    name: "Smartphone M6 Pro 512GB 12GB Ram Versão Global - Preto",
    image: "https://natalina-pro.online/assets/poco-m6-pro-transparent-uhgyY64E.png",
    images: [
      "https://natalina-pro.online/assets/poco-m6-pro-transparent-uhgyY64E.png",
      "https://natalina-pro.online/assets/poco-m6-pro-transparent-uhgyY64E.png",
      "https://natalina-pro.online/assets/poco-m6-pro-transparent-uhgyY64E.png",
    ],
    originalPrice: 1757.57,
    price: 180.00,
    discount: 90,
    rating: 5.0,
    stock: 25,
    isLast: false,
    description: "O M6 Pro é o smartphone com mais armazenamento da linha. Com 512GB de espaço e 12GB de RAM, você nunca mais vai precisar se preocupar com memória. Versão global com suporte a múltiplos idiomas.",
    specs: [
      { label: "Memória RAM", value: "12GB" },
      { label: "Armazenamento", value: "512GB" },
      { label: "Cor", value: "Preto" },
      { label: "Versão", value: "Global" },
      { label: "Garantia", value: "12 meses" },
    ],
    checkoutUrl: "https://pay.contato-mi.site/checkout?product=f72267fb-8a15-11f0-9f10-46da4690ad53",
  },
];

export const getProductById = (id: number): Product | undefined => {
  return products.find((p) => p.id === id);
};
