import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Search, Star, ChevronDown, Shield, CheckCircle, Gift, Clock, Users, Sparkles, TrendingUp, Award } from "lucide-react";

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
  },
];

const VSL = () => {
  const navigate = useNavigate();
  const [onlineUsers, setOnlineUsers] = useState(1247);

  const handleParticipate = () => {
    navigate("/quiz");
  };

  // Simulate online users fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineUsers(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Search */}
          <div className="flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
            <Search className="w-5 h-5" />
            <span className="text-sm hidden sm:inline">Buscar...</span>
          </div>
          
          {/* Logo Xiaomi */}
          <div className="flex items-center">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Xiaomi_logo_%282021-%29.svg/2048px-Xiaomi_logo_%282021-%29.svg.png" 
              alt="Xiaomi" 
              className="h-8 hover:opacity-80 transition-opacity"
            />
          </div>
          
          {/* Nav Links */}
          <div className="flex items-center gap-4 text-sm">
            <span className="text-orange-500 font-semibold cursor-pointer hover:text-orange-600 transition-colors flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              Exclusivo
            </span>
            <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
              PROMOÇÃO
            </span>
          </div>
        </div>
      </header>

      {/* Live Counter Bar */}
      <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 text-white py-2 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <Users className="w-4 h-4" />
            <span className="font-medium">{onlineUsers.toLocaleString()} pessoas online</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Promoção por tempo limitado</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium border border-orange-200">
            <Gift className="w-4 h-4" />
            Promoção Oficial Xiaomi Brasil
            <Award className="w-4 h-4" />
          </div>
        </div>

        {/* Title Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight">
            Uma <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Super Promoção</span> Xiaomi
            <br />
            <span className="text-2xl md:text-3xl lg:text-4xl">para nossos clientes especiais!</span>
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Assista ao vídeo abaixo, participe do nosso questionário e receba um 
            <span className="font-bold text-orange-600"> brinde exclusivo</span> para avaliadores da nossa marca!
          </p>
        </div>

        {/* Video Section with Vturb Player */}
        <div className="relative mb-8">
          {/* Decorative elements */}
          <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 via-red-500/20 to-orange-500/20 rounded-2xl blur-xl" />
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 rounded-2xl opacity-75" />
          
          <div className="relative rounded-xl overflow-hidden shadow-2xl bg-black">
            <div 
              dangerouslySetInnerHTML={{
                __html: `<vturb-smartplayer id="vid-6971d70c521058214caf27d8" style="display: block; margin: 0 auto; width: 100%;"></vturb-smartplayer>`
              }}
            />
          </div>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <Shield className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-700 font-medium">100% Seguro</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <CheckCircle className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-gray-700 font-medium">Promoção Verificada</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <TrendingUp className="w-5 h-5 text-orange-500" />
            <span className="text-sm text-gray-700 font-medium">+15.000 ganhadores</span>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mb-12">
          <div className="relative inline-block">
            {/* Pulse rings */}
            <div className="absolute inset-0 bg-green-500/30 rounded-lg animate-ping" />
            <div className="absolute -inset-2 bg-green-500/20 rounded-xl animate-pulse" />
            
            <button
              onClick={handleParticipate}
              className="relative bg-gradient-to-r from-green-500 via-green-600 to-green-500 hover:from-green-600 hover:via-green-700 hover:to-green-600 text-white font-black text-lg md:text-xl px-12 md:px-16 py-5 rounded-lg shadow-2xl shadow-green-500/40 transform hover:scale-105 transition-all duration-300 uppercase tracking-wider flex items-center gap-3"
            >
              <Gift className="w-6 h-6" />
              Participar Agora
              <Sparkles className="w-6 h-6" />
            </button>
          </div>
          <p className="mt-4 text-gray-500 text-sm flex items-center justify-center gap-2">
            <Clock className="w-4 h-4" />
            Promoção válida por tempo limitado
          </p>
        </div>
      </main>

      {/* Reviews Section */}
      <section className="bg-white py-12 md:py-16 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          {/* Reviews Header */}
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              O que nossos ganhadores dizem
            </h2>
            <p className="text-gray-600">Confira os depoimentos reais de quem já ganhou</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 mb-6">
            {/* Rating */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="text-center">
                <span className="text-5xl font-black text-gray-800">4.9</span>
                <div className="flex mt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-6 h-6 ${star <= 4 ? "text-yellow-400 fill-yellow-400" : "text-yellow-400 fill-yellow-200"}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-1">7.632 avaliações</p>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2">
              <button className="bg-orange-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-shadow">
                Tudo (7,6mil)
              </button>
              <button className="bg-white border border-gray-200 text-gray-600 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50 hover:border-gray-300 transition-all">
                Com Mídia (3,17mil)
              </button>
              <button className="bg-white border border-gray-200 text-gray-600 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center gap-1">
                Estrela <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all">
                {/* User Info */}
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-orange-100"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-gray-800">{review.name}</span>
                      {review.verified && (
                        <span className="flex items-center gap-1 text-xs text-green-700 bg-green-100 px-2.5 py-1 rounded-full font-medium">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Compra verificada
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-0.5">
                      <span>{review.location}</span>
                      <span>•</span>
                      <span>{review.date}</span>
                    </div>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${star <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 leading-relaxed mb-4">{review.text}</p>

                {/* Product Image */}
                {review.productImage && (
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 inline-block border border-gray-100">
                    <img
                      src={review.productImage}
                      alt="Produto ganho"
                      className="h-28 object-contain drop-shadow-lg"
                    />
                  </div>
                )}
              </div>
            ))}

            {/* More Reviews Button */}
            <div className="text-center pt-4">
              <button className="text-orange-600 font-semibold hover:text-orange-700 transition-colors flex items-center gap-2 mx-auto">
                <span>+7.632 outras avaliações</span>
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Xiaomi_logo_%282021-%29.svg/2048px-Xiaomi_logo_%282021-%29.svg.png" 
              alt="Xiaomi" 
              className="h-10 brightness-0 invert opacity-80"
            />
          </div>

          {/* Customer Service */}
          <div className="text-center mb-8">
            <h3 className="font-semibold text-white text-lg mb-2">Atendimento ao cliente</h3>
            <p className="text-gray-400">Atendimento: seg. a sáb. 8h às 18h</p>
          </div>

          {/* Newsletter */}
          <div className="text-center mb-8 bg-white/5 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
            <h3 className="font-semibold text-white text-lg mb-2">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Receba emails sobre nossas novidades e ofertas em primeira mão!
            </p>
            <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50">
              Receber emails
            </button>
          </div>

          {/* Trust Badges */}
          <div className="text-center mb-8">
            <p className="text-gray-400 text-sm mb-4">Loja certificada</p>
            <div className="flex justify-center items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2.5 rounded-lg backdrop-blur-sm">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-sm text-gray-300 font-medium">Norton Secured</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2.5 rounded-lg backdrop-blur-sm">
                <Shield className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-gray-300 font-medium">Google Safe</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2.5 rounded-lg backdrop-blur-sm">
                <Star className="w-5 h-5 text-green-400 fill-green-400" />
                <span className="text-sm text-gray-300 font-medium">Reclame Aqui</span>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-gray-500 border-t border-white/10 pt-8">
            <p>
              © 2010 - 2024 Xiaomi Communications Co., Ltd. | CNPJ: 35.527.587/0001-12 | 
              Sede localizada na Avenida Brigadeiro Faria Lima, 3477 - São Paulo, SP
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VSL;
