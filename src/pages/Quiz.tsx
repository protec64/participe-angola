import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";
import QuizCard from "@/components/QuizCard";
import ProgressDots from "@/components/ProgressDots";

const questions = [
  {
    id: 1,
    question: "Como você avalia sua experiência com compras online?",
    options: [
      { emoji: "🌟", label: "Excelente" },
      { emoji: "👍", label: "Boa" },
      { emoji: "😐", label: "Regular" },
      { emoji: "🔧", label: "Poderia melhorar" },
    ],
  },
  {
    id: 2,
    question: "Qual fator mais influencia sua decisão de compra?",
    options: [
      { emoji: "💰", label: "Preço" },
      { emoji: "⭐", label: "Qualidade" },
      { emoji: "🚚", label: "Frete grátis" },
      { emoji: "💳", label: "Parcelamento" },
    ],
  },
  {
    id: 3,
    question: "Com que frequência você faz compras online?",
    options: [
      { emoji: "📅", label: "Semanalmente" },
      { emoji: "📆", label: "Mensalmente" },
      { emoji: "🗓️", label: "Raramente" },
      { emoji: "🆕", label: "Primeira vez" },
    ],
  },
  {
    id: 4,
    question: "Como você prefere receber ofertas e promoções?",
    options: [
      { emoji: "📧", label: "E-mail" },
      { emoji: "📱", label: "SMS" },
      { emoji: "💬", label: "WhatsApp" },
      { emoji: "📲", label: "App" },
    ],
  },
  {
    id: 5,
    question: "O que você mais valoriza em um atendimento?",
    options: [
      { emoji: "⚡", label: "Rapidez" },
      { emoji: "🎯", label: "Eficiência" },
      { emoji: "😊", label: "Simpatia" },
      { emoji: "🔄", label: "Resolução" },
    ],
  },
  {
    id: 6,
    question: "Você recomendaria nossos serviços para amigos?",
    options: [
      { emoji: "💯", label: "Com certeza" },
      { emoji: "👍", label: "Provavelmente" },
      { emoji: "🤔", label: "Talvez" },
      { emoji: "❌", label: "Não" },
    ],
  },
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const navigate = useNavigate();

  const handleSelect = (option: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion]: option }));
    
    // Auto-advance after selection
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
      } else {
        navigate("/obrigado");
      }
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Progress Dots */}
        <ProgressDots 
          total={questions.length} 
          current={currentQuestion} 
        />
        
        {/* Quiz Card */}
        <QuizCard
          questionNumber={currentQuestion + 1}
          totalQuestions={questions.length}
          question={questions[currentQuestion].question}
          options={questions[currentQuestion].options}
          selectedOption={answers[currentQuestion]}
          onSelect={handleSelect}
        />
        
        {/* Helper Text */}
        <p className="text-white/80 text-sm mt-6">
          Toque para selecionar
        </p>
      </main>
      
      {/* Footer */}
      <Footer variant="minimal" />
    </div>
  );
};

export default Quiz;
