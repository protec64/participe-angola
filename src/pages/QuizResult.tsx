import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Gift, Sparkles, Star, CheckCircle2, Clock, ArrowRight, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";
import giftSmartphone from "@/assets/gift-opening-smartphone.png";

// Celebration sound using Web Audio API
const playCelebrationSound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();

    // Create a sequence of celebration notes
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    const duration = 0.15;
    notes.forEach((freq, index) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = freq;
      oscillator.type = 'sine';
      const startTime = audioContext.currentTime + index * duration;
      gainNode.gain.setValueAtTime(0.3, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    });

    // Add a final "win" chord
    setTimeout(() => {
      const chordFreqs = [523.25, 659.25, 783.99];
      chordFreqs.forEach(freq => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.frequency.value = freq;
        osc.type = 'triangle';
        gain.gain.setValueAtTime(0.2, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        osc.start();
        osc.stop(audioContext.currentTime + 0.5);
      });
    }, notes.length * duration * 1000);
  } catch (error) {
    console.log('Audio not supported');
  }
};

// Vibration pattern for celebration
const triggerVibration = () => {
  if ('vibrate' in navigator) {
    // Pattern: vibrate 100ms, pause 50ms, vibrate 100ms, pause 50ms, vibrate 200ms
    navigator.vibrate([100, 50, 100, 50, 200]);
  }
};
const QuizResult = () => {
  const navigate = useNavigate();
  const [showContent, setShowContent] = useState(false);
  const [countdown, setCountdown] = useState({
    minutes: 14,
    seconds: 59
  });
  useEffect(() => {
    // Trigger celebration effects
    playCelebrationSound();
    triggerVibration();

    // Color palettes for variety
    const colorPalettes = [
      ['#FF8C00', '#FFD700', '#FFFFFF'],
      ['#FF6B6B', '#4ECDC4', '#45B7D1'],
      ['#F72585', '#B5179E', '#7209B7'],
      ['#06D6A0', '#118AB2', '#073B4C'],
      ['#FFD60A', '#FF6D00', '#FF0054']
    ];

    // Initial burst explosion
    const burstConfetti = () => {
      const colors = colorPalettes[Math.floor(Math.random() * colorPalettes.length)];
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors
      });
    };
    burstConfetti();
    setTimeout(burstConfetti, 300);

    // Star-shaped confetti burst
    const starBurst = () => {
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
      const colors = colorPalettes[Math.floor(Math.random() * colorPalettes.length)];
      
      confetti({ ...defaults, particleCount: 30, origin: { x: 0.5, y: 0.5 }, colors });
      confetti({ ...defaults, particleCount: 20, origin: { x: 0.3, y: 0.4 }, colors });
      confetti({ ...defaults, particleCount: 20, origin: { x: 0.7, y: 0.4 }, colors });
    };
    setTimeout(starBurst, 600);

    // Continuous side cannons
    const duration = 4000;
    const end = Date.now() + duration;
    
    const frame = () => {
      const colors = colorPalettes[Math.floor(Math.random() * colorPalettes.length)];
      
      // Left cannon
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
        shapes: ['circle', 'square'],
        scalar: 1.2
      });
      
      // Right cannon
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
        shapes: ['circle', 'square'],
        scalar: 1.2
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Firework bursts at intervals
    const fireworkInterval = setInterval(() => {
      const colors = colorPalettes[Math.floor(Math.random() * colorPalettes.length)];
      const x = 0.2 + Math.random() * 0.6;
      const y = 0.2 + Math.random() * 0.3;
      
      confetti({
        particleCount: 50,
        startVelocity: 25,
        spread: 360,
        origin: { x, y },
        colors,
        ticks: 50,
        gravity: 0.8,
        decay: 0.94,
        shapes: ['circle']
      });
    }, 800);

    // Cleanup firework interval
    setTimeout(() => clearInterval(fireworkInterval), 4000);

    // Show content with delay
    setTimeout(() => setShowContent(true), 500);

    // Countdown timer
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return {
            ...prev,
            seconds: prev.seconds - 1
          };
        } else if (prev.minutes > 0) {
          return {
            minutes: prev.minutes - 1,
            seconds: 59
          };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return <div className="min-h-screen flex flex-col bg-background overflow-hidden">
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Celebration Header */}
        <div className={`text-center mb-6 transition-all duration-700 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
            <PartyPopper className="w-5 h-5 text-yellow-300" />
            <span className="text-white font-semibold text-sm">PARABÉNS!</span>
            <PartyPopper className="w-5 h-5 text-yellow-300" />
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Você foi Selecionado!
          </h1>
          <p className="text-white/80 text-lg">
            Suas respostas te qualificaram para um prêmio especial
          </p>
        </div>

        {/* Prize Card */}
        <div className={`w-full max-w-md transition-all duration-700 delay-300 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-orange to-orange-hover p-4 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }} />
              <div className="relative">
                <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 mb-2">
                  <Gift className="w-4 h-4 text-white" />
                  <span className="text-white text-xs font-bold uppercase tracking-wider">Prêmio Exclusivo</span>
                </div>
                <h2 className="text-white text-xl font-bold">Smartphone Xiaomi</h2>
                <p className="text-white/90 text-sm">100% Grátis - Sem Sorteio!</p>
              </div>
            </div>

            {/* Product Image - Gift Opening */}
            <div className="bg-gradient-to-b from-muted/50 to-white p-4 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-orange/20 rounded-full blur-3xl" />
                <img 
                  src={giftSmartphone} 
                  alt="Presente com Smartphone" 
                  className="relative h-56 object-contain drop-shadow-2xl animate-pulse" 
                />
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  GRÁTIS
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="px-6 py-4 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-card-foreground">Smartphone Novinho em Folha</span>
              </div>
              
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-card-foreground">Garantia de 1 Ano Inclusa</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-card-foreground">Pague Apenas a Taxa de Envio</span>
              </div>
            </div>

            {/* Urgency Timer */}
            <div className="mx-6 mb-4 bg-red-50 border border-red-200 rounded-xl p-3 flex items-center justify-center gap-3">
              <Clock className="w-5 h-5 text-red-500" />
              <div className="text-center">
                <p className="text-red-600 text-xs font-medium">Oferta expira em:</p>
                <p className="text-red-600 text-xl font-bold">
                  {String(countdown.minutes).padStart(2, '0')}:{String(countdown.seconds).padStart(2, '0')}
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="p-6 pt-2">
              <Button onClick={() => navigate("/loja")} className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-6 rounded-xl text-lg shadow-lg shadow-green-500/30 hover:shadow-xl transition-all group">
                Resgatar Meu Prêmio
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-center text-muted-foreground text-xs mt-3">
                Restam apenas <span className="text-orange font-bold">3 unidades</span> disponíveis
              </p>
            </div>
          </div>
        </div>

        {/* Trust Elements */}
        <div className={`mt-6 flex items-center gap-4 transition-all duration-700 delay-500 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
          </div>
          <span className="text-white/80 text-sm">4.9 de 5 - Mais de 50.000 ganhadores</span>
        </div>
      </main>
    </div>;
};
export default QuizResult;