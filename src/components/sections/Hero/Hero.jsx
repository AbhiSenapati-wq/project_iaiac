import { useEffect, useRef } from "react";

export default function Hero({ onOpenEnquiry }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const nodes = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 2,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      pulse: Math.random() * Math.PI * 2,
    }));

    let frame;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections with primary color
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(74,21,128,${1 - dist / 140})`; // primary-500 (#4A1580)
            ctx.lineWidth = 0.8;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach(n => {
        n.pulse += 0.04;
        const glow = Math.sin(n.pulse) * 2;
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r + glow + 6);
        grad.addColorStop(0, "rgba(74,21,128,0.9)"); // primary-500 (#4A1580)
        grad.addColorStop(1, "rgba(163,127,191,0)"); // primary-300
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + glow + 6, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + glow, 0, Math.PI * 2);
        ctx.fillStyle = "#4A1580"; // primary-500 (Midnight Plum)
        ctx.fill();

        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });

      // Floating AI text labels
      ctx.font = "bold 11px monospace";
      ctx.fillStyle = "rgba(74,21,128,0.35)"; // primary-500 with opacity
      const labels = ["NEURAL NET","DEEP LEARN","TRAINING...","INFERENCE","OPTIMIZING","BATCH:256","EPOCH 42","ACCURACY:97%","LOSS:0.001"];
      labels.forEach((txt, i) => {
        const t = Date.now() / 1000;
        const x = 20 + (i % 3) * (canvas.width / 3);
        const y = 30 + Math.floor(i / 3) * (canvas.height / 3) + Math.sin(t + i) * 8;
        ctx.fillText(txt, x, y);
      });

      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="relative flex items-center bg-background-light min-h-screen overflow-hidden">
      {/* LEFT – Text Content */}
      <div className="z-10 relative flex flex-col flex-1 items-center px-12 lg:px-20 text-center">
        <p className="mb-5 font-bold text-accent-500 text-xs uppercase tracking-widest">
          Best AI Innovation Institute in India
        </p>
        <h1 className="mb-6 font-extrabold text-text-primary text-5xl lg:text-6xl leading-tight">
          Launch Your Career in<br />
          <span className="text-primary-500">AI & Artificial General Intelligence</span>
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-text-secondary text-lg leading-relaxed">
          Empowering the next generation of AI innovators through world-class education in Machine Learning, Data Science, Robotics, and Software Development.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button
            onClick={onOpenEnquiry}
            className="bg-primary-500 hover:bg-primary-700 shadow-lg hover:shadow-xl px-9 py-3.5 border-none rounded-full font-bold text-white text-base transition-all duration-200 cursor-pointer"
          >
            Explore Programs →
          </button>
          <button
            className="bg-transparent hover:bg-primary-50 px-9 py-3.5 border border-primary-300 rounded-full font-semibold text-primary-700 text-base transition-all duration-200 cursor-pointer"
          >
            Watch Demo
          </button>
        </div>
      </div>

      {/* RIGHT – Animated Neural Network Canvas */}
      <div className="relative flex flex-1 justify-center items-center h-screen">
        {/* Glow bg */}
        <div className="top-1/2 left-1/2 absolute bg-gradient-to-r from-primary-100/40 to-primary-200/40 rounded-full w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2" />
        <canvas ref={canvasRef} className="block w-full h-screen" />
      </div>
    </section>
  );
}