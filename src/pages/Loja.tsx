import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, ShoppingCart, Star, ArrowRight, Clock, Sparkles, Gift, X, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { products, Product } from "@/data/products";
import confetti from "canvas-confetti";

const Loja = () => {
  const [cartCount] = useState(0);
  const [showPrizeBanner, setShowPrizeBanner] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const premio = searchParams.get("premio");
    if (premio === "xiaomi") {
      setShowPrizeBanner(true);
      
      // Trigger confetti celebration
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 4,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0 },
          colors: ['#FF6B00', '#FFD700', '#FFFFFF']
        });
        confetti({
          particleCount: 4,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0 },
          colors: ['#FF6B00', '#FFD700', '#FFFFFF']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [searchParams]);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <div className="min-h-screen flex flex-col bg-white">
      {/* Prize Banner */}
      {showPrizeBanner && (
        <div className="bg-gradient-to-r from-orange via-orange-hover to-orange text-white py-3 px-4 relative overflow-hidden animate-fade-in">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-10 -left-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
            <div className="absolute -bottom-10 -right-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
          </div>
          <div className="container mx-auto flex items-center justify-center gap-3 relative">
            <PartyPopper className="w-5 h-5 animate-bounce" />
            <p className="text-sm md:text-base font-semibold text-center">
              🎉 Parabéns! Você ganhou um <span className="font-bold underline">Xiaomi GRÁTIS</span> na roleta! Resgate agora!
            </p>
            <PartyPopper className="w-5 h-5 animate-bounce" />
            <button 
              onClick={() => setShowPrizeBanner(false)}
              className="absolute right-4 p-1 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => navigate("/loja")}>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg" 
              alt="Xiaomi Logo" 
              className="h-8 w-auto"
            />
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-card-foreground font-medium border-b-2 border-orange pb-1 hover:text-orange transition-colors">
              Início
            </a>
            <a href="#products" className="text-muted-foreground hover:text-card-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange hover:after:w-full after:transition-all">
              Produtos
            </a>
            <a href="#" className="text-muted-foreground hover:text-card-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange hover:after:w-full after:transition-all">
              Promoções
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full text-muted-foreground hover:text-card-foreground hover:bg-muted/50 transition-all">
              <Search className="w-5 h-5" />
            </button>
            <button className="relative p-2 rounded-full text-muted-foreground hover:text-card-foreground hover:bg-muted/50 transition-all">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange text-white text-xs rounded-full flex items-center justify-center font-medium animate-scale-in">
                  {cartCount}
                </span>}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-orange/10 via-orange/5 to-white py-16 md:py-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-orange/20 rounded-full px-5 py-2.5 mb-6 shadow-sm animate-fade-in">
            <Sparkles className="w-4 h-4 text-orange" />
            <span className="text-orange text-sm font-semibold">Promoção Especial</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-card-foreground mb-2 animate-fade-in" style={{
          animationDelay: "0.1s"
        }}>
            Mês do Cliente
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange to-orange-hover mb-6 animate-fade-in" style={{
          animationDelay: "0.2s"
        }}>
            Xiaomi
          </h2>

          {/* Description */}
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8 animate-fade-in" style={{
          animationDelay: "0.3s"
        }}>
            Descubra a inovação que transforma seu dia a dia. Produtos premium com{" "}
            <span className="text-orange font-semibold">até 100% OFF</span> na taxa de resgate.
          </p>

          {/* CTA Button */}
          <Button onClick={scrollToProducts} className="bg-gradient-to-r from-orange to-orange-hover hover:from-orange-hover hover:to-orange text-white font-semibold px-8 py-6 rounded-full text-base inline-flex items-center gap-2 shadow-lg shadow-orange/30 hover:shadow-xl hover:shadow-orange/40 transition-all hover:-translate-y-0.5 animate-fade-in" style={{
          animationDelay: "0.4s"
        }}>
            Ver Produtos
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-12 bg-gradient-to-b from-white to-muted/30">
        <div className="container mx-auto px-4">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => <ProductCard key={product.id} product={product} onClick={() => navigate(`/produto/${product.id}`)} index={index} />)}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer variant="store" />
    </div>;
};
const ProductCard = ({
  product,
  onClick,
  index
}: {
  product: Product;
  onClick: () => void;
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const formatPrice = (value: number) => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  };
  return <div onClick={onClick} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} className="bg-white rounded-2xl border border-border/50 overflow-hidden hover:shadow-xl hover:shadow-orange/10 transition-all duration-300 group cursor-pointer hover:-translate-y-1 animate-fade-in" style={{
    animationDelay: `${index * 0.1}s`
  }}>
      {/* Image Container */}
      <div className="relative bg-gradient-to-br from-muted/30 to-muted/50 p-6 h-52 flex items-center justify-center overflow-hidden">
        {/* Discount Badge */}
        <div className="absolute top-3 left-3 bg-gradient-to-r from-orange to-orange-hover text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg shadow-orange/25 z-10">
          -{product.discount}%
        </div>

        {/* Last Units Badge */}
        {product.isLast && <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm border border-orange/20 text-orange text-xs font-semibold px-2.5 py-1.5 rounded-full flex items-center gap-1.5 z-10 animate-pulse">
            <Clock className="w-3 h-3" />
            Últimas!
          </div>}

        {/* Product Image */}
        <img src={product.image} alt={product.name} className={`max-h-full max-w-full object-contain transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`} />

        {/* Hover overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-orange/10 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-orange text-orange" />)}
          <span className="text-muted-foreground text-xs ml-1 font-medium">({product.rating})</span>
        </div>

        {/* Name */}
        <h3 className="text-card-foreground font-semibold text-sm mb-3 line-clamp-2 min-h-[40px] group-hover:text-orange transition-colors">
          {product.name}
        </h3>

        {/* Prices */}
        <div className="mb-3">
          <p className="text-muted-foreground text-xs line-through">
            {formatPrice(product.originalPrice)}
          </p>
          <p className="text-orange font-bold text-2xl">
            {formatPrice(product.price)}
          </p>
        </div>

        {/* Stock */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-muted-foreground text-xs">
            Restam <span className="text-orange font-bold">{product.stock}</span> unidades
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mb-4">
          <div className="h-full bg-gradient-to-r from-orange to-orange-hover rounded-full transition-all duration-1000" style={{
          width: `${Math.min(100, product.stock / 30 * 100)}%`
        }} />
        </div>

        {/* CTA Button */}
        <Button className="w-full bg-gradient-to-r from-orange to-orange-hover hover:from-orange-hover hover:to-orange text-white font-semibold py-5 rounded-xl shadow-md shadow-orange/20 hover:shadow-lg hover:shadow-orange/30 transition-all">
          Resgatar Agora
        </Button>
      </div>
    </div>;
};
export default Loja;