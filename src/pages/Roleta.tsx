import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import confetti from "canvas-confetti";
import { Users, Clock, Flame, Shield, CheckCircle, Gift, Trophy, Zap, Star } from "lucide-react";

const SPIN_DURATION = 4000;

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

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineUsers(prev => Math.max(800, prev + Math.floor(Math.random() * 5) - 2));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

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

  useEffect(() => {
    const interval = setInterval(() => setLightPhase(prev => (prev + 1) % 3), 400);
    return () => clearInterval(interval);
  }, []);

  const segments = useMemo(() => [
    { text: "XIAOMI", subtext: "GRÁTIS", colorA: "#FFD700", colorB: "#FFA000", icon: "🎁" },
    { text: "75%", subtext: "OFF", colorA: "#8E24AA", colorB: "#6A1B9A", icon: "💎" },
    { text: "50%", subtext: "OFF", colorA: "#E53935", colorB: "#C62828", icon: "🔥" },
    { text: "TENTE", subtext: "DE NOVO", colorA: "#43A047", colorB: "#2E7D32", icon: "🔄", isRetry: true },
    { text: "25%", subtext: "OFF", colorA: "#1E88E5", colorB: "#1565C0", icon: "⭐" },
    { text: "TENTE", subtext: "DE NOVO", colorA: "#D81B60", colorB: "#AD1457", icon: "🔄", isRetry: true },
    { text: "5%", subtext: "OFF", colorA: "#00ACC1", colorB: "#00838F", icon: "✨" },
    { text: "TENTE", subtext: "DE NOVO", colorA: "#FB8C00", colorB: "#E65100", icon: "🔄", isRetry: true },
  ], []);

  const triggerConfetti = useCallback(() => {
    const end = Date.now() + 2000;
    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#FFD700', '#FF6B00', '#fff'] });
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#FFD700', '#FF6B00', '#fff'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#FFD700', '#FF6B00', '#FFFFFF', '#FFA000'] });
    frame();
  }, []);

  const playTick = useCallback(() => {
    if (tickAudioRef.current) {
      tickAudioRef.current.currentTime = 0;
      tickAudioRef.current.play().catch(() => {});
    }
  }, []);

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
      const currentSegment = Math.floor((currentRotation % 360) / segmentAngle);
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
    let targetSegment = spinCount === 0 ? 3 : spinCount === 1 ? 5 : 0;
    const desiredFinalAngle = 360 - (targetSegment * segmentAngle + segmentAngle / 2);
    const currentAngle = rotation % 360;
    const additionalRotation = (desiredFinalAngle - currentAngle + 360) % 360;
    setRotation(rotation + spins * 360 + additionalRotation);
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
    for (let i = 0; i < 28; i++) result.push({ angle: (i * 360) / 28, index: i });
    return result;
  }, []);

  // Wheel size
  const wheelSize = "w-[320px] h-[320px] sm:w-[360px] sm:h-[360px] md:w-[420px] md:h-[420px]";

  return (
    <div className="min-h-screen bg-[#0a0e1a] overflow-hidden flex flex-col">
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
        @keyframes glow-breathe {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @keyframes spin-hint {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.08); }
        }
        @keyframes light-sweep {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      {/* Deep background with radial gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1a1040_0%,_#0a0e1a_70%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/8 rounded-full blur-[120px]" style={{ animation: 'glow-breathe 3s ease-in-out infinite' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-amber-400/5 rounded-full blur-[80px]" style={{ animation: 'glow-breathe 3s ease-in-out infinite 1.5s' }} />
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
      <div className="relative bg-[#111827]/90 py-2 px-2 sm:px-4 border-b border-white/5 z-10 backdrop-blur-sm">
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
          <div className="h-3 w-px bg-slate-700" />
          <div className="flex items-center gap-1.5 text-orange-400">
            <Trophy className="w-3.5 h-3.5" />
            <span className="font-medium">7.632 ganhadores</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-4 sm:py-6 relative z-10">
        {/* Title */}
        <div className="text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-orange-500/20 rounded-full px-4 py-1.5 mb-2 backdrop-blur-sm">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-orange-300 text-xs font-semibold">Promoção Oficial Xiaomi</span>
          </div>
          <h1 className="text-lg sm:text-xl md:text-2xl font-black text-white leading-tight mb-1">
            Gire a Roleta e{" "}
            <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
              Ganhe Prêmios!
            </span>
          </h1>
          <p className="text-slate-500 text-xs font-light">
            {3 - spinCount} {3 - spinCount === 1 ? 'tentativa restante' : 'tentativas restantes'}
          </p>
        </div>

        {/* ===== REALISTIC ROULETTE ===== */}
        <div
          className={`relative ${wheelSize}`}
          style={{ animation: isShaking ? 'shake 0.6s ease-in-out' : 'none' }}
        >
          {/* Deep shadow under wheel */}
          <div className="absolute inset-6 rounded-full bg-black/60 blur-2xl translate-y-4" />

          {/* Outer LED ring */}
          <div className="absolute inset-0">
            {lights.map(({ angle, index }) => {
              const phase = (index + lightPhase) % 3;
              const colors = ['bg-amber-300', 'bg-orange-400', 'bg-yellow-200'];
              const glows = [
                'shadow-[0_0_8px_3px_rgba(251,191,36,0.9)]',
                'shadow-[0_0_6px_2px_rgba(251,146,60,0.7)]',
                'shadow-[0_0_4px_2px_rgba(254,240,138,0.5)]',
              ];
              return (
                <div
                  key={index}
                  className={`absolute w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${colors[phase]} ${glows[phase]}`}
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `rotate(${angle}deg) translateY(-155px) translateX(-50%)`,
                  }}
                />
              );
            })}
          </div>

          {/* Metallic outer bezel - 3D effect */}
          <div
            className="absolute inset-2 sm:inset-3 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, #b8860b, #ffd700, #daa520, #b8860b, #ffd700, #daa520, #b8860b)',
              boxShadow: '0 0 40px rgba(255,215,0,0.3), inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.4)',
            }}
          >
            {/* Dark inner bezel */}
            <div
              className="absolute inset-[5px] sm:inset-[6px] rounded-full"
              style={{
                background: 'linear-gradient(145deg, #1e1e2e, #0f0f1a)',
                boxShadow: 'inset 0 3px 8px rgba(0,0,0,0.8), inset 0 -1px 3px rgba(255,215,0,0.15)',
              }}
            >
              {/* Inner metallic ring */}
              <div
                className="absolute inset-[4px] sm:inset-[5px] rounded-full"
                style={{
                  background: 'conic-gradient(from 45deg, #8B7536, #C5A03F, #E8C84A, #C5A03F, #8B7536, #C5A03F, #E8C84A, #C5A03F)',
                  boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.2)',
                }}
              >
                {/* Wheel container */}
                <div className="absolute inset-[3px] sm:inset-[4px] rounded-full overflow-hidden">
                  <div
                    className="w-full h-full rounded-full"
                    style={{
                      transform: `rotate(${rotation}deg)`,
                      transition: isSpinning
                        ? `transform ${SPIN_DURATION / 1000}s cubic-bezier(0.15, 0.60, 0.07, 1.0)`
                        : 'none',
                    }}
                  >
                    <svg viewBox="0 0 200 200" className="w-full h-full">
                      <defs>
                        {segments.map((seg, i) => {
                          const id = `seg-grad-${i}`;
                          const angle = (i * 45 - 90 + 22.5) * Math.PI / 180;
                          return (
                            <radialGradient key={id} id={id} cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor={seg.colorA} stopOpacity="0.9" />
                              <stop offset="60%" stopColor={seg.colorA} stopOpacity="1" />
                              <stop offset="100%" stopColor={seg.colorB} stopOpacity="1" />
                            </radialGradient>
                          );
                        })}
                        {/* Glossy overlay */}
                        <radialGradient id="gloss" cx="40%" cy="35%" r="60%">
                          <stop offset="0%" stopColor="white" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="white" stopOpacity="0" />
                        </radialGradient>
                        {/* Center shadow */}
                        <radialGradient id="center-shadow" cx="50%" cy="50%" r="50%">
                          <stop offset="70%" stopColor="black" stopOpacity="0" />
                          <stop offset="100%" stopColor="black" stopOpacity="0.25" />
                        </radialGradient>
                      </defs>

                      {segments.map((seg, i) => {
                        const segAngle = 45;
                        const startA = i * segAngle - 90;
                        const endA = startA + segAngle;
                        const sRad = (startA * Math.PI) / 180;
                        const eRad = (endA * Math.PI) / 180;
                        const r = 100;
                        const x1 = 100 + r * Math.cos(sRad);
                        const y1 = 100 + r * Math.sin(sRad);
                        const x2 = 100 + r * Math.cos(eRad);
                        const y2 = 100 + r * Math.sin(eRad);
                        const path = `M 100 100 L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
                        const midA = startA + segAngle / 2;
                        const midRad = (midA * Math.PI) / 180;
                        const tR = 62;
                        const tX = 100 + tR * Math.cos(midRad);
                        const tY = 100 + tR * Math.sin(midRad);
                        const iconR = 78;
                        const iX = 100 + iconR * Math.cos(midRad);
                        const iY = 100 + iconR * Math.sin(midRad);

                        return (
                          <g key={i}>
                            <path d={path} fill={`url(#seg-grad-${i})`} stroke="rgba(0,0,0,0.4)" strokeWidth="0.5" />
                            {/* Segment highlight line */}
                            <line
                              x1={100 + 20 * Math.cos(sRad)} y1={100 + 20 * Math.sin(sRad)}
                              x2={x1} y2={y1}
                              stroke="rgba(255,255,255,0.08)" strokeWidth="0.5"
                            />
                            {/* Icon */}
                            <text
                              x={iX} y={iY}
                              textAnchor="middle" dominantBaseline="central"
                              fontSize="10"
                              transform={`rotate(${midA + 90}, ${iX}, ${iY})`}
                            >
                              {seg.icon}
                            </text>
                            {/* Main text */}
                            <g transform={`translate(${tX}, ${tY}) rotate(${midA + 90})`}>
                              <text
                                textAnchor="middle" fill="#FFFFFF" fontWeight="900"
                                fontSize={seg.isRetry ? "7.5" : "11"}
                                dy="-2"
                                style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.7))' }}
                              >
                                {seg.text}
                              </text>
                              <text
                                textAnchor="middle" fill="rgba(255,255,255,0.85)" fontWeight="700"
                                fontSize="6.5" dy="6.5"
                                style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.5))' }}
                              >
                                {seg.subtext}
                              </text>
                            </g>
                          </g>
                        );
                      })}

                      {/* Glossy overlay */}
                      <circle cx="100" cy="100" r="99" fill="url(#gloss)" />
                      {/* Edge vignette */}
                      <circle cx="100" cy="100" r="99" fill="url(#center-shadow)" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center button - premium 3D */}
          <div
            onClick={handleSpin}
            className={`absolute top-1/2 left-1/2 z-20 ${
              isSpinning || spinCount >= 3 ? 'cursor-not-allowed' : 'cursor-pointer'
            }`}
            style={{
              width: '80px', height: '80px',
              transform: 'translate(-50%, -50%)',
              animation: !isSpinning && spinCount < 3 ? 'spin-hint 2s ease-in-out infinite' : undefined,
            }}
          >
            {/* Pulse rings */}
            {!isSpinning && spinCount < 3 && (
              <>
                <div className="absolute inset-0 rounded-full bg-orange-500/30 animate-ping" />
                <div className="absolute -inset-3 rounded-full bg-orange-500/15 animate-pulse" />
              </>
            )}
            {/* Metallic bezel */}
            <div
              className="relative w-full h-full rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #ffd700, #daa520, #b8860b, #ffd700, #daa520, #b8860b)',
                boxShadow: '0 4px 15px rgba(0,0,0,0.5), 0 0 20px rgba(255,215,0,0.3), inset 0 1px 2px rgba(255,255,255,0.3)',
              }}
            >
              <div
                className="absolute inset-[3px] rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(145deg, #2a1f0a, #1a1205)',
                  boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.6), inset 0 -1px 3px rgba(255,215,0,0.1)',
                }}
              >
                <div
                  className="w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-full flex items-center justify-center"
                  style={{
                    background: `radial-gradient(circle at 40% 35%, #ff8c00, #e65100)`,
                    boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.25), inset 0 -2px 4px rgba(0,0,0,0.3), 0 2px 8px rgba(255,140,0,0.4)',
                  }}
                >
                  <span className="text-white font-black text-xs sm:text-sm tracking-widest drop-shadow-lg">
                    {isSpinning ? "..." : "GIRE"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Premium pointer */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-30">
            <svg width="44" height="50" viewBox="0 0 44 50" className="drop-shadow-2xl">
              <defs>
                <linearGradient id="pointer-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFD700" />
                  <stop offset="40%" stopColor="#FFA000" />
                  <stop offset="100%" stopColor="#E65100" />
                </linearGradient>
                <linearGradient id="pointer-shine" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M22 50 L4 8 Q2 2 8 2 L36 2 Q42 2 40 8 Z" fill="url(#pointer-grad)" stroke="#8B6914" strokeWidth="1" />
              <path d="M22 46 L8 10 Q7 6 10 6 L22 6 Z" fill="url(#pointer-shine)" />
              <circle cx="22" cy="8" r="3" fill="#fff" opacity="0.5" />
            </svg>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleSpin}
          disabled={isSpinning || spinCount >= 3}
          className={`relative mt-5 sm:mt-7 w-full max-w-xs sm:max-w-sm px-8 py-4 sm:py-5 text-base sm:text-lg font-black text-white rounded-2xl transition-all shadow-2xl transform uppercase tracking-wider ${
            isSpinning || spinCount >= 3
              ? "bg-slate-700/80 cursor-not-allowed scale-95"
              : "bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500 hover:from-emerald-400 hover:via-green-400 hover:to-emerald-400 hover:scale-[1.03] active:scale-95"
          }`}
          style={{
            boxShadow: isSpinning || spinCount >= 3
              ? 'none'
              : '0 0 30px rgba(16,185,129,0.3), 0 10px 30px -5px rgba(16,185,129,0.4)',
          }}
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
            <span className="flex items-center justify-center gap-2"><Gift className="w-5 h-5" /> VOCÊ GANHOU!</span>
          ) : spinCount >= 1 ? (
            <span className="flex items-center justify-center gap-2">🍀 TENTAR NOVAMENTE ({3 - spinCount}ª chance)</span>
          ) : (
            <span className="flex items-center justify-center gap-2"><Zap className="w-5 h-5" /> GIRAR AGORA</span>
          )}
          {!isSpinning && spinCount < 3 && (
            <div className="absolute inset-0 rounded-2xl animate-ping opacity-15 pointer-events-none bg-emerald-500" />
          )}
        </button>

        {/* Trust */}
        <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-slate-600">
          <div className="flex items-center gap-1"><Shield className="w-3 h-3" /><span>100% Seguro</span></div>
          <div className="h-3 w-px bg-slate-800" />
          <div className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /><span>Promoção Oficial</span></div>
        </div>

        {/* Recent winners */}
        <div className="mt-5 w-full max-w-sm">
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-3 space-y-2 backdrop-blur-sm">
            {[
              { name: "Maria S.", city: "SP", time: "agora" },
              { name: "Carlos E.", city: "RJ", time: "2 min" },
              { name: "Ana B.", city: "MG", time: "5 min" },
            ].map((w, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-slate-500">
                  <span className="text-slate-300 font-medium">{w.name}</span> de {w.city} ganhou há <span className="text-orange-400">{w.time}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Retry Modal */}
      {showRetryModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-[#1a1f35] to-[#0f1225] rounded-2xl sm:rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-orange-500/15 shadow-[0_0_80px_rgba(249,115,22,0.1)] animate-scale-in">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                <span className="text-4xl">😢</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-1">QUE PENA!</h2>
              <p className="text-orange-400 text-base font-semibold mb-4">Caiu em "Tente Novamente"</p>
              <div className="bg-white/[0.03] rounded-xl p-4 mb-6 border border-white/[0.05]">
                <p className="text-slate-300 text-sm">
                  Você ainda tem <span className="text-amber-400 font-bold">{3 - spinCount} {3 - spinCount === 1 ? 'chance' : 'chances'}</span> de ganhar!
                </p>
              </div>
              <button onClick={handleRetry} className="w-full py-4 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500 text-white font-black text-base rounded-xl transition-all shadow-xl shadow-green-500/20 uppercase tracking-wider hover:scale-[1.02]">
                🍀 GIRAR NOVAMENTE
              </button>
              <p className="mt-3 text-slate-600 text-xs flex items-center justify-center gap-1">
                <Clock className="w-3 h-3" />Suas chances expiram em breve
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Win Modal */}
      {showWinModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-[#1a1f35] to-[#0f1225] rounded-2xl sm:rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-amber-500/20 shadow-[0_0_80px_rgba(245,158,11,0.15)] animate-scale-in">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                <Trophy className="w-8 h-8 text-amber-400" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-1">PARABÉNS!</h2>
              <p className="text-amber-400 text-base font-semibold mb-2">Você ganhou um Xiaomi GRÁTIS!</p>
              <div className="flex justify-center gap-0.5 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
              </div>
              <div className="bg-white/[0.03] rounded-xl p-4 mb-6 border border-white/[0.05]">
                <p className="text-slate-300 text-sm">
                  Complete o cadastro para <span className="text-amber-400 font-bold">confirmar seu prêmio</span> e receber seu smartphone.
                </p>
              </div>
              <button onClick={handleContinue} className="group w-full py-4 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 text-white font-black text-base rounded-xl transition-all shadow-xl shadow-orange-500/20 uppercase tracking-wider flex items-center justify-center gap-2 hover:scale-[1.02]">
                <Gift className="w-5 h-5" /> RESGATAR MEU PRÊMIO
              </button>
              <p className="mt-3 text-slate-600 text-xs flex items-center justify-center gap-1">
                <Clock className="w-3 h-3" />Oferta expira em 10 minutos
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Roleta;
