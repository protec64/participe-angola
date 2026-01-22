import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, ArrowRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const Presell = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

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

  // Calcula o stroke-dashoffset para o círculo (perímetro = 2 * PI * raio)
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange/15 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="text-center mb-8 relative z-10">
        <h2 className="text-orange text-xl font-semibold tracking-wider mb-2">
          Xiaomi®
        </h2>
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
                onClick={() => navigate("/vsl")}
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
