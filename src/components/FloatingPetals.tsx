import React, { useEffect, useRef, useState } from 'react';

interface PetalParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  tiltAngle: number;
  tiltSpeed: number;
  colorType: 'rose' | 'marigold' | 'jasmine' | 'goldSparkle';
  opacity: number;
}

export const FloatingPetals: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isEnabled, setIsEnabled] = useState(true);

  useEffect(() => {
    if (!isEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Create 35 delicate, organic petals
    const petalCount = window.innerWidth < 768 ? 20 : 36;
    const petals: PetalParticle[] = [];

    const colorTypes: PetalParticle['colorType'][] = [
      'rose',
      'rose',
      'marigold',
      'marigold',
      'jasmine',
      'goldSparkle',
    ];

    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        size: Math.random() * 12 + 10, // 10px to 22px
        speedY: Math.random() * 1.2 + 0.8,
        speedX: Math.sin(i) * 0.8,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        tiltAngle: Math.random() * Math.PI,
        tiltSpeed: Math.random() * 0.03 + 0.015,
        colorType: colorTypes[Math.floor(Math.random() * colorTypes.length)],
        opacity: Math.random() * 0.35 + 0.55,
      });
    }

    const drawPetal = (p: PetalParticle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(Math.cos(p.tiltAngle), 1);
      ctx.globalAlpha = p.opacity;

      if (p.colorType === 'rose') {
        // Deep auspicious velvet rose petal
        const grad = ctx.createLinearGradient(-p.size / 2, -p.size, p.size / 2, p.size);
        grad.addColorStop(0, '#B81D33');
        grad.addColorStop(0.5, '#8B1021');
        grad.addColorStop(1, '#4E0713');
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.6, p.size * 0.8, p.size * 0.6, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.6, -p.size * 0.8, -p.size * 0.6, 0, -p.size);
        ctx.fill();
      } else if (p.colorType === 'marigold') {
        // Glowing festive turmeric/marigold blossom petal
        const grad = ctx.createLinearGradient(-p.size / 2, -p.size, p.size / 2, p.size);
        grad.addColorStop(0, '#FBBF24');
        grad.addColorStop(0.6, '#F59E0B');
        grad.addColorStop(1, '#D97706');
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.9);
        ctx.bezierCurveTo(p.size * 0.7, -p.size * 0.5, p.size * 0.7, p.size * 0.7, 0, p.size * 0.9);
        ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.7, -p.size * 0.7, -p.size * 0.5, 0, -p.size * 0.9);
        ctx.fill();
      } else if (p.colorType === 'jasmine') {
        // Sacred ivory jasmine petal
        const grad = ctx.createLinearGradient(-p.size / 2, -p.size, p.size / 2, p.size);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.7, '#FEF3C7');
        grad.addColorStop(1, '#FDE68A');
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.35, p.size * 0.75, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Subtle gold sparkle dust
        ctx.fillStyle = '#D4AF37';
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.18, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    let tick = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 0.015;

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speedY;
        p.x += Math.sin(tick + i) * 0.7 + p.speedX * 0.3;
        p.rotation += p.rotationSpeed;
        p.tiltAngle += p.tiltSpeed;

        // Reset when falling past screen bottom
        if (p.y > height + 30) {
          p.y = -30;
          p.x = Math.random() * width;
        }

        drawPetal(p);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isEnabled]);

  if (!isEnabled) {
    return (
      <button
        onClick={() => setIsEnabled(true)}
        className="fixed bottom-6 left-6 z-40 bg-[#380A12]/90 hover:bg-[#4E0713] text-gold-300 text-xs px-3.5 py-2 rounded-full shadow-xl border border-gold-400/40 backdrop-blur-md transition-all font-cinzel tracking-wider flex items-center gap-1.5"
        title="Resume Petal Shower"
      >
        <span>🌸</span>
        <span className="hidden sm:inline">Show Petals</span>
      </button>
    );
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-30"
        style={{ width: '100vw', height: '100vh' }}
        aria-hidden="true"
      />
      <button
        onClick={() => setIsEnabled(false)}
        className="fixed bottom-6 left-6 z-40 bg-[#2D050B]/85 hover:bg-[#4E0713] text-gold-300/90 hover:text-gold-200 text-xs px-3.5 py-1.5 rounded-full shadow-lg border border-gold-500/30 backdrop-blur-md transition-all font-cinzel tracking-wider flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        title="Pause Petal Shower"
      >
        <span>🌸</span>
        <span className="hidden sm:inline">Petals On</span>
      </button>
    </>
  );
};
