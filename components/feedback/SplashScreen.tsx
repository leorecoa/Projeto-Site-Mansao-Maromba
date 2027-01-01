import React from "react";

interface SplashScreenProps {
  onAnimationEnd: () => void;
  isFadingOut: boolean;
}

const SplashScreen: React.FC<SplashScreenProps> = ({
  onAnimationEnd,
  isFadingOut,
}) => {
  return (
    <div
      className={`fixed inset-0 z-[999] flex items-center justify-center overflow-hidden ${isFadingOut ? "splash-container splash-fade-out" : "splash-container"}`}
      onAnimationEnd={(e) => {
        if (isFadingOut && e.animationName === "splash-fade-out")
          onAnimationEnd();
      }}
    >
      <div className="relative z-10 flex flex-col items-center gap-8 px-6">
        <img
          src="/favicon.svg"
          alt="MostraLoja Logo"
          className="splash-logo splash-logo-size"
        />
        <div className="w-48 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full splash-progress rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
