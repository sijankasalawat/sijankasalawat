import React from "react";

type FireflyProps = {
  delay: number;
  duration: number;
  size: number;
  left: string;
  top: string;
};

const Firefly: React.FC<FireflyProps> = ({ delay, duration, size, left, top }) => {
  return (
    <div
      className="absolute rounded-full opacity-70"
      style={{
        left,
        top,
        width: `${size}px`,
        height: `${size}px`,
        background:
          "radial-gradient(circle, #4EA8DE 0%, rgba(78, 168, 222, 0.4) 50%, transparent 100%)",
        boxShadow: `0 0 ${size * 3}px rgba(78, 168, 222, 0.7)`,
        animation: `float ${duration}s infinite linear`,
        animationDelay: `${delay}s`,
      }}
    />
  );
};

const FireflyAnimation: React.FC = () => {
  // Generate random fireflies
  const fireflies = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: Math.random() * 10,
    duration: 8 + Math.random() * 6,
    size: 3 + Math.random() * 4,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <style>{`
        @keyframes float {
          0% {
            transform: translateY(100vh) translateX(0px) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(90vh) translateX(10px) scale(1);
          }
          20% {
            transform: translateY(80vh) translateX(-10px) scale(1);
          }
          30% {
            transform: translateY(70vh) translateX(20px) scale(1);
          }
          40% {
            transform: translateY(60vh) translateX(-5px) scale(1);
          }
          50% {
            transform: translateY(50vh) translateX(15px) scale(1);
          }
          60% {
            transform: translateY(40vh) translateX(-20px) scale(1);
          }
          70% {
            transform: translateY(30vh) translateX(10px) scale(1);
          }
          80% {
            transform: translateY(20vh) translateX(-15px) scale(1);
          }
          90% {
            opacity: 1;
            transform: translateY(10vh) translateX(5px) scale(1);
          }
          100% {
            transform: translateY(-10vh) translateX(0px) scale(0);
            opacity: 0;
          }
        }
      `}</style>

      {fireflies.map((f) => (
        <Firefly key={f.id} {...f} />
      ))}
    </div>
  );
};

export default FireflyAnimation;
