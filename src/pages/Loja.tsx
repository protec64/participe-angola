import { useState } from "react";
import { Search, ShoppingCart, Star, ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";

const products = [
  {
    id: 1,
    name: "Smartphone Xiaomi Redmi 15C 256GB 8GB RAM - Preto",
    image: "https://natalina-pro.online/assets/redmi-15c-transparent-CgzIyhAy.png",
    originalPrice: 927.00,
    price: 0.00,
    discount: 100,
    rating: 5.0,
    stock: 15,
    isLast: true,
  },
  {
    id: 2,
    name: "Smartphone Xiaomi Redmi Note 13 Pro 5G 256GB 8GB RAM Global - Azul",
    image: "https://natalina-pro.online/assets/redmi-note-13-pro-transparent-CpPC-YWT.png",
    originalPrice: 1878.00,
    price: 0.00,
    discount: 100,
    rating: 5.0,
    stock: 8,
    isLast: true,
  },
  {
    id: 3,
    name: "Smartphone POCO X7 Pro 256GB 8GB RAM - Preto",
    image: "https://natalina-pro.online/assets/poco-x7-pro-transparent-DQq3e0Nw.png",
    originalPrice: 927.00,
    price: 97.90,
    discount: 90,
    rating: 5.0,
    stock: 12,
    isLast: true,
  },
  {
    id: 4,
    name: "Tablet Xiaomi Pad 6 - Preto",
    image: "https://natalina-pro.online/assets/xiaomi-pad-6-transparent-CiFJfrUB.png",
    originalPrice: 2899.90,
    price: 126.90,
    discount: 90,
    rating: 5.0,
    stock: 22,
    isLast: false,
  },
  {
    id: 5,
    name: "Smartphone M6 Pro 512GB 12GB Ram Versão Global - Preto",
    image: "https://natalina-pro.online/assets/poco-m6-pro-transparent-uhgyY64E.png",
    originalPrice: 1757.57,
    price: 180.00,
    discount: 90,
    rating: 5.0,
    stock: 25,
    isLast: false,
  },
];

const Loja = () => {
  const [cartCount] = useState(0);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar */}
      <nav className="bg-white border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">X</span>
            </div>
            <span className="text-xl font-bold text-card-foreground">Xiaomi</span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-card-foreground font-medium border-b-2 border-orange pb-1">
              Início
            </a>
            <a href="#products" className="text-muted-foreground hover:text-card-foreground transition-colors">
              Produtos
            </a>
            <a href="#" className="text-muted-foreground hover:text-card-foreground transition-colors">
              Promoções
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="text-muted-foreground hover:text-card-foreground transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="relative text-muted-foreground hover:text-card-foreground transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-orange text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-orange/10 via-orange/5 to-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white border border-orange/20 rounded-full px-4 py-2 mb-6">
            <span className="text-lg">✨</span>
            <span className="text-orange text-sm font-medium">Promoção Especial</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-card-foreground mb-2">
            Mês do Cliente
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold text-orange mb-6">
            Xiaomi
          </h2>

          {/* Description */}
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
            Descubra a inovação que transforma seu dia a dia. Produtos premium com{" "}
            <span className="text-orange font-semibold">até 100% OFF</span> na taxa de resgate.
          </p>

          {/* CTA Button */}
          <Button
            onClick={scrollToProducts}
            className="bg-orange hover:bg-orange-hover text-white font-medium px-8 py-6 rounded-full text-base inline-flex items-center gap-2"
          >
            Ver Produtos
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

interface Product {
  id: number;
  name: string;
  image: string;
  originalPrice: number;
  price: number;
  discount: number;
  rating: number;
  stock: number;
  isLast: boolean;
}

const ProductCard = ({ product }: { product: Product }) => {
  const formatPrice = (value: number) => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-border/50 overflow-hidden hover:shadow-lg transition-shadow group">
      {/* Image Container */}
      <div className="relative bg-muted/30 p-6 h-48 flex items-center justify-center">
        {/* Discount Badge */}
        <div className="absolute top-3 left-3 bg-orange text-white text-xs font-bold px-2 py-1 rounded">
          -{product.discount}%
        </div>

        {/* Last Units Badge */}
        {product.isLast && (
          <div className="absolute top-3 right-3 bg-white border border-border/50 text-muted-foreground text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Últimas!
          </div>
        )}

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-3 h-3 fill-orange text-orange"
            />
          ))}
          <span className="text-muted-foreground text-xs ml-1">({product.rating})</span>
        </div>

        {/* Name */}
        <h3 className="text-card-foreground font-semibold text-sm mb-3 line-clamp-2 min-h-[40px]">
          {product.name}
        </h3>

        {/* Prices */}
        <div className="mb-2">
          <p className="text-muted-foreground text-xs line-through">
            {formatPrice(product.originalPrice)}
          </p>
          <p className="text-orange font-bold text-xl">
            {formatPrice(product.price)}
          </p>
        </div>

        {/* Stock */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-muted-foreground text-xs">
            Restam <span className="text-orange font-semibold">{product.stock}</span> unidades
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-orange rounded-full"
            style={{ width: `${Math.min(100, (product.stock / 30) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Loja;