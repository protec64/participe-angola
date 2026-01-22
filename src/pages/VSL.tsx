import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Search, Star, ChevronDown, Shield, CheckCircle, Gift, Clock, Users, Award, ThumbsUp, Zap, BadgeCheck, TrendingUp } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Maria Silva",
    location: "São Paulo, SP",
    date: "há 2 horas",
    rating: 5,
    text: "Não acreditei quando girei a roleta e ganhei um Redmi Note 13! Achei que era golpe, mas chegou em 5 dias. Muito feliz! 📱✨",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    productImage: "https://natalina-pro.online/assets/redmi-note-13-pro-transparent-CpPC-YWT.png",
    verified: true,
    helpful: 847,
  },
  {
    id: 2,
    name: "Carlos Eduardo",
    location: "Rio de Janeiro, RJ",
    date: "há 5 horas",
    rating: 5,
    text: "Girei a roleta só por curiosidade e caiu no POCO X7 Pro GRÁTIS! Produto original, com nota fiscal e tudo. Recomendo demais! 🎉",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    productImage: "https://natalina-pro.online/assets/poco-x7-pro-transparent-DQq3e0Nw.png",
    verified: true,
    helpful: 632,
  },
  {
    id: 3,
    name: "Ana Beatriz",
    location: "Belo Horizonte, MG",
    date: "há 8 horas",
    rating: 5,
    text: "Minha mãe não acreditou que eu ganhei um celular Xiaomi só girando uma roleta! Produto top, bateria dura o dia todo 🔋",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    productImage: "https://natalina-pro.online/assets/redmi-15c-transparent-CgzIyhAy.png",
    verified: true,
    helpful: 521,
  },
  {
    id: 4,
    name: "Pedro Henrique",
    location: "Curitiba, PR",
    date: "há 12 horas",
    rating: 5,
    text: "Participei da promoção da Xiaomi e ganhei o Redmi 15C! Já chegou, celular incrível. Valeu muito a pena responder o quiz! 🙌",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    productImage: "https://natalina-pro.online/assets/redmi-15c-transparent-CgzIyhAy.png",
    verified: true,
    helpful: 398,
  },
  {
    id: 5,
    name: "Juliana Costa",
    location: "Salvador, BA",
    date: "há 1 dia",
    rating: 5,
    text: "Girei a roleta e ganhei!!! 🎰 Smartphone Xiaomi original, veio na caixa lacrada. Melhor promoção que já participei na vida!",
    image: "https://randomuser.me/api/portraits/women/28.jpg",
    productImage: "https://natalina-pro.online/assets/redmi-note-13-pro-transparent-CpPC-YWT.png",
    verified: true,
    helpful: 756,
  },
];

const VSL = () => {
  const navigate = useNavigate();
  const [activeViewers, setActiveViewers] = useState(2847);
  const [recentWinners, setRecentWinners] = useState(47);

  const handleParticipate = () => {
    navigate("/quiz");
  };

  // Load Vturb player script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://scripts.converteai.net/f3ed0bc5-1481-4ed5-9287-6fd7423d7f7f/players/6971d70c521058214caf27d8/v4/player.js";
    script.async = true;
    document.head.appendChild(script);

    return () => {
      const existingScript = document.querySelector(`script[src="${script.src}"]`);
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  // Simulate live viewers
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveViewers(prev => prev + Math.floor(Math.random() * 5) - 2);
      if (Math.random() > 0.7) {
        setRecentWinners(prev => prev + 1);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-200/50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Search */}
          <div className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
            <Search className="w-5 h-5" />
            <span className="text-sm hidden sm:inline">Buscar...</span>
          </div>
          
          {/* Logo Xiaomi */}
          <div className="flex items-center">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Xiaomi_logo_%282021-%29.svg/2048px-Xiaomi_logo_%282021-%29.svg.png" 
              alt="Xiaomi" 
              className="h-7 md:h-8"
            />
          </div>
          
          {/* Nav Links */}
          <div className="flex items-center gap-3 md:gap-4 text-sm">
            <span className="text-orange-500 font-semibold cursor-pointer hover:text-orange-600 transition-colors flex items-center gap-1">
              <Gift className="w-4 h-4" />
              <span className="hidden sm:inline">Exclusivo</span>
            </span>
            <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold animate-pulse">
              PROMOÇÃO
            </span>
          </div>
        </div>
      </header>

      {/* Live Stats Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-2.5 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-center gap-6 md:gap-12 text-xs md:text-sm">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <Users className="w-4 h-4 text-green-400" />
              <span><strong className="text-green-400">{activeViewers.toLocaleString()}</strong> assistindo agora</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-400" />
              <span><strong className="text-yellow-400">{recentWinners}</strong> ganhadores hoje</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-400" />
              <span className="text-orange-400 font-semibold">Oferta por tempo limitado</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-orange-500/25">
            <Zap className="w-4 h-4" />
            PROMOÇÃO ESPECIAL XIAOMI 2025
            <Zap className="w-4 h-4" />
          </div>
        </div>

        {/* Title Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4 leading-tight">
            Uma <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Super Promoção</span> Xiaomi
            <br />
            <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-700">para nossos clientes especiais!</span>
          </h1>
          <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Assista ao vídeo abaixo, participe do nosso questionário exclusivo e concorra a um 
            <strong className="text-orange-600"> smartphone Xiaomi GRÁTIS!</strong>
          </p>
        </div>

        {/* Video Section with Vturb Player */}
        <div className="relative mb-8">
          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 rounded-2xl blur-lg opacity-30 animate-pulse"></div>
          
          <div className="relative bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
            {/* Top Bar */}
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-4 py-2.5 flex items-center justify-between border-b border-slate-700">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                </span>
                <span className="text-white text-xs font-semibold tracking-wide">AO VIVO</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-xs">
                <Users className="w-3.5 h-3.5" />
                <span>{activeViewers.toLocaleString()} assistindo</span>
              </div>
            </div>
            
            {/* Video Player */}
            <div 
              dangerouslySetInnerHTML={{
                __html: `<vturb-smartplayer id="vid-6971d70c521058214caf27d8" style="display: block; margin: 0 auto; width: 100%;"></vturb-smartplayer>`
              }}
            />
          </div>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Gift className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-xs md:text-sm font-semibold text-slate-800">100% Grátis</p>
            <p className="text-xs text-slate-500 hidden md:block">Sem pegadinha</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Shield className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-xs md:text-sm font-semibold text-slate-800">Oficial Xiaomi</p>
            <p className="text-xs text-slate-500 hidden md:block">Promoção garantida</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-xs md:text-sm font-semibold text-slate-800">Última Chance</p>
            <p className="text-xs text-slate-500 hidden md:block">Vagas limitadas</p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mb-8">
          <button
            onClick={handleParticipate}
            className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold text-lg md:text-xl px-10 md:px-16 py-5 md:py-6 rounded-2xl shadow-xl shadow-green-500/30 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 uppercase tracking-wide"
          >
            <span className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></span>
            <Gift className="w-6 h-6 relative" />
            <span className="relative">Participar Agora</span>
          </button>
          <p className="text-slate-500 text-sm mt-4 flex items-center justify-center gap-2">
            <Shield className="w-4 h-4 text-green-500" />
            Participação 100% gratuita e segura
          </p>
        </div>

        {/* Social Proof Mini */}
        <div className="flex items-center justify-center gap-2 text-sm text-slate-600 mb-4">
          <div className="flex -space-x-2">
            {reviews.slice(0, 4).map((review, i) => (
              <img 
                key={i}
                src={review.image} 
                alt="" 
                className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
              />
            ))}
          </div>
          <span className="ml-2">
            <strong className="text-slate-800">+12.847</strong> pessoas já participaram
          </span>
        </div>
      </main>

      {/* Reviews Section */}
      <section className="bg-gradient-to-b from-slate-100 to-slate-200 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              Avaliações Verificadas
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">O que nossos ganhadores dizem</h2>
          </div>

          {/* Reviews Header Card */}
          <div className="bg-white rounded-t-2xl p-6 shadow-sm border border-slate-200 border-b-0">
            {/* Rating */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="text-5xl font-black text-slate-900">4.9</div>
                <div>
                  <div className="flex mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${star <= 4 ? "text-yellow-400 fill-yellow-400" : "text-yellow-400 fill-yellow-200"}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-slate-500">Baseado em 7.632 avaliações</p>
                </div>
              </div>
              
              {/* Stats */}
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1.5 text-green-600">
                  <BadgeCheck className="w-5 h-5" />
                  <span className="font-semibold">98% recomendam</span>
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm">
                Tudo (7,6mil)
              </button>
              <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-full text-sm font-medium transition-colors">
                Com Mídia (3,17mil)
              </button>
              <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1">
                Estrela <ChevronDown className="w-4 h-4" />
              </button>
              <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1">
                Variação <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Reviews List */}
          <div className="bg-white rounded-b-2xl divide-y divide-slate-100 shadow-sm border border-slate-200 border-t-0">
            {reviews.map((review, index) => (
              <div 
                key={review.id} 
                className={`p-6 hover:bg-slate-50/50 transition-colors ${index === 0 ? 'bg-gradient-to-r from-yellow-50/50 to-transparent' : ''}`}
              >
                {/* User Info */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-slate-100"
                    />
                    {review.verified && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-bold text-slate-900">{review.name}</span>
                      {review.verified && (
                        <span className="inline-flex items-center gap-1 text-xs text-green-700 bg-green-100 px-2.5 py-1 rounded-full font-medium">
                          <CheckCircle className="w-3 h-3" />
                          Compra verificada
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <span>{review.location}</span>
                      <span>•</span>
                      <span>{review.date}</span>
                    </div>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${star <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-700 mb-4 leading-relaxed">{review.text}</p>

                {/* Product Image */}
                {review.productImage && (
                  <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 inline-flex items-center gap-3 border border-slate-200">
                    <img
                      src={review.productImage}
                      alt="Produto ganho"
                      className="h-20 object-contain"
                    />
                    <div className="hidden sm:block">
                      <p className="text-xs text-slate-500">Produto recebido</p>
                      <p className="text-sm font-semibold text-slate-800">Smartphone Xiaomi</p>
                    </div>
                  </div>
                )}

                {/* Helpful */}
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
                  <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                    <span>Útil ({review.helpful})</span>
                  </button>
                </div>
              </div>
            ))}

            {/* More Reviews */}
            <div className="p-6 text-center bg-slate-50/50">
              <button className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition-colors">
                <span>Ver mais 7.632 avaliações</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Xiaomi_logo_%282021-%29.svg/2048px-Xiaomi_logo_%282021-%29.svg.png" 
              alt="Xiaomi" 
              className="h-10 brightness-0 invert"
            />
          </div>

          {/* Trust Badges */}
          <div className="flex justify-center items-center gap-4 md:gap-6 flex-wrap mb-8">
            <div className="flex items-center gap-2 bg-slate-800 px-4 py-2.5 rounded-lg">
              <Shield className="w-5 h-5 text-green-400" />
              <span className="text-sm font-medium">Norton Secured</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-800 px-4 py-2.5 rounded-lg">
              <Shield className="w-5 h-5 text-blue-400" />
              <span className="text-sm font-medium">Google Safe</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-800 px-4 py-2.5 rounded-lg">
              <Star className="w-5 h-5 text-green-400 fill-green-400" />
              <span className="text-sm font-medium">Reclame Aqui RA1000</span>
            </div>
          </div>

          {/* Info */}
          <div className="text-center mb-8">
            <p className="text-slate-400 text-sm mb-2">Atendimento: seg. a sáb. 8h às 18h</p>
            <p className="text-slate-500 text-xs">
              Promoção oficial Xiaomi Brasil - Todos os direitos reservados
            </p>
          </div>

          {/* Copyright */}
          <div className="text-center text-xs text-slate-600 border-t border-slate-800 pt-6">
            <p>
              © 2010 - 2025 Xiaomi Communications Co., Ltd. | CNPJ: 35.527.587/0001-12 | 
              Avenida Brigadeiro Faria Lima, 3477 - São Paulo, SP
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VSL;
