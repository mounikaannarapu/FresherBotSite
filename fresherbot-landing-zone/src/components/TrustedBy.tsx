import React, { useEffect, useRef, useState } from "react";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Apple",
  "Facebook",
  "Tesla",
  "Intel",
  "IBM",
  "Netflix",
  "Salesforce",
];

const colleges = [
  "IIT Bombay",
  "MIT",
  "Stanford",
  "Harvard",
  "Oxford",
  "Cambridge",
  "Caltech",
  "ETH Zurich",
  "Tsinghua",
  "Imperial College",
];

const TrustedBy = () => {
  const wheelRef = useRef<HTMLCanvasElement>(null);
  const [isDark, setIsDark] = useState(false);

  // Detect theme (light/dark)
  useEffect(() => {
    const updateTheme = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  // Draw rotating companies wheel on canvas
  useEffect(() => {
    const canvas = wheelRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = 460;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = 170;

    let frameId: number;

    function draw() {
      ctx.clearRect(0, 0, size, size);

      // Center circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, 90, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? "#7C3AED" : "#C4B5FD";
      ctx.shadowColor = isDark ? "#A78BFA" : "#7C3AED";
      ctx.shadowBlur = 30;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Center label
      ctx.fillStyle = isDark ? "#FAFAFA" : "#312E81";
      ctx.font = "bold 28px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Companies", centerX, centerY);

      const time = Date.now() * 0.00007;

      companies.forEach((company, i) => {
        const angle = (2 * Math.PI * i) / companies.length + time;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        const hue = (i * 36) % 360;
        const glowColor = `hsl(${hue}, 70%, 60%)`;

        const grad = ctx.createRadialGradient(x, y, 15, x, y, 40);
        grad.addColorStop(0, glowColor);
        grad.addColorStop(1, isDark ? "#00000088" : "#FFFFFF88");

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 20;
        ctx.arc(x, y, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // ✅ Adaptive text color based on theme
        ctx.fillStyle = isDark ? "#FFFFFF" : "#111827";
        ctx.font = "bold 16px 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(company, x, y);
      });

      frameId = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(frameId);
  }, [isDark]);

  return (
    <section
      className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-700 select-none"
      aria-label="Trusted by companies and colleges"
    >
      <div className="max-w-7xl mx-auto px-8 mb-12 text-center">
        <h2 className="text-5xl font-extrabold text-purple-600 dark:text-purple-400 mb-3">
          Trusted By The Best
        </h2>
        <p className="text-lg max-w-3xl mx-auto text-gray-700 dark:text-gray-300">
          FresherBot connects the brightest companies and top colleges to empower your future.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-24 max-w-7xl mx-auto px-8">
        {/* Left side: Companies wheel */}
        <div
          className="w-[460px] h-[460px] flex justify-center drop-shadow-2xl rounded-full"
          aria-label="Companies rotating wheel"
        >
          <canvas ref={wheelRef} />
        </div>

        {/* Right side: Colleges glowing orbit layout */}
        <div
          className="relative w-[360px] h-[460px] flex items-center justify-center"
          aria-label="Top colleges glowing layout"
        >
          {colleges.map((college, i) => {
            const total = colleges.length;
            const angle = (360 / total) * i - 90;
            const radius = 150;
            const rad = (angle * Math.PI) / 180;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;

            const hue = (i * 36) % 360;
            const glowColor = `hsl(${hue}, 70%, 60%)`;

            return (
              <div
                key={college}
                style={{
                  position: "absolute",
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: "translate(-50%, -50%)",
                  animation: `popIn 0.6s ease ${(i * 0.1).toFixed(2)}s both`,
                }}
                className="group"
              >
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: `radial-gradient(circle, ${glowColor}, transparent 70%)`,
                    boxShadow: `0 0 12px ${glowColor}`,
                  }}
                >
                  <span
                    className={`text-sm font-bold text-center px-2 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                    style={{
                      textShadow: `0 0 4px rgba(255,255,255,0.5)`,
                    }}
                  >
                    {college}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Center label */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            bg-purple-600 dark:bg-purple-400 text-white dark:text-gray-900 rounded-full px-6 py-2
            font-extrabold select-none shadow-lg"
            style={{ boxShadow: "0 0 15px 5px rgba(123, 63, 228, 0.7)" }}
          >
            Top Colleges
          </div>

          {/* Orbit ring */}
          <div className="absolute w-[320px] h-[320px] rounded-full border-2 border-purple-300 dark:border-purple-600 opacity-40"></div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes popIn {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }
      `}</style>
    </section>
  );
};

export default TrustedBy;
