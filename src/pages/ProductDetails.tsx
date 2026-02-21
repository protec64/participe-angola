import { useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, Star, Truck, Shield, Check, ChevronRight, Zap, Award, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { getProductById } from "@/data/products";

const ProductDetails = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);

  const product = getProductById(Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAFAFA]">
        <p className="text-muted-foreground text-lg mb-4">Produto não encontrado</p>
        <Button onClick={() => window.location.href = "/loja" + window.location.search} variant="outline">
          Voltar para a Loja
        </Button>
      </div>
    );
  }

  const formatPrice = (value: number) =>
    value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const isFree = product.price === 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      {/* Premium Navbar */}
      <nav className="bg-white border-b border-black/5 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={() => window.location.href = "/loja" + window.location.search}
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg"
              alt="Xiaomi Logo"
              className="h-5 w-auto"
            />
            <div className="h-4 w-px bg-black/10" />
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground">Store</span>
          </div>

          <button
            onClick={() => window.location.href = "/loja" + window.location.search}
            className="flex items-center gap-1.5 text-muted-foreground hover:text-card-foreground transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Voltar</span>
          </button>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-black/[0.03]">
        <div className="container mx-auto px-4 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <button onClick={() => window.location.href = "/loja" + window.location.search} className="hover:text-orange transition-colors">
              Loja
            </button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-card-foreground font-medium truncate max-w-[200px]">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Content */}
      <main className="flex-1 py-6 md:py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
            {/* Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative bg-transparent rounded-2xl p-8 aspect-square flex items-center justify-center border border-black/[0.04] shadow-sm overflow-hidden group">
                {/* Discount */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="bg-card-foreground text-white text-[10px] font-bold px-3 py-1.5 rounded-lg tracking-wide">
                    -{product.discount}% OFF
                  </div>
                </div>

                {product.isLast && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="bg-destructive/10 text-destructive text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-destructive rounded-full animate-pulse" />
                      Últimas unidades
                    </div>
                  </div>
                )}

                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2.5 justify-center">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-16 h-16 rounded-xl border-2 p-1.5 transition-all duration-300 ${
                      selectedImage === index
                        ? "border-orange bg-orange/5 shadow-md shadow-orange/10"
                        : "border-black/[0.06] hover:border-orange/40 bg-white"
                    }`}
                  >
                    <img src={img} alt={`${product.name} - ${index + 1}`} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-5">
              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-muted-foreground text-xs font-medium">
                  {product.rating} • {product.stock} em estoque
                </span>
              </div>

              {/* Name */}
              <h1 className="text-xl md:text-2xl font-bold text-card-foreground leading-tight">
                {product.name}
              </h1>

              {/* Prices */}
              <div className="bg-white rounded-2xl p-5 border border-black/[0.04] space-y-2">
                <p className="text-muted-foreground text-sm line-through">
                  De: {formatPrice(product.originalPrice)}
                </p>
                <div className="flex items-baseline gap-3">
                  <p className="text-card-foreground font-bold text-3xl md:text-4xl">
                    {isFree ? "GRÁTIS" : formatPrice(product.price)}
                  </p>
                  {isFree ? (
                    <span className="bg-success/10 text-success text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                      100% off
                    </span>
                  ) : (
                    <span className="bg-orange/10 text-orange text-xs font-semibold px-2.5 py-1 rounded-md">
                      Economize {formatPrice(product.originalPrice - product.price)}
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-xs">
                  Taxa de resgate com {product.discount}% de desconto
                </p>

                {/* Stock bar */}
                <div className="pt-3 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-[10px]">Estoque disponível</span>
                    <span className="text-orange text-[10px] font-bold">{product.stock} restantes</span>
                  </div>
                  <div className="w-full h-1 bg-black/[0.04] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange to-orange-hover rounded-full"
                      style={{ width: `${Math.min(100, (product.stock / 30) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* CTA */}
              <Button
                onClick={() =>
                  window.location.href =
                    product.checkoutUrl +
                    (product.checkoutUrl.includes("?") ? "&" : "?") +
                    window.location.search.substring(1)
                }
                className="w-full bg-orange hover:bg-orange-hover text-white font-bold py-6 text-base rounded-xl shadow-lg shadow-orange/20 hover:shadow-xl hover:shadow-orange/30 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" />
                {isFree ? "Resgatar Grátis" : "Resgatar Agora"}
              </Button>

              {/* Benefits */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Truck, title: "Frete Grátis", desc: "Todo Brasil" },
                  { icon: Shield, title: "Garantia", desc: "12 meses" },
                  { icon: Award, title: "Original", desc: "100% autêntico" },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="bg-white rounded-xl p-3 border border-black/[0.04] text-center">
                    <div className="w-8 h-8 mx-auto mb-1.5 rounded-lg bg-orange/10 flex items-center justify-center">
                      <Icon className="w-3.5 h-3.5 text-orange" />
                    </div>
                    <p className="text-[11px] font-semibold text-card-foreground">{title}</p>
                    <p className="text-[9px] text-muted-foreground">{desc}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="bg-white rounded-2xl p-5 border border-black/[0.04] space-y-3">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-orange" />
                  <h2 className="text-sm font-bold text-card-foreground">Descrição</h2>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
              </div>

              {/* Specs */}
              <div className="bg-white rounded-2xl border border-black/[0.04] overflow-hidden">
                <div className="px-5 py-3.5 border-b border-black/[0.04] flex items-center gap-2">
                  <Check className="w-4 h-4 text-orange" />
                  <h2 className="text-sm font-bold text-card-foreground">Especificações</h2>
                </div>
                {product.specs.map((spec, index) => (
                  <div
                    key={index}
                    className={`flex justify-between px-5 py-3 text-sm ${
                      index !== product.specs.length - 1 ? "border-b border-black/[0.03]" : ""
                    } ${index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"}`}
                  >
                    <span className="text-muted-foreground text-xs">{spec.label}</span>
                    <span className="text-card-foreground text-xs font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer variant="store" />
    </div>
  );
};

export default ProductDetails;
