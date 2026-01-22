import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Roleta = () => {
  const navigate = useNavigate();
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef<HTMLDivElement>(null);

  // Segments: Each segment is 45 degrees (360/8)
  const segments = [
    { text: "XIAOMI", subtext2: "GRÁTIS", color: "#F5A623", textColor: "#FFFFFF" },
    { text: "75%", subtext: "DE DESCONTO", color: "#9B59B6", textColor: "#FFFFFF" },
    { text: "50%", subtext: "DE DESCONTO", color: "#E74C3C", textColor: "#FFFFFF" },
    { text: "TENTE OUTRA VEZ", color: "#27AE60", textColor: "#FFFFFF", isRetry: true },
    { text: "25%", subtext: "DE DESCONTO", color: "#3498DB", textColor: "#FFFFFF" },
    { text: "TENTE OUTRA VEZ", color: "#E91E63", textColor: "#FFFFFF", isRetry: true },
    { text: "5%", subtext: "DE DESCONTO", color: "#00BCD4", textColor: "#FFFFFF" },
    { text: "TENTE OUTRA VEZ", color: "#FF9800", textColor: "#FFFFFF", isRetry: true },
  ];

  const handleSpin = () => {
    if (isSpinning || hasSpun) return;

    setIsSpinning(true);

    // Always land on "GANHOU PRÊMIO" (segment 0, at the top)
    // Segment 0 is at 0 degrees, pointer is at top
    // We need to spin multiple times + land on segment 0
    const spins = 5; // Number of full rotations
    const targetSegment = 0; // "GANHOU PRÊMIO"
    const segmentAngle = 360 / 8; // 45 degrees per segment
    // To land on segment 0 with pointer at top, we calculate the final angle
    const targetAngle = 360 - (targetSegment * segmentAngle + segmentAngle / 2);
    const totalRotation = spins * 360 + targetAngle;

    setRotation(totalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setHasSpun(true);
      
      // Navigate to quiz after winning
      setTimeout(() => {
        navigate("/quiz");
      }, 1500);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-8">
      {/* Title */}
      <h1 className="text-xl md:text-2xl text-gray-800 text-center mb-6">
        Gire a <span className="font-bold">Roleta</span> para ganhar o seu{" "}
        <span className="font-bold">presente Xiaomi</span>!
      </h1>

      {/* Roulette Container */}
      <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px]">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-yellow-500 to-yellow-600 p-2">
          <div className="w-full h-full rounded-full bg-gray-900 p-2">
            {/* Wheel */}
            <div
              ref={wheelRef}
              className="w-full h-full rounded-full relative overflow-hidden transition-transform duration-[5000ms] ease-out"
              style={{
                transform: `rotate(${rotation}deg)`,
                transitionTimingFunction: "cubic-bezier(0.17, 0.67, 0.12, 0.99)",
              }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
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
                  
                  // Text positioning
                  const midAngle = startAngle + angle / 2;
                  const midRad = (midAngle * Math.PI) / 180;
                  const textRadius = 32;
                  const textX = 50 + textRadius * Math.cos(midRad);
                  const textY = 50 + textRadius * Math.sin(midRad);
                  
                  return (
                    <g key={index}>
                      <path d={pathData} fill={segment.color} />
                      <g transform={`translate(${textX}, ${textY}) rotate(${midAngle + 90})`}>
                        {segment.isRetry ? (
                          <>
                            <text
                              textAnchor="middle"
                              fill={segment.textColor}
                              fontSize="4"
                              fontWeight="bold"
                              dy="-2"
                            >
                              TENTE
                            </text>
                            <text
                              textAnchor="middle"
                              fill={segment.textColor}
                              fontSize="4"
                              fontWeight="bold"
                              dy="2"
                            >
                              OUTRA
                            </text>
                            <text
                              textAnchor="middle"
                              fill={segment.textColor}
                              fontSize="4"
                              fontWeight="bold"
                              dy="6"
                            >
                              VEZ
                            </text>
                          </>
                        ) : segment.subtext ? (
                          <>
                            <text
                              textAnchor="middle"
                              fill={segment.textColor}
                              fontSize="8"
                              fontWeight="bold"
                              dy="-1"
                            >
                              {segment.text}
                            </text>
                            <text
                              textAnchor="middle"
                              fill={segment.textColor}
                              fontSize="3"
                              fontWeight="bold"
                              dy="4"
                            >
                              {segment.subtext}
                            </text>
                          </>
                        ) : segment.subtext2 ? (
                          <>
                            <text
                              textAnchor="middle"
                              fill={segment.textColor}
                              fontSize="5"
                              fontWeight="bold"
                              dy="-1"
                            >
                              {segment.text}
                            </text>
                            <text
                              textAnchor="middle"
                              fill={segment.textColor}
                              fontSize="5"
                              fontWeight="bold"
                              dy="5"
                            >
                              {segment.subtext2}
                            </text>
                          </>
                        ) : null}
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Center button */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-b from-yellow-100 to-yellow-300 border-4 border-yellow-500 flex items-center justify-center shadow-lg z-10">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-b from-yellow-600 to-yellow-800 flex items-center justify-center">
            <span className="text-white font-bold text-xs md:text-sm">GIRE</span>
          </div>
        </div>

        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
          <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[25px] border-t-white drop-shadow-lg" />
        </div>
      </div>

      {/* Spin Button */}
      <button
        onClick={handleSpin}
        disabled={isSpinning || hasSpun}
        className={`mt-8 px-12 py-4 text-lg font-bold text-white rounded-full transition-all shadow-lg ${
          isSpinning || hasSpun
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-500 hover:bg-green-600 active:scale-95"
        }`}
      >
        {isSpinning ? "GIRANDO..." : hasSpun ? "VOCÊ GANHOU!" : "APERTE AQUI PARA GIRAR"}
      </button>
    </div>
  );
};

export default Roleta;
