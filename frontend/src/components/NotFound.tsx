import { useState, useEffect } from "react";

export default function NotFound() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: any) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center relative overflow-hidden select-none">

      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#e2e2e2 1px, transparent 1px), linear-gradient(90deg, #e2e2e2 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
          transition: "transform 0.1s ease-out",
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            width: "600px",
            height: "600px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(99,59,229,0.12) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* Floating noise dots */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-purple-500 opacity-20"
          style={{
            width: `${4 + (i % 4) * 3}px`,
            height: `${4 + (i % 4) * 3}px`,
            left: `${8 + i * 8}%`,
            top: `${15 + ((i * 37) % 70)}%`,
            animation: `float-${i % 3} ${4 + (i % 3)}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
            transform: `translate(${mousePos.x * (0.2 + i * 0.05)}px, ${mousePos.y * (0.1 + i * 0.04)}px)`,
            transition: "transform 0.15s ease-out",
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-6">

        {/* 404 giant numeral */}
        <div className="relative inline-block mb-2">
          <span
            className="block font-black text-[clamp(120px,22vw,220px)] leading-none tracking-tighter"
            style={{
              fontFamily: "'Georgia', serif",
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(139,92,246,0.5)",
              letterSpacing: "-0.04em",
              transform: `translate(${mousePos.x * 0.08}px, ${mousePos.y * 0.05}px)`,
              transition: "transform 0.1s ease-out",
            }}
          >
            404
          </span>

          {/* Glitch layers */}
          {glitchActive && (
            <>
              <span
                className="absolute inset-0 block font-black text-[clamp(120px,22vw,220px)] leading-none tracking-tighter"
                style={{
                  fontFamily: "'Georgia', serif",
                  color: "transparent",
                  WebkitTextStroke: "1.5px rgba(239,68,68,0.7)",
                  letterSpacing: "-0.04em",
                  clipPath: "inset(30% 0 50% 0)",
                  transform: "translate(-4px, 0)",
                }}
              >
                404
              </span>
              <span
                className="absolute inset-0 block font-black text-[clamp(120px,22vw,220px)] leading-none tracking-tighter"
                style={{
                  fontFamily: "'Georgia', serif",
                  color: "transparent",
                  WebkitTextStroke: "1.5px rgba(34,211,238,0.7)",
                  letterSpacing: "-0.04em",
                  clipPath: "inset(60% 0 10% 0)",
                  transform: "translate(4px, 0)",
                }}
              >
                404
              </span>
            </>
          )}
        </div>

        {/* Divider line */}
        <div className="flex items-center gap-4 justify-center mb-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-500/60" />
          <span className="text-purple-400/70 text-xs tracking-[0.3em] uppercase font-mono">
            page not found
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-500/60" />
        </div>

        {/* Message */}
        <p className="text-zinc-400 text-lg max-w-md mx-auto mb-10 leading-relaxed font-light">
          The page you're looking for has drifted into the void. It may have
          moved, been deleted, or never existed at all.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => (window.location.href = "/")}
            className="group relative px-8 py-3 rounded-full font-medium text-sm text-white overflow-hidden transition-all duration-300 hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
              boxShadow: "0 0 20px rgba(124,58,237,0.35)",
            }}
          >
            <span className="relative z-10 flex items-center gap-2 justify-center">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
                <path d="M9 21V12h6v9" />
              </svg>
              Go home
            </span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(135deg, #6d28d9 0%, #4338ca 100%)" }} />
          </button>

          <button
            onClick={() => window.history.back()}
            className="px-8 py-3 rounded-full font-medium text-sm text-zinc-300 border border-zinc-700/60 hover:border-purple-500/50 hover:text-white transition-all duration-300 hover:scale-105 hover:bg-zinc-800/40"
          >
            <span className="flex items-center gap-2 justify-center">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              Go back
            </span>
          </button>
        </div>

        {/* Error code badge */}
        <div className="mt-12 inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-800">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <code className="text-zinc-500 text-xs font-mono">
            ERR_PAGE_NOT_FOUND · HTTP 404
          </code>
        </div>
      </div>

      <style>{`
        @keyframes float-0 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes float-1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
        @keyframes float-2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
}