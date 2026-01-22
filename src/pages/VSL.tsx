import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock } from "lucide-react";

const VSL = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Redirect after completion
          setTimeout(() => {
            navigate("/roleta");
          }, 500);
          return 100;
        }
        // Random increment between 1-3 for realistic loading feel
        return Math.min(prev + Math.random() * 3 + 1, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [navigate]);

  // Calculate circle progress
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="min-h-screen bg-[#0a1628] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0d1f3c] to-[#0a1628]" />
      
      {/* Radial glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08)_0%,transparent_70%)]" />

      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
        {/* Brand name */}
        <span className="text-[#3b82f6] text-lg font-semibold tracking-wide mb-4">
          Xiaomi®
        </span>

        {/* Main heading */}
        <h1 className="text-white text-4xl md:text-5xl font-bold tracking-tight mb-4">
          OFERTA ESPECIAL
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-base md:text-lg mb-12">
          Preparando uma experiência exclusiva para você
        </p>

        {/* Circular progress */}
        <div className="relative mb-8">
          <svg
            width="140"
            height="140"
            viewBox="0 0 140 140"
            className="transform -rotate-90"
          >
            {/* Background circle */}
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="transparent"
              stroke="rgba(59, 130, 246, 0.15)"
              strokeWidth="8"
            />
            {/* Progress circle */}
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="transparent"
              stroke="#3b82f6"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-100 ease-out"
            />
          </svg>
          {/* Percentage text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white text-3xl font-bold">
              {Math.floor(progress)}%
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-md mb-4">
          <div className="h-2 bg-gray-800/80 rounded-full overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] rounded-full transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Loading text */}
        <p className="text-gray-500 text-sm mb-10">
          Carregando...
        </p>

        {/* Security badge */}
        <div className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-700/50 bg-gray-900/30 backdrop-blur-sm">
          <Shield className="w-4 h-4 text-emerald-500" />
          <Lock className="w-4 h-4 text-emerald-500" />
          <span className="text-gray-400 text-sm">
            Ambiente seguro e protegido
          </span>
        </div>
      </div>
    </div>
  );
};

export default VSL;
