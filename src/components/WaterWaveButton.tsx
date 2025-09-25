import React, { ReactNode } from "react";

interface WaterWaveButtonProps {
  children: ReactNode;
}

const WaterWaveButton: React.FC<WaterWaveButtonProps> = ({ children }) => {
  return (
   <button className="relative text-xl overflow-hidden bg-white border border-accent-green text-[#14161A] px-8 py-4 rounded-full font-large  flex items-center gap-2 mx-auto group">
  <span className="relative z-20">Start Your Project</span>

  <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none z-10">
    {/* Wave */}
    <svg
      className="absolute w-[200%] h-full -translate-x-full animate-wave-slow"
      viewBox="0 0 1200 60"
      preserveAspectRatio="none"
    >
      <path
        d="M0,25 C180,45 420,5 600,25 C780,45 1020,5 1200,25 L1200,60 L0,60 Z"
        fill="#4CC45F" // wave color
      />
    </svg>
  </div>
</button>

  );
};

export default WaterWaveButton;

