import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Search, Star, ChevronDown, Shield, CheckCircle } from "lucide-react";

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
      // Cleanup script on unmount
      const existingScript = document.querySelector(`script[src="${script.src}"]`);
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Search */}
          <div className="flex items-center gap-2 text-gray-400">
            <Search className="w-5 h-5" />
            <span className="text-sm hidden sm:inline">O que você está buscando?</span>
          </div>
          
          {/* Logo Xiaomi */}
          <div className="flex items-center">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Xiaomi_logo_%282021-%29.svg/2048px-Xiaomi_logo_%282021-%29.svg.png" 
              alt="Xiaomi" 
              className="h-8"
            />
          </div>
          
          {/* Nav Links */}
          <div className="flex items-center gap-4 text-sm">
            <span className="text-orange-500 font-medium cursor-pointer">Exclusivo</span>
            <span className="text-orange-500 font-medium cursor-pointer">Promoção</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Title Section */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            Uma super promoção Xiaomi, para nossos clientes!
          </h1>
          <p className="text-gray-600 text-base md:text-lg">
            Assista ao vídeo abaixo, participe do nosso questionário e receba um brinde exclusivo para avaliadores da nossa marca!
          </p>
        </div>

        {/* Video Section with Vturb Player */}
        <div className="relative mb-6">
          <div className="rounded-xl overflow-hidden shadow-2xl">
            <div 
              dangerouslySetInnerHTML={{
                __html: `<vturb-smartplayer id="vid-6971d70c521058214caf27d8" style="display: block; margin: 0 auto; width: 100%;"></vturb-smartplayer>`
              }}
            />
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mb-12">
          <button
            onClick={handleParticipate}
            className="bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-12 py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 uppercase tracking-wide"
          >
            Participar Agora
          </button>
        </div>
      </main>

      {/* Reviews Section */}
      <section className="bg-gray-200 py-12">
        <div className="max-w-4xl mx-auto px-4">
          {/* Reviews Header */}
          <div className="bg-white rounded-t-xl p-6">
            <h2 className="text-center text-xl font-semibold text-gray-800 mb-4">Avaliações</h2>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-4xl font-bold text-gray-800">4.9</span>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-6 h-6 ${star <= 4 ? "text-yellow-400 fill-yellow-400" : "text-yellow-400 fill-yellow-100"}`}
                  />
                ))}
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              <button className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                Tudo (7,6mil)
              </button>
              <button className="bg-white border border-gray-300 text-gray-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-50">
                Com Mídia (3,17mil)
              </button>
              <button className="bg-white border border-gray-300 text-gray-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-50 flex items-center gap-1">
                Estrela <ChevronDown className="w-4 h-4" />
              </button>
              <button className="bg-white border border-gray-300 text-gray-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-50 flex items-center gap-1">
                Variação <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Reviews List */}
          <div className="bg-white rounded-b-xl divide-y divide-gray-100">
            {reviews.map((review) => (
              <div key={review.id} className="p-6">
                {/* User Info */}
                <div className="flex items-start gap-3 mb-3">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-gray-800">{review.name}</span>
                      {review.verified && (
                        <span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                          <CheckCircle className="w-3 h-3" />
                          Compra verificada
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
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
                      className={`w-4 h-4 ${star <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 mb-4">{review.text}</p>

                {/* Product Image */}
                {review.productImage && (
                  <div className="bg-gray-50 rounded-lg p-4 inline-block">
                    <img
                      src={review.productImage}
                      alt="Produto ganho"
                      className="h-24 object-contain"
                    />
                  </div>
                )}
              </div>
            ))}

            {/* More Reviews */}
            <div className="p-6 text-center">
              <button className="text-orange-500 font-medium hover:underline">
                +7.632 outras avaliações
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Xiaomi_logo_%282021-%29.svg/2048px-Xiaomi_logo_%282021-%29.svg.png" 
              alt="Xiaomi" 
              className="h-10"
            />
          </div>

          {/* Customer Service */}
          <div className="text-center mb-6">
            <h3 className="font-semibold text-gray-800 mb-1">Atendimento ao cliente</h3>
            <p className="text-gray-600 text-sm">Atendimento: seg. a sáb. 8h às 18h</p>
          </div>

          {/* Newsletter */}
          <div className="text-center mb-6">
            <h3 className="font-semibold text-gray-800 mb-2">Newsletter</h3>
            <p className="text-gray-600 text-sm mb-3">
              Receba emails sobre nossas novidades e ofertas em primeira mão!
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors">
              Receber emails
            </button>
          </div>

          {/* Trust Badges */}
          <div className="text-center mb-6">
            <p className="text-gray-600 text-sm mb-3">Loja certificada</p>
            <div className="flex justify-center items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1 bg-gray-100 px-3 py-2 rounded">
                <Shield className="w-5 h-5 text-green-600" />
                <span className="text-xs text-gray-600">Norton Secured</span>
              </div>
              <div className="flex items-center gap-1 bg-gray-100 px-3 py-2 rounded">
                <Shield className="w-5 h-5 text-blue-600" />
                <span className="text-xs text-gray-600">Google Safe</span>
              </div>
              <div className="flex items-center gap-1 bg-gray-100 px-3 py-2 rounded">
                <Star className="w-5 h-5 text-green-600 fill-green-600" />
                <span className="text-xs text-gray-600">Reclame Aqui</span>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-xs text-gray-500 border-t pt-6">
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
