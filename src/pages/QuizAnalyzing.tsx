import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, CheckCircle2, Sparkles } from "lucide-react";

const analyzingSteps = [
  { text: "Analisando suas respostas...", duration: 1500 },
  { text: "Verificando perfil de cliente...", duration: 1500 },
  { text: "Buscando recompensas disponíveis...", duration: 1500 },
  { text: "Confirmando elegibilidade...", duration: 1500 },
];

const QuizAnalyzing = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    const totalDuration = analyzingSteps.reduce((acc, step) => acc + step.duration, 0);
    
    let elapsed = 0;
    analyzingSteps.forEach((step, index) => {
      // Mark step as complete
      setTimeout(() => {
        setCompletedSteps(prev => [...prev, index]);
        if (index < analyzingSteps.length - 1) {
          setCurrentStep(index + 1);
        }
      }, elapsed + step.duration);
      
      elapsed += step.duration;
    });

    // Navigate to result after all steps
    const timer = setTimeout(() => {
      navigate("/resultado");
    }, totalDuration + 800);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Animated Icon */}
        <div className="relative mb-8">
          <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center animate-pulse">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
          <div className="absolute inset-0 w-24 h-24 border-4 border-white/20 border-t-white rounded-full animate-spin" />
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-white text-center mb-2">
          Processando...
        </h1>
        <p className="text-white/70 text-center mb-10">
          Aguarde enquanto analisamos suas respostas
        </p>

        {/* Steps */}
        <div className="w-full max-w-sm space-y-4">
          {analyzingSteps.map((step, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 p-4 rounded-xl transition-all duration-500 ${
                completedSteps.includes(index)
                  ? "bg-white/20 border border-white/30"
                  : index === currentStep
                  ? "bg-white/10 border border-white/20"
                  : "bg-white/5 border border-white/10 opacity-50"
              }`}
            >
              {completedSteps.includes(index) ? (
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
              ) : index === currentStep ? (
                <Loader2 className="w-5 h-5 text-white animate-spin flex-shrink-0" />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-white/30 flex-shrink-0" />
              )}
              <span className={`text-sm font-medium ${
                completedSteps.includes(index) || index === currentStep
                  ? "text-white"
                  : "text-white/50"
              }`}>
                {step.text}
              </span>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-sm mt-8">
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-white/80 to-white rounded-full transition-all duration-500"
              style={{ 
                width: `${((completedSteps.length) / analyzingSteps.length) * 100}%` 
              }}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default QuizAnalyzing;
