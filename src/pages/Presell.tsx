import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, ArrowRight, Star, ChevronDown, CheckCircle, Gift, Clock, Users, Sparkles, Award, Zap, Trophy, Crown } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const reviews = [{
  id: 1,
  name: "Maria Silva",
  location: "São Paulo, SP",
  date: "há 2 horas",
  rating: 5,
  text: "Gente, eu GIREI A ROLETA e caiu no smartphone!! 🎰📱 Achei que era brincadeira, mas o Redmi Note 13 chegou em 5 dias, lacrado na caixa! Só paguei o frete de R$47,90. Melhor sorte da minha vida!",
  image: "https://randomuser.me/api/portraits/women/32.jpg",
  verified: true
}, {
  id: 2,
  name: "Carlos Eduardo",
  location: "Rio de Janeiro, RJ",
  date: "há 5 horas",
  rating: 5,
  text: "Fiz o quiz, girei a roleta e NÃO ACREDITO que ganhei o POCO X7 Pro! 🎉🔥 A roleta parou exatamente no celular! Produto 100% original com nota fiscal. Minha esposa achou que era golpe, agora ela quer girar também kkk",
  image: "https://randomuser.me/api/portraits/men/45.jpg",
  verified: true
}, {
  id: 3,
  name: "Ana Beatriz",
  location: "Belo Horizonte, MG",
  date: "há 8 horas",
  rating: 5,
  text: "Respondi o quiz da Xiaomi, cliquei em GIRAR e a roleta rodou... parou no SMARTPHONE! 😱🎰 Chorei de emoção! Meu Redmi 15C chegou hoje, bateria dura 2 dias! Obrigada Xiaomi!",
  image: "https://randomuser.me/api/portraits/women/44.jpg",
  verified: true
}, {
  id: 4,
  name: "Pedro Henrique",
  location: "Curitiba, PR",
  date: "há 12 horas",
  rating: 5,
  text: "Tentei a sorte na roleta depois do quiz... GANHEI NA PRIMEIRA TENTATIVA! 🎯📲 O Redmi 15C veio lacrado, original, com garantia de 1 ano. Ainda não acredito que só paguei o frete!",
  image: "https://randomuser.me/api/portraits/men/22.jpg",
  verified: true
}, {
  id: 5,
  name: "Juliana Costa",
  location: "Salvador, BA",
  date: "há 1 dia",
  rating: 5,
  text: "Eu girava e pensava 'não vai dar em nada'... A ROLETA PAROU NO PRÊMIO MÁXIMO! 🏆🎰 Smartphone Xiaomi original na minha mão! Já indiquei pra toda família girar também!",
  image: "https://randomuser.me/api/portraits/women/28.jpg",
  verified: true
}];

const Presell = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [showVSL, setShowVSL] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(1247);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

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

  const handleParticipate = () => {
    navigate("/roleta");
  };

  // Calcula o stroke-dashoffset para o círculo (perímetro = 2 * PI * raio)
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  if (showVSL) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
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
              <span className="font-semibold text-white">{onlineUsers.toLocaleString()} pessoas online</span>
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
                  Promoção Oficial Xiaomi Brasil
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
                Depoimentos Reais
                <Sparkles className="w-4 h-4" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                O que nossos <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">ganhadores</span> dizem
              </h2>
              <p className="text-slate-400 font-light">Confira os depoimentos de quem já ganhou na roleta</p>
            </div>

            {/* Rating Card */}
            <div className="relative mb-10">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-orange-500/10 rounded-3xl blur-xl" />
              <div className="relative bg-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
                {/* Rating */}
                <div className="flex items-center justify-center gap-6 mb-8">
                  <div className="text-center">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-6xl font-black bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">4.9</span>
                      <span className="text-2xl text-slate-500">/5</span>
                    </div>
                    <div className="flex mt-2 justify-center gap-1">
                      {[1, 2, 3, 4, 5].map(star => <Star key={star} className={`w-7 h-7 ${star <= 4 ? "text-amber-400 fill-amber-400" : "text-amber-400/50 fill-amber-400/50"} drop-shadow-lg`} />)}
                    </div>
                    <p className="text-sm text-slate-400 mt-2 font-light">7.632 avaliações verificadas</p>
                  </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-3">
                  <button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all hover:scale-105">
                    Tudo (7,6mil)
                  </button>
                  <button className="bg-white/5 border border-white/10 text-slate-300 px-6 py-3 rounded-full text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all">
                    Com Mídia (3,17mil)
                  </button>
                  <button className="bg-white/5 border border-white/10 text-slate-300 px-6 py-3 rounded-full text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all flex items-center gap-2">
                    Estrela <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-5">
              {reviews.map((review, index) => <div key={review.id} className="group relative bg-slate-900/60 backdrop-blur-sm rounded-2xl p-6 border border-white/5 hover:border-orange-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5" style={{
                animationDelay: `${index * 100}ms`
              }}>
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/5 to-orange-500/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* User Info */}
                <div className="relative flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full opacity-50 blur" />
                    <img src={review.image} alt={review.name} className="relative w-14 h-14 rounded-full object-cover ring-2 ring-white/20" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-bold text-white text-lg">{review.name}</span>
                      {review.verified && <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full font-medium border border-emerald-500/20">
                        <CheckCircle className="w-3.5 h-3.5" />
                        Verificado
                      </span>}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                      <span>{review.location}</span>
                      <span className="text-slate-700">•</span>
                      <span>{review.date}</span>
                    </div>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map(star => <Star key={star} className={`w-5 h-5 ${star <= review.rating ? "text-amber-400 fill-amber-400" : "text-slate-700"}`} />)}
                </div>

                {/* Review Text */}
                <p className="text-slate-300 leading-relaxed text-base">{review.text}</p>
              </div>)}

              {/* More Reviews Button */}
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
            {/* Logo */}
            <div className="flex justify-center mb-10">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Xiaomi_logo_%282021-%29.svg/2048px-Xiaomi_logo_%282021-%29.svg.png" alt="Xiaomi" className="h-12 brightness-0 invert opacity-60 hover:opacity-100 transition-opacity" />
            </div>

            {/* Customer Service */}
            <div className="text-center mb-10">
              <h3 className="font-semibold text-white text-lg mb-2">Atendimento ao cliente</h3>
              <p className="text-slate-500 font-light">Atendimento: seg. a sáb. 8h às 18h</p>
            </div>

            {/* Newsletter */}
            <div className="relative mb-10">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-2xl blur-xl" />
              <div className="relative text-center bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                <h3 className="font-semibold text-white text-lg mb-2">Newsletter</h3>
                <p className="text-slate-400 mb-6 font-light">
                  Receba emails sobre nossas novidades e ofertas em primeira mão!
                </p>
                <button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white px-10 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105">
                  Receber emails
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="text-center mb-10">
              <p className="text-slate-500 text-sm mb-5 font-light tracking-wide uppercase">Loja certificada</p>
              <div className="flex justify-center items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2 bg-white/5 px-5 py-3 rounded-xl backdrop-blur-sm border border-white/10 hover:border-white/20 transition-colors">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm text-slate-300 font-medium">Norton Secured</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 px-5 py-3 rounded-xl backdrop-blur-sm border border-white/10 hover:border-white/20 transition-colors">
                  <Shield className="w-5 h-5 text-blue-400" />
                  <span className="text-sm text-slate-300 font-medium">Google Safe</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 px-5 py-3 rounded-xl backdrop-blur-sm border border-white/10 hover:border-white/20 transition-colors">
                  <Star className="w-5 h-5 text-emerald-400 fill-emerald-400" />
                  <span className="text-sm text-slate-300 font-medium">Reclame Aqui</span>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center text-sm text-slate-600 border-t border-white/5 pt-8">
              <p>
                © 2010 - 2024 Xiaomi Communications Co., Ltd. | CNPJ: 35.527.587/0001-12 | 
                Sede localizada na Avenida Brigadeiro Faria Lima, 3477 - São Paulo, SP
              </p>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange/15 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="text-center mb-8 relative z-10">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
          OFERTA ESPECIAL
        </h1>
        <p className="text-slate-400 text-lg">
          Preparando uma experiência exclusiva para você
        </p>
      </div>

      {/* Progress Circle */}
      <div className="w-full max-w-md mb-8 relative z-10">
        <div className="relative">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-slate-700"
                />
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="text-orange transition-all duration-300"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-white">{progress}%</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <Progress value={progress} className="h-2 bg-slate-700 mb-4" />

          {progress < 100 ? (
            <p className="text-center text-slate-400 animate-pulse">
              Carregando...
            </p>
          ) : (
            <div className="flex justify-center animate-fade-in">
              <Button 
                onClick={() => setShowVSL(true)}
                className="bg-orange hover:bg-orange/90 text-white px-8 py-3 text-lg font-semibold rounded-full shadow-lg shadow-orange/30 transition-all hover:scale-105"
              >
                Continuar
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Security Badge */}
      <div className="flex items-center gap-2 text-slate-400 relative z-10">
        <div className="flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700">
          <Shield className="h-4 w-4 text-green-500" />
          <Lock className="h-4 w-4 text-green-500" />
          <span className="text-sm">Ambiente seguro e protegido</span>
        </div>
      </div>
    </div>
  );
};

export default Presell;
