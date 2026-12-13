import { useEffect, useRef } from 'react';

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationFrameId = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();

    const nodes: ParticleNode[] = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    }));

    const renderFrame = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((node, index) => {
        if (!reducedMotionQuery.matches) {
          node.x += node.vx;
          node.y += node.vy;
        }

        if (node.x < 0) node.x = canvas.width;
        if (node.x > canvas.width) node.x = 0;
        if (node.y < 0) node.y = canvas.height;
        if (node.y > canvas.height) node.y = 0;

        context.beginPath();
        context.arc(node.x, node.y, 1.35, 0, Math.PI * 2);
        context.fillStyle = 'rgba(147, 143, 250, 0.27)';
        context.fill();

        for (let nextIndex = index + 1; nextIndex < nodes.length; nextIndex += 1) {
          const otherNode = nodes[nextIndex];
          const distance = Math.hypot(node.x - otherNode.x, node.y - otherNode.y);
          if (distance < 150) {
            context.beginPath();
            context.moveTo(node.x, node.y);
            context.lineTo(otherNode.x, otherNode.y);
            context.strokeStyle = `rgba(129, 140, 248, ${0.12 * (1 - distance / 150)})`;
            context.lineWidth = 1;
            context.stroke();
          }
        }
      });

      if (!reducedMotionQuery.matches) {
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    const refresh = () => {
      cancelAnimationFrame(animationFrameId);
      resizeCanvas();
      renderFrame();
    };

    window.addEventListener('resize', refresh);
    reducedMotionQuery.addEventListener('change', refresh);
    renderFrame();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', refresh);
      reducedMotionQuery.removeEventListener('change', refresh);
    };
  }, []);

  return (
    <canvas
      aria-hidden="true"
      ref={canvasRef}
      className="fixed inset-0 h-full w-full pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse at 71% 34%, #17132c 0%, #0a0c18 48%, #080a13 76%)',
      }}
    />
  );
}
