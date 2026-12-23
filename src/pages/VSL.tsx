import retrato1 from "@/assets/retrato-ilustrativo-1.webp.asset.json";
import retrato2 from "@/assets/retrato-ilustrativo-2.webp.asset.json";
import retrato3 from "@/assets/retrato-ilustrativo-3.webp.asset.json";
import retrato4 from "@/assets/retrato-ilustrativo-4.webp.asset.json";
import retrato5 from "@/assets/retrato-ilustrativo-5.webp.asset.json";
import xiaomiLogo from "@/assets/xiaomi-logo.svg.asset.json";

import { useEffect, useState } from "react";
import { Shield, CheckCircle, Gift, Clock, Users, Zap, BadgeCheck, ArrowRight, Lock, Flame, Star, MessageCircle, ThumbsUp } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Amélia Mucavele",
    location: "Maputo, Cidade de Maputo",
    time: "há 2 horas",
    text: "Pessoal, eu GIREI A ROLETA e caiu no telemóvel!! 🎰📱 Achei que era brincadeira, mas o Redmi Note 13 chegou em 5 dias, selado na caixa! Só paguei o envio!",
    avatar: retrato1.url,
    likes: 47,
  },
  {
    id: 2,
    name: "Celso Nhantumbo",
    location: "Beira, Sofala",
    time: "há 5 horas",
    text: "Fiz o questionário, girei a roleta e NÃO ACREDITO que ganhei o POCO X7 Pro! 🎉🔥 Produto 100% original com factura. A minha esposa achou que era uma burla, agora ela quer girar também (risos)",
    avatar: retrato2.url,
    likes: 83,
  },
  {
    id: 3,
    name: "Fátima Macuácua",
    location: "Nampula, Nampula",
    time: "há 8 horas",
    text: "Respondi o questionário da Xiaomi, cliquei em GIRAR e a roleta rodou... parou no TELEMÓVEL! 😱🎰 Chorei de emoção! O meu Redmi 15C chegou hoje!",
    avatar: retrato3.url,
    likes: 62,
  },
  {
    id: 4,
    name: "Ernesto Muchanga",
    location: "Chimoio, Manica",
    time: "há 12 horas",
    text: "Tentei a sorte na roleta depois do questionário... GANHEI NA PRIMEIRA TENTATIVA! 🎯📲 O Redmi 15C veio selado, original, com garantia de 1 ano!",
    avatar: retrato4.url,
    likes: 38,
  },
  {
    id: 5,
    name: "Lúcia Cossa",
    location: "Quelimane, Zambézia",
    time: "há 1 dia",
    text: "A ROLETA PAROU NO PRÉMIO MÁXIMO! 🏆🎰 Telemóvel Xiaomi original na minha mão! Já indiquei a toda a família girar também!",
    avatar: retrato5.url,
    likes: 91,
  },
];

const tickerItems = [
  "🔥 +7.632 vencedores",
  "🎉 Amélia de Maputo ganhou",
  "🏆 Celso da Beira recebeu o prémio",
  "👩 Fátima de Nampula recebeu!",
  "🔥 +7.632 vencedores",
  "🎉 Amélia de Maputo ganhou",
  "🏆 Celso da Beira recebeu o prémio",
  "👩 Fátima de Nampula recebeu!",
];

const VSL = () => {
  const [onlineUsers, setOnlineUsers] = useState(1247);
  const [spotsLeft, setSpotsLeft] = useState(23);

  const handleParticipate = () => {
    window.location.href = "/sd" + window.location.search;
  };

  // Simulate online users fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineUsers(prev => Math.max(800, prev + Math.floor(Math.random() * 5) - 2));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Slowly decrease spots
  useEffect(() => {
    const interval = setInterval(() => {
      setSpotsLeft(prev => Math.max(3, prev - (Math.random() > 0.7 ? 1 : 0)));
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  // Load Vturb player script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://scripts.converteai.net/65908a7c-4a08-4236-8f0b-c9406cbac7e0/players/6b2b620e5032537c21b59489/v4/player.js";
    script.async = true;
    document.head.appendChild(script);
    return () => {
      const existingScript = document.querySelector(`script[src="${script.src}"]`);
      if (existingScript) existingScript.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Ambient background effects - hidden on mobile for perf */}
      <div className="fixed inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/5 rounded-full blur-3xl" />
      </div>

      {/* Top Urgency Bar */}
      <div className="relative bg-gradient-to-r from-orange-600 via-orange-500 to-orange-600 py-2 px-2 sm:px-4 shadow-lg shadow-orange-500/20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.2)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm relative">
          <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-200 animate-pulse" />
          <span className="font-bold text-white">ATENÇÃO:</span>
          <span className="text-white/90 hidden xs:inline">Restam apenas</span>
          <span className="bg-white text-orange-600 font-black px-1.5 sm:px-2 py-0.5 rounded text-xs sm:text-sm">
            {spotsLeft}
          </span>
          <span className="text-white/90">vagas!</span>
          <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-200 animate-pulse" />
        </div>
      </div>

      {/* Live Counter Bar */}
      <div className="relative bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 py-2 sm:py-3 px-2 sm:px-4 border-b border-white/5">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-3 sm:gap-6 md:gap-10 text-xs sm:text-sm">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="relative">
              <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-green-500 rounded-full animate-ping absolute" />
              <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-green-500 rounded-full relative" />
            </div>
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400" />
            <span className="font-semibold text-white">{onlineUsers.toLocaleString()}</span>
            <span className="text-slate-400 hidden sm:inline">a assistir</span>
          </div>
          <div className="h-3 sm:h-4 w-px bg-slate-600" />
          <div className="flex items-center gap-1.5 sm:gap-2 text-orange-400">
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="font-medium text-xs sm:text-sm">Oferta limitada</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative max-w-4xl mx-auto px-3 sm:px-4 py-2 sm:py-5 md:py-8">
        {/* Official Badge */}
        <div className="flex justify-center mb-2 sm:mb-4">
          <div className="group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity animate-pulse hidden sm:block" />
            <div className="relative inline-flex items-center gap-2 sm:gap-3 bg-slate-900/90 backdrop-blur-sm text-white px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium border border-orange-500/30">
              <BadgeCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
              <span className="bg-gradient-to-r from-orange-300 via-amber-200 to-orange-300 bg-clip-text text-transparent font-semibold">
                Promoção Oficial
              </span>
              <img
                src={xiaomiLogo.url}
                alt="Xiaomi"
                width={20}
                height={20}
                className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 object-contain"
              />
            </div>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center mb-2 sm:mb-4">
          <h1 className="text-xl sm:text-2xl md:text-4xl font-black text-white leading-tight mb-1 sm:mb-3 px-2">
            Descubra Como Ganhar um{" "}
            <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              Telemóvel Xiaomi de Gama Alta
            </span>{" "}
            Original
          </h1>
          <p className="text-slate-400 text-sm sm:text-base md:text-lg font-light px-4">
            Veja o vídeo e participe na promoção exclusiva
          </p>
        </div>

        {/* Video Player */}
        <div className="relative mb-2 sm:mb-5">
          <div className="absolute -inset-3 sm:-inset-6 bg-gradient-to-r from-orange-500/20 via-amber-500/30 to-orange-500/20 rounded-2xl sm:rounded-3xl blur-xl sm:blur-2xl animate-pulse hidden sm:block" />
          <div className="absolute -inset-1.5 sm:-inset-3 bg-gradient-to-r from-orange-500/30 via-amber-500/40 to-orange-500/30 rounded-xl sm:rounded-2xl blur-lg sm:blur-xl hidden sm:block" />
          <div className="relative p-[2px] sm:p-[3px] rounded-xl sm:rounded-2xl bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 shadow-xl sm:shadow-2xl shadow-orange-500/20">
            <div className="bg-slate-950 rounded-xl sm:rounded-2xl overflow-hidden">
              <div
                dangerouslySetInnerHTML={{
                  __html: `<vturb-smartplayer id="vid-6b2b620e5032537c21b59489" style="display: block; margin: 0 auto; width: 100%;"></vturb-smartplayer>`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Trust Badges Row */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-3 mb-2 sm:mb-5 max-w-lg mx-auto">
          {[
            { icon: <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />, label: "Original" },
            { icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />, label: "Garantia" },
            { icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />, label: "Envio Rápido" },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex flex-col items-center gap-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl py-2 sm:py-4 hover:border-orange-500/30 transition-colors"
            >
              {badge.icon}
              <span className="text-slate-300 text-xs sm:text-sm font-medium">{badge.label}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mb-2 sm:mb-6">
          <button
            onClick={handleParticipate}
            className="group relative w-full max-w-md mx-auto bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500 hover:from-emerald-400 hover:via-green-400 hover:to-emerald-400 text-white font-black text-base sm:text-lg md:text-xl px-8 sm:px-14 py-4 sm:py-6 rounded-xl sm:rounded-2xl shadow-2xl shadow-green-500/30 transform hover:scale-[1.02] hover:-translate-y-0.5 transition-all duration-300 uppercase tracking-wider flex items-center justify-center gap-3"
          >
            <Gift className="w-5 h-5 sm:w-6 sm:h-6" />
            <span>Quero Participar</span>
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
            {/* Pulse ring */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl sm:rounded-2xl animate-ping opacity-20 pointer-events-none" />
          </button>

          {/* Security text */}
          <div className="flex items-center justify-center gap-4 mt-2 sm:mt-4 text-xs sm:text-sm text-slate-500">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>100% Seguro</span>
            </div>
            <div className="h-3 w-px bg-slate-700" />
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Sem compromisso</span>
            </div>
          </div>
        </div>
      </main>

      {/* Reviews Section */}
      <section className="relative py-4 sm:py-10 border-t border-white/5">
        <div className="max-w-2xl mx-auto px-3 sm:px-4">
          {/* Section Header */}
          <div className="text-center mb-4 sm:mb-8">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-4">
              <MessageCircle className="w-4 h-4 text-orange-400" />
              <span className="text-orange-300 text-xs font-semibold uppercase tracking-wider">Exemplos de testemunhos</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">
              Testemunhos <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">ilustrativos</span>
            </h2>
            <div className="flex items-center justify-center gap-2 mt-3">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} className={`w-5 h-5 ${s <= 4 ? "text-amber-400 fill-amber-400" : "text-amber-400/50 fill-amber-400/50"}`} />
                ))}
              </div>
              <span className="text-white font-bold text-lg">4,9</span>
              <span className="text-slate-500 text-sm">• 7.632 avaliações</span>
            </div>
          </div>

          <p className="text-muted-foreground text-xs text-center mb-4">Nomes, retratos e testemunhos fictícios para fins ilustrativos. Não representam clientes reais nem comprovam compras ou prémios.</p>

          {/* Review Cards */}
          <div className="space-y-3 sm:space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="relative bg-white/[0.03] backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-white/[0.06] hover:border-orange-500/20 transition-all duration-300"
              >
                {/* Header row */}
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={review.avatar}
                    alt={`Retrato ilustrativo de ${review.name}`}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-orange-500/30"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm sm:text-base truncate">{review.name}</span>

                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <span>{review.location}</span>
                      <span>•</span>
                      <span>{review.time}</span>
                    </div>
                  </div>
                  <div className="flex gap-0.5 shrink-0">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Review text */}
                <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">{review.text}</p>

                {/* Footer */}
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/5">
                  <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-orange-400 transition-colors">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{review.likes}</span>
                  </button>
                  <span className="text-xs text-emerald-500/70 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Retrato ilustrativo
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Second CTA */}
          <div className="text-center mt-8">
            <button
              onClick={handleParticipate}
              className="group w-full max-w-sm mx-auto bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500 hover:from-emerald-400 hover:via-green-400 hover:to-emerald-400 text-white font-black text-sm sm:text-base px-8 py-4 sm:py-5 rounded-xl shadow-xl shadow-green-500/20 transform hover:scale-[1.02] transition-all duration-300 uppercase tracking-wider flex items-center justify-center gap-3"
            >
              <Gift className="w-5 h-5" />
              <span>Quero Participar</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Scrolling Ticker */}
      <div className="relative bg-slate-950 border-t border-white/5 py-3 overflow-hidden">
        <div className="flex animate-[ticker_20s_linear_infinite] whitespace-nowrap">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="text-slate-400 text-sm mx-4 flex items-center gap-2">
              {item}
              <span className="text-slate-700">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VSL;
