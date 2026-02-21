import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Star, Clock, X, PartyPopper, Shield, Truck, Award, ChevronRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { products, Product } from "@/data/products";
import confetti from "canvas-confetti";

const Loja = () => {
  const [showPrizeBanner, setShowPrizeBanner] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const premio = searchParams.get("premio");
    if (premio === "xiaomi") {
      setShowPrizeBanner(true);
      const duration = 3000;
      const end = Date.now() + duration;
      const frame = () => {
        confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0, y: 0 }, colors: ['#FF6B00', '#FFD700', '#FFFFFF'] });
        confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1, y: 0 }, colors: ['#FF6B00', '#FFD700', '#FFFFFF'] });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      {/* Prize Banner */}
      {showPrizeBanner && (
        <div className="bg-gradient-to-r from-orange via-orange-hover to-orange text-white py-2.5 px-3 relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
          <div className="container mx-auto flex items-center justify-center gap-2 relative">
            <PartyPopper className="w-4 h-4" />
            <p className="text-xs md:text-sm font-medium text-center">
              🎉 Você ganhou um <span className="font-bold">Xiaomi GRÁTIS</span>! Resgate agora!
            </p>
            <button onClick={() => setShowPrizeBanner(false)} className="absolute right-0 p-1 hover:bg-white/20 rounded-full transition-colors">
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* Premium Navbar */}
      <nav className="bg-white border-b border-black/5 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.location.href = "/loja" + window.location.search}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg" alt="Xiaomi Logo" className="h-5 w-auto" />
            <div className="h-4 w-px bg-black/10" />
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground">Store</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#products" className="text-card-foreground font-medium hover:text-orange transition-colors">Produtos</a>
            <a href="#" className="text-muted-foreground hover:text-card-foreground transition-colors">Promoções</a>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-success/10 text-success px-3 py-1.5 rounded-full">
              <Shield className="w-3 h-3" />
              <span className="text-[10px] font-semibold uppercase tracking-wide">Site Oficial</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-card-foreground via-[#1a1a1a] to-card-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        <div className="container mx-auto px-4 py-10 md:py-16 relative">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-orange/20 text-orange px-4 py-1.5 rounded-full mb-4">
              <Zap className="w-3.5 h-3.5" />
              <span className="text-xs font-bold uppercase tracking-wider">Promoção Exclusiva</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-white mb-3 leading-tight">
              Produtos Xiaomi com até <span className="text-orange">100% OFF</span>
            </h1>
            <p className="text-white/60 text-sm md:text-base mb-6 max-w-lg mx-auto">
              Aproveite descontos exclusivos em smartphones e tablets selecionados. Estoque limitado.
            </p>
            <div className="flex items-center justify-center gap-6 text-white/50 text-xs">
              <div className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5" />
                <span>Frete Grátis</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>Garantia 12 meses</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>Produto Original</span>
              </div>
            </div>
          </div>
        </div>
        {/* Gradient fade to content */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#FAFAFA] to-transparent" />
      </section>

      {/* Products Section */}
      <section id="products" className="py-10 md:py-14">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg md:text-xl font-bold text-card-foreground">Produtos em Destaque</h2>
              <p className="text-muted-foreground text-xs mt-1">Selecione o produto para resgatar</p>
            </div>
            <div className="flex items-center gap-1.5 text-orange text-xs font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>Oferta por tempo limitado</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => window.location.href = `/produto/${product.id}` + window.location.search}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-10 border-t border-black/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { icon: Truck, title: "Envio Expresso", desc: "Entrega rápida e segura" },
              { icon: Shield, title: "Compra Segura", desc: "Dados 100% protegidos" },
              { icon: Award, title: "100% Original", desc: "Produtos autênticos Xiaomi" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-orange/10 flex items-center justify-center">
                  <Icon className="w-4.5 h-4.5 text-orange" />
                </div>
                <p className="text-xs font-semibold text-card-foreground">{title}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer variant="store" />
    </div>
  );
};

const ProductCard = ({ product, onClick, index }: { product: Product; onClick: () => void; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const isFree = product.price === 0;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-black/10 transition-all duration-500 group cursor-pointer hover:-translate-y-1.5 animate-fade-in border border-black/[0.04]"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Image */}
      <div className="relative bg-gradient-to-b from-[#f8f8f8] to-[#f0f0f0] p-8 h-56 flex items-center justify-center overflow-hidden">
        {/* Discount Badge */}
        <div className="absolute top-3 left-3 z-10">
          <div className="bg-card-foreground text-white text-[10px] font-bold px-2.5 py-1 rounded-md tracking-wide">
            -{product.discount}% OFF
          </div>
        </div>

        {/* Stock Badge */}
        {product.isLast && (
          <div className="absolute top-3 right-3 z-10">
            <div className="bg-destructive/10 text-destructive text-[10px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-destructive rounded-full animate-pulse" />
              Últimas unid.
            </div>
          </div>
        )}

        <img
          src={product.image}
          alt={product.name}
          className={`max-h-full max-w-full object-contain transition-all duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
        />

        {/* Quick Action */}
        <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 pt-10 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center justify-center gap-1.5 text-white text-xs font-medium">
            <span>Ver detalhes</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
          ))}
          <span className="text-muted-foreground text-[10px] ml-1 font-medium">({product.rating})</span>
        </div>

        {/* Name */}
        <h3 className="text-card-foreground font-semibold text-sm mb-4 line-clamp-2 min-h-[40px] leading-snug group-hover:text-orange transition-colors duration-300">
          {product.name}
        </h3>

        {/* Prices */}
        <div className="mb-4">
          <p className="text-muted-foreground text-[11px] line-through">{formatPrice(product.originalPrice)}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-card-foreground font-bold text-2xl">
              {isFree ? "GRÁTIS" : formatPrice(product.price)}
            </p>
            {isFree && (
              <span className="bg-success/10 text-success text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                100% off
              </span>
            )}
          </div>
        </div>

        {/* Stock bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-muted-foreground text-[10px]">Estoque disponível</span>
            <span className="text-orange text-[10px] font-bold">{product.stock} restantes</span>
          </div>
          <div className="w-full h-1 bg-black/[0.04] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange to-orange-hover rounded-full transition-all duration-1000"
              style={{ width: `${Math.min(100, (product.stock / 30) * 100)}%` }}
            />
          </div>
        </div>

        {/* CTA */}
        <Button
          onClick={(e) => {
            e.stopPropagation();
            window.location.href = product.checkoutUrl + (product.checkoutUrl.includes("?") ? "&" : "?") + window.location.search.substring(1);
          }}
          className="w-full bg-orange hover:bg-orange-hover text-white font-bold py-5 rounded-xl transition-all duration-300 shadow-lg shadow-orange/20 hover:shadow-xl hover:shadow-orange/30 text-sm"
        >
          {isFree ? "Resgatar Grátis" : "Resgatar Agora"}
        </Button>
      </div>
    </div>
  );
};

export default Loja;
