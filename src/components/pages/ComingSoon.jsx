import { useNavigate } from "react-router-dom";

export default function ComingSoon({ title = "Coming Soon", subtitle = "We're working hard to bring this feature to you." }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center px-4 min-h-[80vh] text-center">
      {/* Animated circles */}
      <div className="relative mb-10">
        <div className="flex justify-center items-center bg-[#08395D]/10 rounded-full w-32 h-32">
          <div className="flex justify-center items-center bg-[#08395D]/20 rounded-full w-20 h-20">
            <div className="flex justify-center items-center bg-[#08395D] rounded-full w-12 h-12 animate-pulse">
              <svg className="w-6 h-6 text-[#CEDC36]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <h1 className="mb-4 font-bold text-[#08395D] text-4xl md:text-5xl">
        {title}
      </h1>

      <div className="bg-[#CEDC36] mx-auto mb-6 rounded-full w-16 h-1" />

      <p className="mb-10 max-w-md text-gray-500 text-lg">
        {subtitle}
      </p>

      {/* Dots animation */}
      <div className="flex gap-2 mb-10">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="bg-[#08395D] rounded-full w-3 h-3"
            style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
          />
        ))}
      </div>

      <button
        onClick={() => navigate("/")}
        className="bg-[#08395D] hover:bg-[#CEDC36] px-8 py-3 rounded-full font-semibold text-white hover:text-[#08395D] transition-all duration-300"
      >
        ← Back to Home
      </button>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-10px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
