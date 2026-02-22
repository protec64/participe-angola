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
  const wheelRef = useRef<HTMLDivElement | null>(null);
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
    const interval = setInterval(() => setLightPhase(prev => (prev + 1) % 3), 350);
    return () => clearInterval(interval);
  }, []);

  const segments = useMemo(() => [
    { text: "XIAOMI", subtext: "GRÁTIS", color1: "#FFD700", color2: "#B8860B", icon: "🎁" },
    { text: "75%", subtext: "OFF", color1: "#9C27B0", color2: "#6A1B9A", icon: "💎" },
    { text: "50%", subtext: "OFF", color1: "#F44336", color2: "#C62828", icon: "🔥" },
    { text: "TENTE", subtext: "DE NOVO", color1: "#4CAF50", color2: "#2E7D32", icon: "🔄", isRetry: true },
    { text: "25%", subtext: "OFF", color1: "#2196F3", color2: "#1565C0", icon: "⭐" },
    { text: "TENTE", subtext: "DE NOVO", color1: "#E91E63", color2: "#AD1457", icon: "🔄", isRetry: true },
    { text: "5%", subtext: "OFF", color1: "#00BCD4", color2: "#00838F", icon: "✨" },
    { text: "TENTE", subtext: "DE NOVO", color1: "#FF9800", color2: "#E65100", icon: "🔄", isRetry: true },
  ], []);

  const triggerConfetti = useCallback(() => {
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 }, colors: ['#FFD700', '#FF6B00', '#FFFFFF', '#FFA000'] });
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

  const pendingResultRef = useRef<'win' | 'retry' | null>(null);

  const showResult = useCallback(() => {
    const result = pendingResultRef.current;
    pendingResultRef.current = null;
    if (!result) return;
    setIsSpinning(false);
    setSpinCount(prev => prev + 1);
    if (result === 'retry') {
      setIsShaking(true);
      if (loseAudioRef.current) { loseAudioRef.current.currentTime = 0; loseAudioRef.current.play().catch(() => {}); }
      if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
      setTimeout(() => { setIsShaking(false); setShowRetryModal(true); }, 400);
    } else {
      setShowWinModal(true);
      triggerConfetti();
      if (winAudioRef.current) { winAudioRef.current.currentTime = 0; winAudioRef.current.play().catch(() => {}); }
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    }
  }, [triggerConfetti]);

  const handleSpin = () => {
    if (isSpinning || spinCount >= 3) return;
    setIsSpinning(true);
    lastSegmentRef.current = 0;
    const spins = 8;
    const segmentAngle = 360 / 8;
    let targetSegment = spinCount === 0 ? 3 : spinCount === 1 ? 5 : 0;
    pendingResultRef.current = spinCount < 2 ? 'retry' : 'win';
    const desiredFinalAngle = 360 - (targetSegment * segmentAngle + segmentAngle / 2);
    const currentAngle = rotation % 360;
    const additionalRotation = (desiredFinalAngle - currentAngle + 360) % 360;
    setRotation(rotation + spins * 360 + additionalRotation);

    // Fallback timeout in case transitionend doesn't fire
    setTimeout(() => {
      if (pendingResultRef.current) showResult();
    }, SPIN_DURATION + 500);
  };

  const handleRetry = () => setShowRetryModal(false);
  const handleContinue = () => {
    window.location.href = "/loja?premio=xiaomi" + (window.location.search ? "&" + window.location.search.substring(1) : "");
  };

  const NUM_LIGHTS = 32;
  const lights = useMemo(() => Array.from({ length: NUM_LIGHTS }, (_, i) => ({ angle: (i * 360) / NUM_LIGHTS, index: i })), []);

  return (
    <div className="min-h-screen bg-[#060a14] overflow-hidden flex flex-col">
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) rotate(0); }
          10% { transform: translateX(-8px) rotate(-1.5deg); }
          20% { transform: translateX(8px) rotate(1.5deg); }
          30% { transform: translateX(-7px) rotate(-1.5deg); }
          40% { transform: translateX(7px) rotate(1.5deg); }
          50% { transform: translateX(-5px) rotate(-1deg); }
          60% { transform: translateX(5px) rotate(1deg); }
          70% { transform: translateX(-3px) rotate(-0.5deg); }
          80% { transform: translateX(3px) rotate(0.5deg); }
          90% { transform: translateX(-1px) rotate(0); }
        }
        @keyframes breathe {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.06); }
        }
        @keyframes pointer-bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(3px); }
        }
        @keyframes ring-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes modal-in {
          from { opacity: 0; transform: scale(0.85) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#0d1530_0%,_#060a14_70%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-orange-600/[0.06] blur-[150px]" style={{ animation: 'breathe 4s ease-in-out infinite' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-amber-500/[0.04] blur-[100px]" style={{ animation: 'breathe 4s ease-in-out infinite 2s' }} />
      </div>

      {/* Urgency Bar */}
      <div className="relative bg-gradient-to-r from-red-600 via-orange-500 to-red-600 py-2 px-3 shadow-lg shadow-red-500/20 overflow-hidden z-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)] animate-[shimmer_2s_infinite]" />
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-2 text-xs sm:text-sm relative">
          <Flame className="w-4 h-4 text-yellow-200 animate-pulse" />
          <span className="font-bold text-white">ÚLTIMA CHANCE!</span>
          <span className="text-white/90">Expira em</span>
          <span className="bg-white/95 text-red-600 font-black px-2 py-0.5 rounded text-xs tabular-nums shadow-sm">
            {String(countdown.min).padStart(2, '0')}:{String(countdown.sec).padStart(2, '0')}
          </span>
          <Flame className="w-4 h-4 text-yellow-200 animate-pulse" />
        </div>
      </div>

      {/* Live Counter */}
      <div className="relative bg-black/40 py-2 px-3 border-b border-white/[0.04] z-10 backdrop-blur-md">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping absolute" />
              <div className="w-2 h-2 bg-emerald-400 rounded-full relative" />
            </div>
            <Users className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-bold text-white tabular-nums">{onlineUsers.toLocaleString()}</span>
            <span className="text-white/40 hidden sm:inline">jogando</span>
          </div>
          <div className="h-3 w-px bg-white/10" />
          <div className="flex items-center gap-1.5 text-amber-400">
            <Trophy className="w-3.5 h-3.5" />
            <span className="font-semibold">7.632 ganhadores</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-3 sm:py-6 relative z-10">
        {/* Title */}
        <div className="text-center mb-3 sm:mb-5">
          <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-amber-500/20 rounded-full px-4 py-1.5 mb-2 backdrop-blur-sm">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-amber-300/90 text-[11px] font-semibold uppercase tracking-wider">Promoção Oficial Xiaomi</span>
          </div>
          <h1 className="text-lg sm:text-2xl md:text-3xl font-black text-white leading-tight mb-1">
            Gire a Roleta e{" "}
            <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 bg-clip-text text-transparent drop-shadow-sm">
              Ganhe Prêmios!
            </span>
          </h1>
          <p className="text-white/30 text-xs">
            {3 - spinCount} {3 - spinCount === 1 ? 'tentativa restante' : 'tentativas restantes'}
          </p>
        </div>

        {/* ===== ULTRA REALISTIC ROULETTE ===== */}
        <div
          className="relative w-[310px] h-[310px] sm:w-[370px] sm:h-[370px] md:w-[430px] md:h-[430px]"
          style={{ animation: isShaking ? 'shake 0.6s ease-in-out' : 'none' }}
        >
          {/* Deep shadow underneath */}
          <div className="absolute inset-8 rounded-full bg-black/70 blur-3xl translate-y-6" />

          {/* Rotating ambient glow ring */}
          <div
            className="absolute -inset-4 rounded-full opacity-30"
            style={{
              background: 'conic-gradient(from 0deg, transparent, rgba(255,180,0,0.3), transparent, rgba(255,140,0,0.2), transparent)',
              animation: 'ring-rotate 8s linear infinite',
              filter: 'blur(20px)',
            }}
          />

          {/* Outer LED bulb ring */}
          <div className="absolute inset-0">
            {lights.map(({ angle, index }) => {
              const phase = (index + lightPhase) % 3;
              const isLit = phase === 0;
              const r = 50;
              const rad = (angle - 90) * Math.PI / 180;
              const x = 50 + r * Math.cos(rad);
              const y = 50 + r * Math.sin(rad);
              return (
                <div
                  key={index}
                  className="absolute rounded-full transition-all duration-200"
                  style={{
                    width: '8px',
                    height: '8px',
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)',
                    background: isLit
                      ? 'radial-gradient(circle, #fffbe0 20%, #ffd700 60%, #b8860b 100%)'
                      : 'radial-gradient(circle, #554420 30%, #2a2010 100%)',
                    boxShadow: isLit
                      ? '0 0 10px 4px rgba(255,215,0,0.7), 0 0 20px 6px rgba(255,180,0,0.3), inset 0 -1px 2px rgba(0,0,0,0.3)'
                      : 'inset 0 1px 2px rgba(0,0,0,0.5), 0 0 3px rgba(255,215,0,0.05)',
                  }}
                />
              );
            })}
          </div>

          {/* Chrome outer ring */}
          <div
            className="absolute inset-3 sm:inset-4 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, #c9a84c, #f5e6a3, #c9a84c, #8b6914, #c9a84c, #f5e6a3, #c9a84c, #8b6914, #c9a84c)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.6), 0 0 60px rgba(255,215,0,0.15), inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -2px 6px rgba(0,0,0,0.5)',
              padding: '4px',
            }}
          >
            {/* Dark channel between rings */}
            <div
              className="w-full h-full rounded-full"
              style={{
                background: 'linear-gradient(160deg, #1a1a2e 0%, #0d0d1a 100%)',
                boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.9), inset 0 -2px 6px rgba(255,215,0,0.08)',
                padding: '4px',
              }}
            >
              {/* Inner chrome ring */}
              <div
                className="w-full h-full rounded-full"
                style={{
                  background: 'conic-gradient(from 90deg, #a88734, #d4af37, #f5e6a3, #d4af37, #a88734, #d4af37, #f5e6a3, #d4af37)',
                  boxShadow: 'inset 0 1px 3px rgba(255,255,255,0.3), inset 0 -1px 3px rgba(0,0,0,0.4)',
                  padding: '3px',
                }}
              >
                {/* Wheel face */}
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <div
                    ref={wheelRef}
                    className="w-full h-full rounded-full"
                    onTransitionEnd={() => {
                      if (pendingResultRef.current) showResult();
                    }}
                    style={{
                      transform: `rotate(${rotation}deg)`,
                      transition: isSpinning
                        ? `transform ${SPIN_DURATION / 1000}s cubic-bezier(0.15, 0.60, 0.05, 1.0)`
                        : 'none',
                    }}
                  >
                    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg">
                      <defs>
                        {segments.map((seg, i) => (
                          <linearGradient key={`lg-${i}`} id={`seg-lg-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor={seg.color1} />
                            <stop offset="100%" stopColor={seg.color2} />
                          </linearGradient>
                        ))}
                        <radialGradient id="wheel-gloss" cx="35%" cy="30%" r="70%">
                          <stop offset="0%" stopColor="white" stopOpacity="0.18" />
                          <stop offset="50%" stopColor="white" stopOpacity="0.03" />
                          <stop offset="100%" stopColor="black" stopOpacity="0.15" />
                        </radialGradient>
                        <radialGradient id="wheel-vignette" cx="50%" cy="50%" r="50%">
                          <stop offset="60%" stopColor="black" stopOpacity="0" />
                          <stop offset="95%" stopColor="black" stopOpacity="0.35" />
                        </radialGradient>
                        <filter id="inner-shadow">
                          <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
                          <feOffset dx="0" dy="1" />
                          <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" />
                          <feFlood floodColor="#000" floodOpacity="0.4" />
                          <feComposite in2="SourceGraphic" operator="in" />
                          <feBlend in="SourceGraphic" mode="normal" />
                        </filter>
                      </defs>

                      {/* Divider lines (below segments for depth) */}
                      {segments.map((_, i) => {
                        const a = (i * 45 - 90) * Math.PI / 180;
                        return (
                          <line
                            key={`div-${i}`}
                            x1={100 + 18 * Math.cos(a)}
                            y1={100 + 18 * Math.sin(a)}
                            x2={100 + 98 * Math.cos(a)}
                            y2={100 + 98 * Math.sin(a)}
                            stroke="rgba(0,0,0,0.5)"
                            strokeWidth="1.2"
                          />
                        );
                      })}

                      {segments.map((seg, i) => {
                        const segAngle = 45;
                        const startA = i * segAngle - 90;
                        const endA = startA + segAngle;
                        const sRad = (startA * Math.PI) / 180;
                        const eRad = (endA * Math.PI) / 180;
                        const r = 98;
                        const ir = 18;
                        const x1 = 100 + r * Math.cos(sRad);
                        const y1 = 100 + r * Math.sin(sRad);
                        const x2 = 100 + r * Math.cos(eRad);
                        const y2 = 100 + r * Math.sin(eRad);
                        const ix1 = 100 + ir * Math.cos(eRad);
                        const iy1 = 100 + ir * Math.sin(eRad);
                        const ix2 = 100 + ir * Math.cos(sRad);
                        const iy2 = 100 + ir * Math.sin(sRad);
                        const path = `M ${ix2} ${iy2} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} L ${ix1} ${iy1} A ${ir} ${ir} 0 0 0 ${ix2} ${iy2} Z`;
                        const midA = startA + segAngle / 2;
                        const midRad = (midA * Math.PI) / 180;
                        const tR = 58;
                        const tX = 100 + tR * Math.cos(midRad);
                        const tY = 100 + tR * Math.sin(midRad);
                        const iconR = 80;
                        const iX = 100 + iconR * Math.cos(midRad);
                        const iY = 100 + iconR * Math.sin(midRad);

                        return (
                          <g key={i}>
                            <path d={path} fill={`url(#seg-lg-${i})`} />
                            {/* Highlight on top edge of segment */}
                            <path d={path} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" />
                            {/* Icon */}
                            <text
                              x={iX} y={iY}
                              textAnchor="middle" dominantBaseline="central"
                              fontSize="11"
                              transform={`rotate(${midA + 90}, ${iX}, ${iY})`}
                            >
                              {seg.icon}
                            </text>
                            {/* Text */}
                            <g transform={`translate(${tX}, ${tY}) rotate(${midA + 90})`}>
                              <text
                                textAnchor="middle" fill="#FFFFFF" fontWeight="900"
                                fontSize={seg.isRetry ? "7" : "12"}
                                dy="-2.5"
                                style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.8))' }}
                                letterSpacing="0.5"
                              >
                                {seg.text}
                              </text>
                              <text
                                textAnchor="middle" fill="rgba(255,255,255,0.8)" fontWeight="700"
                                fontSize="6" dy="6"
                                style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))' }}
                              >
                                {seg.subtext}
                              </text>
                            </g>
                          </g>
                        );
                      })}

                      {/* Divider lines on top (subtle gold) */}
                      {segments.map((_, i) => {
                        const a = (i * 45 - 90) * Math.PI / 180;
                        return (
                          <line
                            key={`divtop-${i}`}
                            x1={100 + 19 * Math.cos(a)}
                            y1={100 + 19 * Math.sin(a)}
                            x2={100 + 97 * Math.cos(a)}
                            y2={100 + 97 * Math.sin(a)}
                            stroke="rgba(255,215,0,0.15)"
                            strokeWidth="0.5"
                          />
                        );
                      })}

                      {/* Glossy overlay */}
                      <circle cx="100" cy="100" r="97" fill="url(#wheel-gloss)" />
                      {/* Edge vignette for depth */}
                      <circle cx="100" cy="100" r="97" fill="url(#wheel-vignette)" />
                    </svg>
                  </div>

                  {/* Spinning light reflection */}
                  <div
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{
                      background: 'conic-gradient(from 200deg, transparent 0%, rgba(255,255,255,0.06) 10%, transparent 20%)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Center hub - 3D metallic button */}
          <div
            onClick={handleSpin}
            className={`absolute top-1/2 left-1/2 z-20 ${
              isSpinning || spinCount >= 3 ? 'cursor-not-allowed' : 'cursor-pointer'
            }`}
            style={{
              width: '86px', height: '86px',
              transform: 'translate(-50%, -50%)',
              animation: !isSpinning && spinCount < 3 ? 'float 2.5s ease-in-out infinite' : undefined,
            }}
          >
            {/* Pulse effect */}
            {!isSpinning && spinCount < 3 && (
              <>
                <div className="absolute inset-0 rounded-full bg-orange-500/25 animate-ping" />
                <div className="absolute -inset-4 rounded-full bg-orange-400/10 animate-pulse" />
              </>
            )}
            {/* Outer chrome bezel */}
            <div
              className="relative w-full h-full rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #c9a84c, #f5e6a3, #c9a84c, #8b6914, #c9a84c, #f5e6a3, #c9a84c, #8b6914)',
                boxShadow: '0 6px 20px rgba(0,0,0,0.6), 0 0 30px rgba(255,215,0,0.2), inset 0 1px 3px rgba(255,255,255,0.4)',
              }}
            >
              {/* Dark inset ring */}
              <div
                className="absolute inset-[3px] rounded-full"
                style={{
                  background: 'linear-gradient(150deg, #1a1520, #0a0a14)',
                  boxShadow: 'inset 0 3px 8px rgba(0,0,0,0.8), inset 0 -1px 4px rgba(255,215,0,0.08)',
                }}
              >
                {/* Inner button face */}
                <div
                  className="absolute inset-[4px] rounded-full flex items-center justify-center"
                  style={{
                    background: 'radial-gradient(circle at 40% 30%, #ff9500, #e65100, #b33d00)',
                    boxShadow: 'inset 0 3px 6px rgba(255,255,255,0.3), inset 0 -3px 8px rgba(0,0,0,0.4), 0 2px 10px rgba(255,140,0,0.5)',
                  }}
                >
                  {/* Glossy highlight */}
                  <div
                    className="absolute top-[3px] left-[12%] right-[12%] h-[35%] rounded-full"
                    style={{
                      background: 'linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0))',
                    }}
                  />
                  <span className="relative text-white font-black text-sm sm:text-base tracking-[0.2em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                    {isSpinning ? "..." : "GIRE"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Premium pointer with 3D effect */}
          <div className="absolute -top-2 left-1/2 z-30" style={{ animation: !isSpinning ? 'pointer-bounce 1.5s ease-in-out infinite' : undefined, transform: 'translateX(-50%)' }}>
            <svg width="48" height="56" viewBox="0 0 48 56" className="drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
              <defs>
                <linearGradient id="ptr-face" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFE082" />
                  <stop offset="30%" stopColor="#FFD700" />
                  <stop offset="70%" stopColor="#F9A825" />
                  <stop offset="100%" stopColor="#E65100" />
                </linearGradient>
                <linearGradient id="ptr-shine" x1="20%" y1="0%" x2="80%" y2="100%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="ptr-edge" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8B6914" />
                  <stop offset="50%" stopColor="#B8860B" />
                  <stop offset="100%" stopColor="#8B6914" />
                </linearGradient>
              </defs>
              {/* Shadow */}
              <path d="M24 54 L6 12 Q3 4 10 4 L38 4 Q45 4 42 12 Z" fill="black" opacity="0.3" transform="translate(1, 2)" />
              {/* Main body */}
              <path d="M24 54 L6 12 Q3 4 10 4 L38 4 Q45 4 42 12 Z" fill="url(#ptr-face)" stroke="url(#ptr-edge)" strokeWidth="1.5" />
              {/* Shine */}
              <path d="M24 50 L10 14 Q8 8 13 8 L24 8 Z" fill="url(#ptr-shine)" />
              {/* Top jewel */}
              <circle cx="24" cy="10" r="4" fill="#fff" opacity="0.3" />
              <circle cx="24" cy="10" r="2.5" fill="#FFE082" opacity="0.6" />
            </svg>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleSpin}
          disabled={isSpinning || spinCount >= 3}
          className={`relative mt-4 sm:mt-6 w-full max-w-xs sm:max-w-sm px-8 py-4 sm:py-5 text-base sm:text-lg font-black text-white rounded-2xl transition-all duration-300 shadow-2xl uppercase tracking-wider ${
            isSpinning || spinCount >= 3
              ? "bg-slate-700/60 cursor-not-allowed opacity-70"
              : "bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500 hover:from-emerald-400 hover:via-green-400 hover:to-emerald-400 hover:scale-[1.03] active:scale-95"
          }`}
          style={{
            boxShadow: isSpinning || spinCount >= 3
              ? 'none'
              : '0 0 40px rgba(16,185,129,0.25), 0 12px 35px -8px rgba(16,185,129,0.4)',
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
            <div className="absolute inset-0 rounded-2xl animate-ping opacity-10 pointer-events-none bg-emerald-400" />
          )}
        </button>

        {/* Trust */}
        <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-white/25">
          <div className="flex items-center gap-1"><Shield className="w-3 h-3" /><span>100% Seguro</span></div>
          <div className="h-3 w-px bg-white/10" />
          <div className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /><span>Promoção Oficial</span></div>
        </div>

        {/* Recent winners */}
        <div className="mt-4 w-full max-w-sm">
          <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-3 space-y-2 backdrop-blur-sm">
            {[
              { name: "Maria S.", city: "SP", time: "agora" },
              { name: "Carlos E.", city: "RJ", time: "2 min" },
              { name: "Ana B.", city: "MG", time: "5 min" },
            ].map((w, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-white/30">
                  <span className="text-white/60 font-medium">{w.name}</span> de {w.city} ganhou há <span className="text-amber-400/80">{w.time}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Retry Modal */}
      {showRetryModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-lg flex items-center justify-center z-50 p-4">
          <div
            className="bg-gradient-to-b from-[#161b30] to-[#0c0f1e] rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-white/[0.06] shadow-[0_0_100px_rgba(0,0,0,0.5)]"
            style={{ animation: 'modal-in 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-500/10 flex items-center justify-center border border-orange-500/15">
                <span className="text-4xl">😢</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-1">QUE PENA!</h2>
              <p className="text-orange-400 text-sm font-semibold mb-4">Caiu em "Tente Novamente"</p>
              <div className="bg-white/[0.03] rounded-xl p-4 mb-5 border border-white/[0.04]">
                <p className="text-white/60 text-sm">
                  Você ainda tem <span className="text-amber-400 font-bold">{3 - spinCount} {3 - spinCount === 1 ? 'chance' : 'chances'}</span> de ganhar!
                </p>
              </div>
              <button onClick={handleRetry} className="w-full py-4 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500 text-white font-black text-base rounded-xl transition-all shadow-xl shadow-green-500/15 uppercase tracking-wider hover:scale-[1.02] active:scale-95">
                🍀 GIRAR NOVAMENTE
              </button>
              <p className="mt-3 text-white/20 text-xs flex items-center justify-center gap-1">
                <Clock className="w-3 h-3" />Suas chances expiram em breve
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Win Modal */}
      {showWinModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-lg flex items-center justify-center z-50 p-4">
          <div
            className="bg-gradient-to-b from-[#1a1c35] to-[#0c0f1e] rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-amber-500/15 shadow-[0_0_100px_rgba(245,158,11,0.08)]"
            style={{ animation: 'modal-in 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/15">
                <Trophy className="w-8 h-8 text-amber-400" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-1">PARABÉNS!</h2>
              <p className="text-amber-400 text-sm font-semibold mb-2">Você ganhou um Xiaomi GRÁTIS!</p>
              <div className="flex justify-center gap-0.5 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
              </div>
              <div className="bg-white/[0.03] rounded-xl p-4 mb-5 border border-white/[0.04]">
                <p className="text-white/60 text-sm">
                  Complete o cadastro para <span className="text-amber-400 font-bold">confirmar seu prêmio</span> e receber seu smartphone.
                </p>
              </div>
              <button onClick={handleContinue} className="group w-full py-4 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 text-white font-black text-base rounded-xl transition-all shadow-xl shadow-orange-500/15 uppercase tracking-wider flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95">
                <Gift className="w-5 h-5" /> RESGATAR MEU PRÊMIO
              </button>
              <p className="mt-3 text-white/20 text-xs flex items-center justify-center gap-1">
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
