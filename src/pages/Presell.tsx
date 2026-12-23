import retrato1 from "@/assets/retrato-ilustrativo-1.webp.asset.json";
import retrato2 from "@/assets/retrato-ilustrativo-2.webp.asset.json";
import retrato3 from "@/assets/retrato-ilustrativo-3.webp.asset.json";
import retrato4 from "@/assets/retrato-ilustrativo-4.webp.asset.json";
import retrato5 from "@/assets/retrato-ilustrativo-5.webp.asset.json";
import xiaomiLogo from "@/assets/xiaomi-logo.svg.asset.json";
import { useEffect, useState, useRef } from "react";
import { Shield, Lock, ArrowRight, Star, ChevronDown, CheckCircle, Gift, Clock, Users, Sparkles, Award, Zap, Trophy, Crown, Eye, TrendingUp, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [{
  id: 1,
  name: "Amélia Mucavele",
  location: "Maputo, Cidade de Maputo",
  date: "há 2 horas",
  rating: 5,
  text: "Pessoal, eu GIREI A ROLETA e caiu no telemóvel!! 🎰📱 Achei que era brincadeira, mas o Redmi Note 13 chegou em 5 dias, selado na caixa! Só paguei o envio de R$47,90. Melhor sorte da minha vida!",
  image: retrato1.url,
  verified: true
}, {
  id: 2,
  name: "Celso Nhantumbo",
  location: "Beira, Sofala",
  date: "há 5 horas",
  rating: 5,
  text: "Fiz o questionário, girei a roleta e NÃO ACREDITO que ganhei o POCO X7 Pro! 🎉🔥 A roleta parou exactamente no telemóvel! Produto 100% original com factura. A minha esposa achou que era uma burla, agora ela quer girar também (risos)",
  image: retrato2.url,
  verified: true
}, {
  id: 3,
  name: "Fátima Macuácua",
  location: "Nampula, Nampula",
  date: "há 8 horas",
  rating: 5,
  text: "Respondi o questionário da Xiaomi, cliquei em GIRAR e a roleta rodou... parou no TELEMÓVEL! 😱🎰 Chorei de emoção! O meu Redmi 15C chegou hoje, bateria dura 2 dias! Obrigada Xiaomi!",
  image: retrato3.url,
  verified: true
}, {
  id: 4,
  name: "Ernesto Muchanga",
  location: "Chimoio, Manica",
  date: "há 12 horas",
  rating: 5,
  text: "Tentei a sorte na roleta depois do questionário... GANHEI NA PRIMEIRA TENTATIVA! 🎯📲 O Redmi 15C veio selado, original, com garantia de 1 ano. Ainda não acredito que só paguei o envio!",
  image: retrato4.url,
  verified: true
}, {
  id: 5,
  name: "Lúcia Cossa",
  location: "Quelimane, Zambézia",
  date: "há 1 dia",
  rating: 5,
  text: "Eu girava e pensava 'não vai dar em nada'... A ROLETA PAROU NO PRÉMIO MÁXIMO! 🏆🎰 Telemóvel Xiaomi original na minha mão! Já indiquei a toda a família girar também!",
  image: retrato5.url,
  verified: true
}];

const loadingSteps = [
  "A verificar a sua elegibilidade...",
  "A verificar promoções disponíveis...",
  "A carregar ofertas exclusivas...",
  "A preparar o seu acesso VIP...",
  "Quase lá! A finalizar..."
];

const Presell = () => {
  const [progress, setProgress] = useState(0);
  const [showVSL, setShowVSL] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(1247);
  const [currentStep, setCurrentStep] = useState(0);
  const [buttonVisible, setButtonVisible] = useState(false);
  const vslRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setButtonVisible(true), 400);
          return 100;
        }
        return prev + 1;
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  // Update loading step based on progress
  useEffect(() => {
    const stepIndex = Math.min(Math.floor(progress / 20), loadingSteps.length - 1);
    setCurrentStep(stepIndex);
  }, [progress]);

  // Simulate online users fluctuation (only when VSL is shown)
  useEffect(() => {
    if (!showVSL) return;
    const interval = setInterval(() => {
      setOnlineUsers(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 3000);
    return () => clearInterval(interval);
  }, [showVSL]);

  // Load Vturb player script (only when VSL is shown)
  useEffect(() => {
    if (!showVSL) return;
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
  }, [showVSL]);

  const handleShowVSL = () => {
    setShowVSL(true);
    setTimeout(() => {
      vslRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleParticipate = () => {
    window.location.href = "/sd" + window.location.search;
  };

  // Calcula o stroke-dashoffset para o círculo
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  if (showVSL) {
    return (
      <div ref={vslRef} className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
        {/* Ambient background effects */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/5 rounded-full blur-3xl" />
        </div>

        {/* Header */}
        <header className="relative bg-slate-900/80 backdrop-blur-xl sticky top-0 z-50 border-b border-white/5">
        </header>

        {/* Live Counter Bar */}
        <div className="relative bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 py-3 px-4 shadow-lg shadow-orange-500/20">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] animate-pulse" />
          <div className="max-w-4xl mx-auto flex items-center justify-center gap-8 text-sm relative">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-ping absolute" />
                <div className="w-2.5 h-2.5 bg-white rounded-full relative" />
              </div>
              <Users className="w-4 h-4" />
              <span className="font-semibold text-white">{onlineUsers.toLocaleString()} pessoas em linha</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-white/90">
              <Zap className="w-4 h-4" />
              <span className="font-medium">Promoção por tempo limitado</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="relative max-w-4xl mx-auto px-4 py-10 md:py-16">
          {/* Premium Badge */}
          <div className="flex justify-center mb-8">
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity" />
              <div className="relative inline-flex items-center gap-3 bg-slate-900/90 backdrop-blur-sm text-white px-6 py-3 rounded-full text-sm font-medium border border-orange-500/30">
                <Gift className="w-5 h-5 text-orange-400" />
                <span className="bg-gradient-to-r from-orange-300 via-amber-200 to-orange-300 bg-clip-text text-transparent font-semibold">
                  Promoção Xiaomi em Moçambique
                </span>
                <Award className="w-5 h-5 text-amber-400" />
              </div>
            </div>
          </div>

          {/* Video Section with Premium Frame */}
          <div className="relative mb-10">
            {/* Glow effects */}
            <div className="absolute -inset-8 bg-gradient-to-r from-orange-500/20 via-amber-500/30 to-orange-500/20 rounded-3xl blur-2xl animate-pulse" />
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/30 via-amber-500/40 to-orange-500/30 rounded-2xl blur-xl" />
            
            {/* Premium border frame */}
            <div className="relative p-[3px] rounded-2xl bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500">
              <div className="bg-slate-950 rounded-2xl overflow-hidden">
                <div dangerouslySetInnerHTML={{
                  __html: `<vturb-smartplayer id="vid-6971d70c521058214caf27d8" style="display: block; margin: 0 auto; width: 100%;"></vturb-smartplayer>`
                }} />
              </div>
            </div>
            
            {/* Decorative corners */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-orange-400/60 rounded-tl-lg" />
            <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-orange-400/60 rounded-tr-lg" />
            <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-orange-400/60 rounded-bl-lg" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-orange-400/60 rounded-br-lg" />
          </div>

          {/* CTA Button */}
          <div className="text-center mb-16">
            <div className="relative inline-block group">
              {/* Outer glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/40 via-green-500/50 to-emerald-500/40 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity" />
              
              {/* Pulse ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl animate-ping opacity-30" />
              
              <button onClick={handleParticipate} className="relative bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500 hover:from-emerald-400 hover:via-green-400 hover:to-emerald-400 text-white font-black text-lg md:text-xl px-14 md:px-20 py-6 rounded-xl shadow-2xl shadow-green-500/40 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 uppercase tracking-widest flex items-center gap-4">
                <Trophy className="w-6 h-6" />
                <span>Participar Agora</span>
                <Sparkles className="w-6 h-6" />
              </button>
            </div>
            
            <p className="mt-6 text-slate-400 text-sm flex items-center justify-center gap-2 font-light">
              <Clock className="w-4 h-4 text-orange-400" />
              Promoção válida por tempo limitado
            </p>
          </div>
        </main>

        {/* Reviews Section */}
        <section className="relative bg-gradient-to-b from-slate-900/50 to-slate-950 py-16 md:py-20 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4">
            {/* Reviews Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-orange-400 text-sm font-medium mb-4 tracking-wider uppercase">
                <Sparkles className="w-4 h-4" />
                Testemunhos Ilustrativos
                <Sparkles className="w-4 h-4" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Exemplos de <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">testemunhos</span>
              </h2>
              <p className="text-slate-400 font-light">Retratos e histórias fictícios para fins ilustrativos</p>
            </div>

            {/* Rating Card */}
            <div className="relative mb-10">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-orange-500/10 rounded-3xl blur-xl" />
              <div className="relative bg-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
                <div className="flex items-center justify-center gap-6 mb-8">
                  <div className="text-center">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-6xl font-black bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">4,9</span>
                      <span className="text-2xl text-slate-500">/5</span>
                    </div>
                    <div className="flex mt-2 justify-center gap-1">
                      {[1, 2, 3, 4, 5].map(star => <Star key={star} className={`w-7 h-7 ${star <= 4 ? "text-amber-400 fill-amber-400" : "text-amber-400/50 fill-amber-400/50"} drop-shadow-lg`} />)}
                    </div>
                    <p className="text-sm text-slate-400 mt-2 font-light">Exemplos de avaliações ilustrativas</p>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg shadow-orange-500/30">
                    Todas (7,6 mil)
                  </button>
                  <button className="bg-white/5 border border-white/10 text-slate-300 px-6 py-3 rounded-full text-sm font-medium hover:bg-white/10 transition-all">
                    Com Fotografias e Vídeos (3,17 mil)
                  </button>
                  <button className="bg-white/5 border border-white/10 text-slate-300 px-6 py-3 rounded-full text-sm font-medium hover:bg-white/10 transition-all flex items-center gap-2">
                    Estrela <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          <p className="text-muted-foreground text-xs text-center mb-4">Nomes, retratos e testemunhos fictícios para fins ilustrativos. Não representam clientes reais nem comprovam compras ou prémios.</p>

            {/* Reviews List */}
            <div className="space-y-5">
              {reviews.map((review, index) => (
                <div key={review.id} className="group relative bg-slate-900/60 backdrop-blur-sm rounded-2xl p-6 border border-white/5 hover:border-orange-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/5 to-orange-500/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative flex items-start gap-4 mb-4">
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full opacity-50 blur" />
                      <img src={review.image} alt={`Retrato ilustrativo de ${review.name}`} className="relative w-14 h-14 rounded-full object-cover ring-2 ring-white/20" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-bold text-white text-lg">{review.name}</span>
                        {review.verified && <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full font-medium border border-emerald-500/20">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Retrato ilustrativo
                        </span>}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                        <span>{review.location}</span>
                        <span className="text-slate-700">•</span>
                        <span>{review.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map(star => <Star key={star} className={`w-5 h-5 ${star <= review.rating ? "text-amber-400 fill-amber-400" : "text-slate-700"}`} />)}
                  </div>

                  <p className="text-slate-300 leading-relaxed text-base relative">{review.text}</p>
                </div>
              ))}

              <div className="text-center pt-6">
                <button className="group inline-flex items-center gap-2 text-orange-400 font-semibold hover:text-orange-300 transition-colors">
                  <span>+7.632 outras avaliações</span>
                  <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative bg-slate-950 text-white py-16 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex justify-center mb-10">
              <img src={xiaomiLogo.url} alt="Xiaomi" width={48} height={48} className="h-12 w-12 object-contain" />
            </div>

            <div className="text-center mb-10">
              <h3 className="font-semibold text-white text-lg mb-2">Atendimento ao cliente</h3>
              <p className="text-slate-500 font-light">Atendimento: de segunda-feira a sábado, das 8h às 18h</p>
            </div>

            <div className="relative mb-10">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-2xl blur-xl" />
              <div className="relative text-center bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                <h3 className="font-semibold text-white text-lg mb-2">Boletim informativo</h3>
                <p className="text-slate-400 mb-6 font-light">
                  Receba as nossas novidades e ofertas em primeira mão por correio electrónico!
                </p>
                <button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white px-10 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105">
                  Receber mensagens
                </button>
              </div>
            </div>

            <div className="text-center mb-10">
              <p className="text-slate-500 text-sm mb-5 font-light tracking-wide uppercase">Loja certificada</p>
              <div className="flex justify-center items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2 bg-white/5 px-5 py-3 rounded-xl backdrop-blur-sm border border-white/10">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm text-slate-300 font-medium">Norton Secured</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 px-5 py-3 rounded-xl backdrop-blur-sm border border-white/10">
                  <Shield className="w-5 h-5 text-blue-400" />
                  <span className="text-sm text-slate-300 font-medium">Google Safe</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 px-5 py-3 rounded-xl backdrop-blur-sm border border-white/10">
                  <Star className="w-5 h-5 text-emerald-400 fill-emerald-400" />
                  <span className="text-sm text-slate-300 font-medium">Apoio ao cliente</span>
                </div>
              </div>
            </div>

            <div className="text-center text-sm text-slate-600 border-t border-white/5 pt-8">
              <p>
                © 2026 Xiaomi Communications Co., Ltd. — Todos os direitos reservados.
              </p>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a12] via-[#0d0d1a] to-[#0a0a12] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-orange/8 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-amber-500/8 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange/5 rounded-full blur-[120px]" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Top Badge */}
      <div className="relative z-10 mb-6 animate-fade-in">
        <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 text-sm text-slate-400">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span>Promoção ativa agora</span>
        </div>
      </div>

      {/* Main Heading */}
      <div className="text-center mb-10 relative z-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight tracking-tight">
          OFERTA
          <span className="block bg-gradient-to-r from-orange via-amber-400 to-orange bg-clip-text text-transparent">
            EXCLUSIVA
          </span>
        </h1>
        <p className="text-slate-500 text-base md:text-lg max-w-md mx-auto leading-relaxed">
          Estamos a preparar algo especial para si
        </p>
      </div>

      {/* Progress Circle - Enhanced */}
      <div className="relative z-10 mb-10 animate-fade-in" style={{ animationDelay: "0.4s" }}>
        <div className="relative flex flex-col items-center">
          {/* Glow behind circle */}
          <div className="absolute top-4 w-40 h-40 bg-orange/20 rounded-full blur-2xl" />
          
          <div className="relative mb-6">
            <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 140 140">
              {/* Background track */}
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="6"
                fill="none"
              />
              {/* Progress arc */}
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke="url(#progressGradient)"
                strokeWidth="6"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-300 drop-shadow-[0_0_8px_rgba(255,150,0,0.5)]"
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(30, 100%, 50%)" />
                  <stop offset="100%" stopColor="hsl(40, 100%, 55%)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-white tabular-nums">{progress}%</span>
            </div>
          </div>

          {/* Loading Step Text */}
          <div className="h-6 flex items-center">
            <p className="text-sm text-slate-500 animate-pulse transition-all duration-500 text-center">
              {loadingSteps[currentStep]}
            </p>
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="relative z-10 mb-10">
        {progress >= 100 && buttonVisible ? (
          <div className="animate-fade-in flex flex-col items-center">
            <div className="relative group">
              {/* Glow */}
              <div className="absolute -inset-3 bg-gradient-to-r from-orange/50 via-amber-500/50 to-orange/50 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-orange rounded-xl animate-ping opacity-20" />
              
              <Button 
                onClick={handleShowVSL}
                className="relative bg-gradient-to-r from-orange via-amber-500 to-orange hover:from-orange-hover hover:to-orange-hover text-white px-12 py-7 text-lg font-bold rounded-xl shadow-2xl shadow-orange/40 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 flex items-center gap-3"
              >
                <Gift className="w-5 h-5" />
                Ver Oferta Exclusiva
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>

            <p className="mt-4 text-slate-600 text-xs flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" />
              +12.847 pessoas já participaram
            </p>
          </div>
        ) : (
          <div className="h-[88px]" /> /* placeholder for layout stability */
        )}
      </div>

      {/* Trust Indicators */}
      <div className="relative z-10 flex flex-col items-center gap-4 animate-fade-in" style={{ animationDelay: "0.6s" }}>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/[0.03] px-4 py-2.5 rounded-full border border-white/[0.06]">
            <Shield className="h-4 w-4 text-emerald-500/80" />
            <span className="text-xs text-slate-500 font-medium">Site Seguro</span>
          </div>
          <div className="flex items-center gap-2 bg-white/[0.03] px-4 py-2.5 rounded-full border border-white/[0.06]">
            <Lock className="h-4 w-4 text-emerald-500/80" />
            <span className="text-xs text-slate-500 font-medium">Dados Protegidos</span>
          </div>
        </div>

        {/* Social proof ticker */}
        <div className="flex items-center gap-2 text-slate-600 text-xs">
          <BadgeCheck className="w-3.5 h-3.5 text-blue-400/60" />
          <span>Promoção verificada e oficial</span>
        </div>
      </div>
    </div>
  );
};

export default Presell;
