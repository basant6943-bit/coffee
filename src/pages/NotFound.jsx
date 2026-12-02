import React, { useState } from 'react';

/**
 * Standalone COFFEE 404 Not Found Component (No Navbar)
 *
 * Ready to drop directly inside your existing Layout route wrapper:
 *   <Route path="*" element={<NotFound />} />
 *
 * Integration with react-router-dom:
 *   1. Import `useNavigate` (or `Link`) from 'react-router-dom'
 *   2. Inside `NotFound`, call `const navigate = useNavigate();`
 *   3. Replace `handleNavigate('/...')` with `navigate('/...')`
 */

/**
 * Cute animated coffee cup SVG with rising steam wisps, heart latte art,
 * periodic eye blink, rosy cheeks, and interactive click bounce/refill.
 */
function CuteCoffeeCup({ isRefilled, isBouncing, onCupClick }) {
  return (
    <button
      type="button"
      onClick={onCupClick}
      aria-label={
        isRefilled
          ? 'Freshly refilled coffee cup — click to spill'
          : 'Empty coffee cup — click to pour a fresh cup'
      }
      title="Click cup to pour or spill!"
      className={`group relative inline-flex flex-col items-center justify-center focus:outline-none cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 ${
        isBouncing ? 'animate-cup-wiggle' : 'animate-cup-bob'
      }`}
    >
      {/* Cheerful sparkle pill when cup is refilled */}
      <span
        className={`pointer-events-none absolute -top-7 px-2.5 py-0.5 rounded-full bg-[#F7D8BE] text-[#2A0E00] text-[10px] font-black uppercase tracking-wider shadow-md transition-all duration-300 ${
          isRefilled
            ? 'opacity-100 -translate-y-1 scale-100'
            : 'opacity-0 translate-y-2 scale-90'
        }`}
      >
        Freshly Brewed! ✨
      </span>

      <svg
        viewBox="0 0 160 160"
        className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 overflow-visible drop-shadow-[0_14px_24px_rgba(24,8,1,0.55)]"
        role="img"
        aria-label="Animated cute coffee cup"
      >
        {/* Rising Steam Wisps */}
        <g
          stroke="#F7D8BE"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        >
          <path
            d="M60 36 C53 25, 67 17, 60 6"
            className="animate-steam-1"
          />
          <path
            d="M88 34 C81 23, 95 15, 88 4"
            className="animate-steam-2"
          />
          <path
            d="M74 30 C69 21, 79 14, 74 5"
            className="animate-steam-3"
          />
        </g>

        {/* Saucer Plate */}
        <ellipse
          cx="74"
          cy="136"
          rx="46"
          ry="9.5"
          fill="#E5C3A6"
        />
        <ellipse
          cx="74"
          cy="135"
          rx="34"
          ry="5.5"
          fill="#C59670"
          opacity="0.45"
        />

        {/* Cup Handle on Right */}
        <path
          d="M109 68 C130 68, 133 102, 108 105"
          fill="none"
          stroke="#F7D8BE"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M109 68 C126 68, 129 99, 108 102"
          fill="none"
          stroke="#DFB898"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Rounded Mug Body (#F7D8BE) */}
        <path
          d="M37 54 H111 V97 C111 118 95 130 74 130 C53 130 37 118 37 97 Z"
          fill="#F7D8BE"
        />

        {/* Subtle Mug Rim Highlight */}
        <ellipse
          cx="74"
          cy="54"
          rx="37"
          ry="12"
          fill="#FFE8D4"
        />

        {/* Dark Roast Coffee Liquid Surface (#2A0E00 / #3A1602) */}
        <ellipse
          cx="74"
          cy="54"
          rx="32"
          ry="9.5"
          fill={isRefilled ? '#4A1D03' : '#2A0E00'}
          className="transition-colors duration-300"
        />

        {/* Tiny Cream Heart Latte Art */}
        <path
          d="M74 58.2 C70.2 54.8 66.8 52.5 69 49.8 C70.7 47.8 73.1 48.9 74 50.6 C74.9 48.9 77.3 47.8 79 49.8 C81.2 52.5 77.8 54.8 74 58.2 Z"
          fill="#F7D8BE"
          className={`transition-transform duration-300 origin-center ${
            isRefilled ? 'scale-110' : 'scale-95 opacity-90'
          }`}
        />

        {/* Rosy Cheeks (#D97B66 / #B92B27 soft tint) */}
        <ellipse
          cx="52"
          cy="91"
          rx="6"
          ry="3.5"
          fill="#D97B66"
          opacity={isRefilled ? '0.9' : '0.65'}
        />
        <ellipse
          cx="96"
          cy="91"
          rx="6"
          ry="3.5"
          fill="#D97B66"
          opacity={isRefilled ? '0.9' : '0.65'}
        />

        {/* Kawaii Blinking Eyes */}
        <g className="animate-eye-blink" style={{ transformOrigin: '74px 82px' }}>
          <circle cx="58" cy="82" r="4.6" fill="#2A0E00" />
          <circle cx="56.5" cy="80.4" r="1.6" fill="#FFFFFF" />
          <circle cx="90" cy="82" r="4.6" fill="#2A0E00" />
          <circle cx="88.5" cy="80.4" r="1.6" fill="#FFFFFF" />
        </g>

        {/* Expressive Mouth: Surprised 'o' when empty, happy smile when refilled */}
        {isRefilled ? (
          <path
            d="M68 91 Q74 98 80 91"
            fill="none"
            stroke="#2A0E00"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ) : (
          <ellipse
            cx="74"
            cy="92"
            rx="4.4"
            ry="5.3"
            fill="none"
            stroke="#2A0E00"
            strokeWidth="3.4"
          />
        )}
      </svg>

      <span className="mt-1.5 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#E5C3A6]/75 group-hover:text-[#F7D8BE] transition-colors">
        {isRefilled ? 'Click to empty cup' : 'Tap cup to refill'}
      </span>
    </button>
  );
}

/**
 * Semi-transparent roasted coffee bean silhouette with central crease line.
 */
function FloatingCoffeeBean({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 44"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <ellipse
        cx="32"
        cy="22"
        rx="26"
        ry="16"
        fill="#F7D8BE"
        fillOpacity="0.16"
      />
      <path
        d="M11 22 C22 15, 42 29, 53 22"
        fill="none"
        stroke="#2A0E00"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

export function NotFound({ onNavigate }) {
  // Interactive state for the cute coffee cup (empty vs. refilled)
  const [isRefilled, setIsRefilled] = useState(false);

  // Short wiggle animation trigger when the user taps the cup
  const [isBouncing, setIsBouncing] = useState(false);

  // Live preview feedback banner when clicking navigation buttons
  const [navigationToast, setNavigationToast] = useState('');

  // Toggle cup state and play bounce/wiggle animation
  const handleCupClick = () => {
    try {
      setIsRefilled((prev) => !prev);
      setIsBouncing(true);
      window.setTimeout(() => {
        setIsBouncing(false);
      }, 550);
    } catch (error) {
      // Safe fallback if timer fails
      setIsBouncing(false);
    }
  };

  // Handles navigation cleanly for both standalone preview and react-router-dom integration
  const handleNavigate = (path, label) => {
    try {
      setNavigationToast(`Redirecting to ${label} (${path})`);
      if (typeof onNavigate === 'function') {
        onNavigate(path);
      }
    } catch (error) {
      setNavigationToast(`Target route: ${path}`);
    }
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-5 sm:px-8 py-12 overflow-hidden select-none font-sans"
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #753A06 0%, #522403 60%, #3A1602 100%)',
      }}
    >
      {/* Embedded Keyframe Animations so Steam, Floating Beans, Bobbing & Blinking work out of the box */}
      <style>{`
        @keyframes floatSlowA {
          0%, 100% { transform: translateY(0px) rotate(-18deg); }
          50% { transform: translateY(-16px) rotate(-8deg); }
        }
        @keyframes floatSlowB {
          0%, 100% { transform: translateY(0px) rotate(24deg); }
          50% { transform: translateY(-20px) rotate(34deg); }
        }
        @keyframes floatSlowC {
          0%, 100% { transform: translateY(0px) rotate(10deg); }
          50% { transform: translateY(-14px) rotate(2deg); }
        }
        @keyframes digitFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes cupBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes cupWiggle {
          0% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.1) rotate(-7deg); }
          50% { transform: scale(1.12) rotate(7deg); }
          75% { transform: scale(1.06) rotate(-4deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        @keyframes steamRise {
          0% {
            opacity: 0;
            transform: translateY(6px) scaleY(0.9);
          }
          45% {
            opacity: 0.85;
          }
          100% {
            opacity: 0;
            transform: translateY(-14px) scaleY(1.08);
          }
        }
        @keyframes eyeBlink {
          0%, 92%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.08); }
        }

        .animate-bean-a { animation: floatSlowA 6.5s ease-in-out infinite; }
        .animate-bean-b { animation: floatSlowB 7.8s ease-in-out infinite; }
        .animate-bean-c { animation: floatSlowC 5.8s ease-in-out infinite; }
        .animate-digit-left { animation: digitFloat 4.2s ease-in-out infinite; }
        .animate-digit-right { animation: digitFloat 4.2s ease-in-out 0.6s infinite; }
        .animate-cup-bob { animation: cupBob 3.6s ease-in-out infinite; }
        .animate-cup-wiggle { animation: cupWiggle 0.55s ease-in-out; }
        .animate-steam-1 { animation: steamRise 2.6s ease-in-out infinite; }
        .animate-steam-2 { animation: steamRise 2.6s ease-in-out 0.85s infinite; }
        .animate-steam-3 { animation: steamRise 2.6s ease-in-out 1.65s infinite; }
        .animate-eye-blink { animation: eyeBlink 4.5s infinite; }
      `}</style>

      {/* Ambient Floating Roasted Coffee Beans in Corners */}
      <FloatingCoffeeBean className="w-12 sm:w-16 absolute top-10 left-[8%] animate-bean-a" />
      <FloatingCoffeeBean className="w-10 sm:w-14 absolute top-16 right-[10%] animate-bean-b" />
      <FloatingCoffeeBean className="w-9 sm:w-12 absolute top-[44%] left-[6%] animate-bean-c hidden sm:block" />
      <FloatingCoffeeBean className="w-12 sm:w-16 absolute bottom-14 left-[11%] animate-bean-b" />
      <FloatingCoffeeBean className="w-11 sm:w-15 absolute bottom-16 right-[9%] animate-bean-a" />
      <FloatingCoffeeBean className="w-9 sm:w-12 absolute top-[48%] right-[7%] animate-bean-c hidden sm:block" />

      {/* Centered 404 Hero Content */}
      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center">
        {/* Centerpiece: Rounded "4" + Animated Kawaii Coffee Cup + Rounded "4" */}
        <div className="flex items-center justify-center gap-3 sm:gap-6 md:gap-8 mb-6">
          <span
            aria-hidden="true"
            className="animate-digit-left text-7xl sm:text-8xl md:text-[112px] font-black leading-none tracking-[-0.04em] text-[#F7D8BE] drop-shadow-[0_10px_20px_rgba(24,8,1,0.45)]"
            style={{
              fontFamily:
                "'Nunito', 'Fredoka', 'Arial Rounded MT Bold', ui-rounded, sans-serif",
            }}
          >
            4
          </span>

          <CuteCoffeeCup
            isRefilled={isRefilled}
            isBouncing={isBouncing}
            onCupClick={handleCupClick}
          />

          <span
            aria-hidden="true"
            className="animate-digit-right text-7xl sm:text-8xl md:text-[112px] font-black leading-none tracking-[-0.04em] text-[#F7D8BE] drop-shadow-[0_10px_20px_rgba(24,8,1,0.45)]"
            style={{
              fontFamily:
                "'Nunito', 'Fredoka', 'Arial Rounded MT Bold', ui-rounded, sans-serif",
            }}
          >
            4
          </span>
        </div>

        {/* Status Pill Badge */}
        <div className="inline-flex items-center justify-center rounded-full bg-[#3A1602]/70 border border-[#F7D8BE]/20 px-4 py-1.5 mb-5 shadow-inner backdrop-blur-xs">
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-[#F7D8BE]">
            ERROR 404 • BREW NOT FOUND
          </span>
        </div>

        {/* Main Extra-Bold Heading */}
        <h1
          id="not-found-heading"
          className="text-3xl sm:text-5xl md:text-[54px] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#F7D8BE] drop-shadow-[0_4px_14px_rgba(24,8,1,0.4)]"
        >
          {isRefilled
            ? 'Fresh cup poured! Still lost?'
            : 'Oops! This cup is empty.'}
        </h1>

        {/* Warm Light Tan Subtitle */}
        <p className="mt-3.5 sm:mt-4 max-w-md text-sm sm:text-base md:text-[17px] font-medium text-[#E5C3A6] leading-relaxed">
          Looks like the page you are brewing for has been spilled or
          doesn&apos;t exist.
        </p>

        {/* Primary & Secondary Action Buttons */}
        <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => handleNavigate('/', 'Home')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#F7D8BE] hover:bg-[#FFE6D0] text-[#2A0E00] font-black text-xs sm:text-sm uppercase tracking-[0.08em] shadow-[0_10px_25px_rgba(24,8,1,0.45)] hover:shadow-[0_14px_30px_rgba(247,216,190,0.28)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            BACK TO HOME
          </button>

          <button
            type="button"
            onClick={() => handleNavigate('/Drinks', 'Drinks')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#3A1602]/55 hover:bg-[#3A1602]/85 text-[#F7D8BE] border border-[#F7D8BE]/35 hover:border-[#F7D8BE]/70 font-extrabold text-xs sm:text-sm uppercase tracking-[0.08em] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            EXPLORE DRINKS
          </button>
        </div>

        {/* Interactive Preview Route Feedback */}
        {navigationToast && (
          <div
            role="status"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2A0E00]/80 border border-[#F7D8BE]/25 px-4 py-1.5 text-xs font-bold tracking-wide text-[#F7D8BE] shadow-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#F7D8BE] animate-ping" />
            <span>{navigationToast}</span>
          </div>
        )}
      </div>
    </section>
  );
}

export default function App() {
  return <NotFound />;
}