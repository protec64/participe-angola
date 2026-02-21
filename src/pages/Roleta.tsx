import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import confetti from "canvas-confetti";
import { Users, Clock, Flame, Shield, CheckCircle, Gift, Trophy, Zap, Star } from "lucide-react";

const SPIN_DURATION = 3500;

const Roleta = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [showWinModal, setShowWinModal] = useState(false);
  const [showRetryModal, setShowRetryModal] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [lightPhase, setLightPhase] = useState(0);
  const [onlineUsers, setOnlineUsers] = useState(1247);
  const [countdown, setCountdown] = useState({ min: 9, sec: 47 });
  const animationRef = useRef<number | null>(null);
  const lastSegmentRef = useRef<number>(0);
  const tickAudioRef = useRef<HTMLAudioElement | null>(null);
  const winAudioRef = useRef<HTMLAudioElement | null>(null);
  const loseAudioRef = useRef<HTMLAudioElement | null>(null);

  // Preload all sounds once
  useEffect(() => {
    tickAudioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
    tickAudioRef.current.volume = 0.15;
    tickAudioRef.current.load();
    winAudioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2020/2020-preview.mp3');
    winAudioRef.current.volume = 0.5;
    winAudioRef.current.load();
    loseAudioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3');
    loseAudioRef.current.volume = 0.4;
    loseAudioRef.current.load();
  }, []);

  // Online users fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineUsers(prev => Math.max(800, prev + Math.floor(Math.random() * 5) - 2));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev.sec > 0) return { ...prev, sec: prev.sec - 1 };
        if (prev.min > 0) return { min: prev.min - 1, sec: 59 };
        return { min: 9, sec: 59 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Lights animation
  useEffect(() => {
    const interval = setInterval(() => {
      setLightPhase(prev => (prev + 1) % 2);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const segments = useMemo(() => [
    { text: "XIAOMI", subtext: "GRÁTIS", color: "#FFD700", gradient: "from-yellow-400 to-amber-500" },
    { text: "75%", subtext: "DESCONTO", color: "#9B59B6", gradient: "from-purple-500 to-purple-700" },
    { text: "50%", subtext: "DESCONTO", color: "#E74C3C", gradient: "from-red-500 to-red-700" },
    { text: "TENTE", subtext: "NOVAMENTE", color: "#27AE60", gradient: "from-green-500 to-green-700", isRetry: true },
    { text: "25%", subtext: "DESCONTO", color: "#3498DB", gradient: "from-blue-500 to-blue-700" },
    { text: "TENTE", subtext: "NOVAMENTE", color: "#E91E63", gradient: "from-pink-500 to-pink-700", isRetry: true },
    { text: "5%", subtext: "DESCONTO", color: "#00BCD4", gradient: "from-cyan-400 to-cyan-600" },
    { text: "TENTE", subtext: "NOVAMENTE", color: "#FF9800", gradient: "from-orange-400 to-orange-600", isRetry: true },
  ], []);

  const triggerConfetti = useCallback(() => {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#FFD700', '#FF6B00', '#FFFFFF'] });
    setTimeout(() => {
      confetti({ particleCount: 50, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#FFD700', '#FF6B00', '#FFFFFF'] });
      confetti({ particleCount: 50, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#FFD700', '#FF6B00', '#FFFFFF'] });
    }, 200);
  }, []);

  const playTick = useCallback(() => {
    if (tickAudioRef.current) {
      tickAudioRef.current.currentTime = 0;
      tickAudioRef.current.play().catch(() => {});
    }
  }, []);

  // Tick sound during spin
  useEffect(() => {
    if (!isSpinning) {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      return;
    }
    const segmentAngle = 360 / 8;
    const startTime = Date.now();
    const totalRotation = rotation;
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / SPIN_DURATION, 1);
      const easeOut = 1 - Math.pow(1 - progress, 4);
      const currentRotation = totalRotation * easeOut;
      const normalizedRotation = currentRotation % 360;
      const currentSegment = Math.floor(normalizedRotation / segmentAngle);
      if (currentSegment !== lastSegmentRef.current) {
        playTick();
        lastSegmentRef.current = currentSegment;
      }
      if (progress < 1) animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => { if (animationRef.current) cancelAnimationFrame(animationRef.current); };
  }, [isSpinning, rotation, playTick]);

  const handleSpin = () => {
    if (isSpinning || spinCount >= 3) return;
    setIsSpinning(true);
    lastSegmentRef.current = 0;
    const spins = 8;
    const segmentAngle = 360 / 8;
    let targetSegment = 0;
    if (spinCount === 0) targetSegment = 3;
    else if (spinCount === 1) targetSegment = 5;
    else targetSegment = 0;
    const desiredFinalAngle = 360 - (targetSegment * segmentAngle + segmentAngle / 2);
    const currentAngle = rotation % 360;
    const additionalRotation = (desiredFinalAngle - currentAngle + 360) % 360;
    const totalRotation = rotation + spins * 360 + additionalRotation;
    setRotation(totalRotation);
    setTimeout(() => {
      setIsSpinning(false);
      setSpinCount(prev => prev + 1);
      if (spinCount < 2) {
        setIsShaking(true);
        if (loseAudioRef.current) { loseAudioRef.current.currentTime = 0; loseAudioRef.current.play().catch(() => {}); }
        if (navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 100]);
        setTimeout(() => { setIsShaking(false); setShowRetryModal(true); }, 600);
      } else {
        triggerConfetti();
        if (winAudioRef.current) { winAudioRef.current.currentTime = 0; winAudioRef.current.play().catch(() => {}); }
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        setShowWinModal(true);
      }
    }, SPIN_DURATION);
  };

  const handleRetry = () => setShowRetryModal(false);
  const handleContinue = () => {
    window.location.href = "/loja?premio=xiaomi" + (window.location.search ? "&" + window.location.search.substring(1) : "");
  };

  const lights = useMemo(() => {
    const result = [];
    const numLights = 24;
    for (let i = 0; i < numLights; i++) {
      result.push({ angle: (i * 360) / numLights, index: i });
    }
    return result;
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden flex flex-col">
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) rotate(0); }
          10% { transform: translateX(-10px) rotate(-2deg); }
          20% { transform: translateX(10px) rotate(2deg); }
          30% { transform: translateX(-10px) rotate(-2deg); }
          40% { transform: translateX(10px) rotate(2deg); }
          50% { transform: translateX(-8px) rotate(-1deg); }
          60% { transform: translateX(8px) rotate(1deg); }
          70% { transform: translateX(-6px) rotate(-1deg); }
          80% { transform: translateX(6px) rotate(1deg); }
          90% { transform: translateX(-4px) rotate(0); }
        }
        @keyframes float-glow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
      `}</style>

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none hidden md:block">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" style={{ animation: 'float-glow 4s ease-in-out infinite' }} />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" style={{ animation: 'float-glow 4s ease-in-out infinite 2s' }} />
      </div>

      {/* Urgency Bar */}
      <div className="relative bg-gradient-to-r from-orange-600 via-orange-500 to-orange-600 py-2 px-2 sm:px-4 shadow-lg shadow-orange-500/20 overflow-hidden z-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.2)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm relative">
          <Flame className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
          <span className="font-bold text-white">ÚLTIMA CHANCE!</span>
          <span className="text-white/90">Expira em</span>
          <span className="bg-white text-orange-600 font-black px-1.5 py-0.5 rounded text-xs tabular-nums">
            {String(countdown.min).padStart(2, '0')}:{String(countdown.sec).padStart(2, '0')}
          </span>
          <Flame className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
        </div>
      </div>

      {/* Live Counter */}
      <div className="relative bg-slate-800/80 py-2 px-2 sm:px-4 border-b border-white/5 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm">
          <div className="flex items-center gap-1.5">
            <div className="relative">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-ping absolute" />
              <div className="w-2 h-2 bg-green-500 rounded-full relative" />
            </div>
            <Users className="w-3.5 h-3.5 text-green-400" />
            <span className="font-semibold text-white">{onlineUsers.toLocaleString()}</span>
            <span className="text-slate-400 hidden sm:inline">jogando agora</span>
          </div>
          <div className="h-3 w-px bg-slate-600" />
          <div className="flex items-center gap-1.5 text-orange-400">
            <Trophy className="w-3.5 h-3.5" />
            <span className="font-medium">7.632 ganhadores</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-6 relative z-10">
        {/* Logo + Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-slate-900/80 border border-orange-500/20 rounded-full px-4 py-1.5 mb-3">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-orange-300 text-xs font-semibold">Promoção Oficial Xiaomi</span>
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-tight mb-1">
            Gire e Ganhe seu{" "}
            <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              Smartphone!
            </span>
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm font-light">
            Você tem {3 - spinCount} {3 - spinCount === 1 ? 'tentativa' : 'tentativas'} restantes
          </p>
        </div>

        {/* Roulette */}
        <div
          className={`relative w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px]`}
          style={{ animation: isShaking ? 'shake 0.6s ease-in-out' : 'none' }}
        >
          {/* Lights */}
          <div className="absolute inset-0">
            {lights.map(({ angle, index }) => {
              const isActive = index % 2 === lightPhase;
              return (
                <div
                  key={index}
                  className={`absolute w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full ${
                    isActive
                      ? 'bg-yellow-300 shadow-[0_0_10px_4px_rgba(253,224,71,0.8)]'
                      : 'bg-yellow-600/50'
                  }`}
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `rotate(${angle}deg) translateY(-150px) translateX(-50%)`,
                  }}
                />
              );
            })}
          </div>

          {/* Outer ring */}
          <div className="absolute inset-3 sm:inset-4 rounded-full bg-gradient-to-b from-yellow-500 via-yellow-600 to-yellow-700 p-1 shadow-[0_0_40px_rgba(234,179,8,0.4)]">
            <div className="w-full h-full rounded-full bg-gradient-to-b from-gray-800 to-gray-900 p-1">
              <div className="w-full h-full rounded-full border-4 border-yellow-600/50 overflow-hidden">
                {/* Wheel */}
                <div
                  className="w-full h-full rounded-full relative"
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transition: isSpinning
                      ? `transform ${SPIN_DURATION / 1000}s cubic-bezier(0.17, 0.67, 0.08, 0.99)`
                      : 'none',
                  }}
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
                    <defs>
                      {segments.map((segment, index) => (
                        <linearGradient key={`grad-${index}`} id={`segment-gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={segment.color} stopOpacity="1" />
                          <stop offset="100%" stopColor={segment.color} stopOpacity="0.7" />
                        </linearGradient>
                      ))}
                    </defs>
                    {segments.map((segment, index) => {
                      const angle = 360 / segments.length;
                      const startAngle = index * angle - 90;
                      const endAngle = startAngle + angle;
                      const startRad = (startAngle * Math.PI) / 180;
                      const endRad = (endAngle * Math.PI) / 180;
                      const x1 = 50 + 50 * Math.cos(startRad);
                      const y1 = 50 + 50 * Math.sin(startRad);
                      const x2 = 50 + 50 * Math.cos(endRad);
                      const y2 = 50 + 50 * Math.sin(endRad);
                      const largeArc = angle > 180 ? 1 : 0;
                      const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 ${largeArc} 1 ${x2} ${y2} Z`;
                      const midAngle = startAngle + angle / 2;
                      const midRad = (midAngle * Math.PI) / 180;
                      const textRadius = 32;
                      const textX = 50 + textRadius * Math.cos(midRad);
                      const textY = 50 + textRadius * Math.sin(midRad);
                      return (
                        <g key={index}>
                          <path d={pathData} fill={`url(#segment-gradient-${index})`} stroke="#1a1a1a" strokeWidth="0.3" />
                          <g transform={`translate(${textX}, ${textY}) rotate(${midAngle + 90})`}>
                            <text textAnchor="middle" fill="#FFFFFF" fontSize={segment.isRetry ? "4" : "6"} fontWeight="bold" dy="-1" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                              {segment.text}
                            </text>
                            <text textAnchor="middle" fill="#FFFFFF" fontSize="3.5" fontWeight="bold" dy="4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                              {segment.subtext}
                            </text>
                          </g>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Center hub */}
          <div
            onClick={handleSpin}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-18 h-18 sm:w-20 sm:h-20 md:w-24 md:h-24 z-20 ${
              isSpinning || spinCount >= 3 ? 'cursor-not-allowed opacity-70' : 'cursor-pointer hover:scale-110 transition-transform'
            }`}
          >
            {!isSpinning && spinCount < 3 && (
              <>
                <div className="absolute inset-0 rounded-full bg-orange-500/40 animate-ping" />
                <div className="absolute -inset-2 rounded-full bg-orange-500/20 animate-pulse" />
              </>
            )}
            <div className="relative w-full h-full rounded-full bg-gradient-to-b from-yellow-400 via-yellow-500 to-yellow-600 p-1 shadow-xl">
              <div className="w-full h-full rounded-full bg-gradient-to-b from-gray-800 to-gray-900 flex items-center justify-center border-2 border-yellow-500/50">
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-inner ${!isSpinning && spinCount < 3 ? 'animate-pulse' : ''}`}>
                  <span className="text-white font-bold text-xs sm:text-sm md:text-base tracking-wider">GIRE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pointer */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-30">
            <div className="relative">
              <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-t-[32px] border-t-orange-500 drop-shadow-lg" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[22px] border-t-orange-400" />
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleSpin}
          disabled={isSpinning || spinCount >= 3}
          className={`relative mt-6 sm:mt-8 w-full max-w-xs sm:max-w-sm px-10 py-4 sm:py-5 text-base sm:text-lg font-black text-white rounded-xl sm:rounded-2xl transition-all shadow-2xl transform uppercase tracking-wider ${
            isSpinning || spinCount >= 3
              ? "bg-slate-700 cursor-not-allowed scale-95"
              : "bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500 hover:from-emerald-400 hover:via-green-400 hover:to-emerald-400 hover:scale-[1.03] active:scale-95 shadow-green-500/30"
          }`}
        >
          {isSpinning ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              GIRANDO...
            </span>
          ) : spinCount >= 3 ? (
            <span className="flex items-center justify-center gap-2">
              <Gift className="w-5 h-5" />
              VOCÊ GANHOU!
            </span>
          ) : spinCount >= 1 ? (
            <span className="flex items-center justify-center gap-2">
              🍀 TENTAR NOVAMENTE ({3 - spinCount}ª chance)
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Zap className="w-5 h-5" />
              GIRAR AGORA
            </span>
          )}
          {!isSpinning && spinCount < 3 && (
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl sm:rounded-2xl animate-ping opacity-20 pointer-events-none" />
          )}
        </button>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-4 mt-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5" />
            <span>100% Seguro</span>
          </div>
          <div className="h-3 w-px bg-slate-700" />
          <div className="flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Promoção Oficial</span>
          </div>
        </div>

        {/* Recent winners ticker */}
        <div className="mt-6 w-full max-w-sm">
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 space-y-2">
            {[
              { name: "Maria S.", city: "SP", time: "agora" },
              { name: "Carlos E.", city: "RJ", time: "2 min" },
              { name: "Ana B.", city: "MG", time: "5 min" },
            ].map((winner, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-slate-400">
                  <span className="text-white font-medium">{winner.name}</span> de {winner.city} ganhou há <span className="text-orange-400">{winner.time}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Retry Modal */}
      {showRetryModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-orange-500/20 shadow-[0_0_60px_rgba(249,115,22,0.15)] animate-scale-in">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-500/10 flex items-center justify-center">
                <span className="text-4xl">😢</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-1">QUE PENA!</h2>
              <p className="text-orange-400 text-base sm:text-lg font-semibold mb-4">Caiu em "Tente Novamente"</p>
              <div className="bg-white/[0.03] rounded-xl p-4 mb-6 border border-white/[0.06]">
                <p className="text-slate-300 text-sm">
                  Você ainda tem <span className="text-amber-400 font-bold">{3 - spinCount} {3 - spinCount === 1 ? 'chance' : 'chances'}</span> de ganhar seu smartphone Xiaomi!
                </p>
              </div>
              <button
                onClick={handleRetry}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500 text-white font-black text-base sm:text-lg rounded-xl hover:from-emerald-400 hover:to-emerald-400 transition-all shadow-xl shadow-green-500/20 uppercase tracking-wider"
              >
                🍀 GIRAR NOVAMENTE
              </button>
              <p className="mt-3 text-slate-600 text-xs flex items-center justify-center gap-1">
                <Clock className="w-3 h-3" />
                Suas chances expiram em breve
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Win Modal */}
      {showWinModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-amber-500/30 shadow-[0_0_60px_rgba(245,158,11,0.2)] animate-scale-in">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-500/10 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-amber-400" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-1">PARABÉNS!</h2>
              <p className="text-amber-400 text-base sm:text-lg font-semibold mb-2">Você ganhou um Xiaomi GRÁTIS!</p>
              <div className="flex justify-center gap-0.5 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
              </div>
              <div className="bg-white/[0.03] rounded-xl p-4 mb-6 border border-white/[0.06]">
                <p className="text-slate-300 text-sm">
                  Complete o cadastro rápido para <span className="text-amber-400 font-bold">confirmar seu prêmio</span> e receber seu smartphone.
                </p>
              </div>
              <button
                onClick={handleContinue}
                className="group w-full py-4 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 text-white font-black text-base sm:text-lg rounded-xl hover:from-orange-400 hover:to-orange-400 transition-all shadow-xl shadow-orange-500/20 uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Gift className="w-5 h-5" />
                RESGATAR MEU PRÊMIO
              </button>
              <p className="mt-3 text-slate-600 text-xs flex items-center justify-center gap-1">
                <Clock className="w-3 h-3" />
                Oferta expira em 10 minutos
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Roleta;
