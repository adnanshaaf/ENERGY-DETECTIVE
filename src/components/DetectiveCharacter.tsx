import React from 'react';

interface DetectiveCharacterProps {
  pose?: 'wave' | 'investigate' | 'celebrate' | 'think';
  className?: string;
}

export const DetectiveCharacter: React.FC<DetectiveCharacterProps> = ({
  pose = 'wave',
  className = 'w-32 h-36',
}) => {
  return (
    <svg
      viewBox="0 0 180 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Karakter Detektif Cilik Sains"
    >
      <defs>
        <linearGradient id="coatGrad" x1="40" y1="95" x2="140" y2="175" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FACC15" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="hatGrad" x1="45" y1="18" x2="135" y2="65" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EF4444" />
          <stop offset="1" stopColor="#DC2626" />
        </linearGradient>
        <linearGradient id="lensGrad" x1="122" y1="78" x2="156" y2="112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#BAE6FD" stopOpacity="0.9" />
          <stop offset="1" stopColor="#38BDF8" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      <ellipse cx="90" cy="186" rx="44" ry="8" fill="#0F172A" fillOpacity="0.16" />

      {/* Shoes */}
      <rect x="64" y="166" width="20" height="16" rx="8" fill="#78350F" stroke="#0F172A" strokeWidth="2" />
      <rect x="96" y="166" width="20" height="16" rx="8" fill="#78350F" stroke="#0F172A" strokeWidth="2" />
      {/* Blue Adventure Overalls / Trousers */}
      <rect x="67" y="146" width="16" height="24" rx="4" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
      <rect x="97" y="146" width="16" height="24" rx="4" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />

      {/* Adventure Coat */}
      <path
        d="M54 102C54 91 63 85 75 85H105C117 85 126 91 126 102L134 152C134 156 130 159 125 159H55C50 159 46 156 46 152L54 102Z"
        fill="url(#coatGrad)"
        stroke="#0F172A"
        strokeWidth="2.5"
      />
      <path d="M74 85L90 108L106 85H74Z" fill="#FFFFFF" />
      <path d="M87 95H93L95 118L90 124L85 118L87 95Z" fill="#0284C7" />
      <rect x="52" y="128" width="76" height="9" rx="4" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
      <rect x="83" y="126" width="14" height="13" rx="3" fill="#FEF08A" stroke="#0F172A" strokeWidth="2" />
      <circle cx="109" cy="112" r="7.5" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M110 108L107 112H110L109 116L112 112H109L110 108Z" fill="#FEF08A" />

      {/* Left Arm */}
      {pose === 'celebrate' ? (
        <path d="M56 98C42 86 34 72 36 58" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" />
      ) : pose === 'wave' ? (
        <path d="M56 100C40 94 30 82 32 68" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" />
      ) : (
        <path d="M56 100C46 112 44 126 48 136" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" />
      )}
      <circle
        cx={pose === 'celebrate' ? 36 : pose === 'wave' ? 32 : 49}
        cy={pose === 'celebrate' ? 56 : pose === 'wave' ? 66 : 138}
        r="8.5"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="2"
      />

      {/* Right Arm */}
      {pose === 'investigate' ? (
        <>
          <path d="M124 100C134 94 140 88 138 80" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" />
          <circle cx="137" cy="79" r="8.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        </>
      ) : (
        <>
          <path d="M124 100C136 108 142 118 140 128" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" />
          <circle cx="140" cy="129" r="8.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        </>
      )}

      {/* Head */}
      <circle cx="53" cy="64" r="8" fill="#FDBA74" stroke="#0F172A" strokeWidth="2" />
      <circle cx="127" cy="64" r="8" fill="#FDBA74" stroke="#0F172A" strokeWidth="2" />
      <rect x="55" y="34" width="70" height="56" rx="28" fill="#FED7AA" stroke="#0F172A" strokeWidth="2.5" />

      <path
        d="M55 52C55 37 68 30 90 30C112 30 125 37 125 52C116 44 105 42 90 42C75 42 64 44 55 52Z"
        fill="#451A03"
      />

      <ellipse cx="75" cy="60" rx="5" ry="6" fill="#0F172A" />
      <ellipse cx="105" cy="60" rx="5" ry="6" fill="#0F172A" />
      <circle cx="77" cy="58" r="1.8" fill="#FFFFFF" />
      <circle cx="107" cy="58" r="1.8" fill="#FFFFFF" />

      <ellipse cx="66" cy="69" rx="5" ry="3" fill="#FB7185" fillOpacity="0.45" />
      <ellipse cx="114" cy="69" rx="5" ry="3" fill="#FB7185" fillOpacity="0.45" />

      {pose === 'think' ? (
        <path d="M84 74Q90 72 96 75" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path d="M80 72Q90 81 100 72" stroke="#7C2D12" strokeWidth="3" strokeLinecap="round" />
      )}

      {/* Mario-Adventure Red Detective Cap with Lightning Emblem */}
      <path d="M52 44C52 24 68 15 90 15C112 15 128 24 128 44H52Z" fill="url(#hatGrad)" stroke="#0F172A" strokeWidth="2.5" />
      <rect x="46" y="40" width="88" height="9" rx="4.5" fill="#B91C1C" stroke="#0F172A" strokeWidth="2" />
      <circle cx="90" cy="29" r="9" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <path d="M91 23L86 30H90L89 35L94 28H90L91 23Z" fill="#F59E0B" />

      {/* Magnifying Glass */}
      <g transform={pose === 'investigate' ? 'translate(-6, -24)' : 'translate(0, 0)'}>
        <line x1="141" y1="126" x2="146" y2="108" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
        <circle cx="150" cy="94" r="17" fill="url(#lensGrad)" stroke="#0F172A" strokeWidth="3.5" />
        <path d="M142 87C144 83 149 81 154 82" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {pose === 'celebrate' && (
        <>
          <path d="M24 38L27 44L33 45L28 49L29 55L24 52L19 55L20 49L15 45L21 44L24 38Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M158 34L160 39L165 40L161 43L162 48L158 45L154 48L155 43L151 40L156 39L158 34Z" fill="#22C55E" stroke="#0F172A" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
};

export const HeroLandscapeScene: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden select-none">
      <svg
        viewBox="0 0 1200 370"
        className="w-full h-auto block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="marioSky" x1="600" y1="0" x2="600" y2="370" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
            <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        <rect width="1200" height="370" fill="url(#marioSky)" />

        {/* Happy Cartoon Clouds */}
        <g className="animate-cloud-drift">
          <g transform="translate(110, 42)">
            <ellipse cx="36" cy="24" rx="34" ry="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="22" cy="18" r="16" fill="#FFFFFF" />
            <circle cx="48" cy="18" r="15" fill="#FFFFFF" />
            <circle cx="28" cy="22" r="2" fill="#0F172A" />
            <circle cx="42" cy="22" r="2" fill="#0F172A" />
          </g>
          <g transform="translate(960, 56)">
            <ellipse cx="42" cy="24" rx="40" ry="19" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="26" cy="18" r="17" fill="#FFFFFF" />
            <circle cx="56" cy="18" r="16" fill="#FFFFFF" />
            <circle cx="34" cy="22" r="2" fill="#0F172A" />
            <circle cx="48" cy="22" r="2" fill="#0F172A" />
          </g>
        </g>

        {/* Sun */}
        <circle cx="1070" cy="64" r="34" fill="#FDE047" stroke="#0F172A" strokeWidth="3" className="animate-pulse-glow" />

        {/* Mario-style Rolling Green Hills with Dots */}
        <path
          d="M80 315 C110 210, 230 210, 260 315 Z"
          fill="#22C55E"
          stroke="#0F172A"
          strokeWidth="3"
        />
        <path
          d="M360 315 C410 165, 620 165, 670 315 Z"
          fill="#16A34A"
          stroke="#0F172A"
          strokeWidth="3"
        />
        <path
          d="M740 315 C780 195, 930 195, 970 315 Z"
          fill="#22C55E"
          stroke="#0F172A"
          strokeWidth="3"
        />

        {/* Wind Turbines on Hills */}
        <g>
          <rect x="512" y="94" width="8" height="145" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <g transform="translate(516, 96)">
            <g className="animate-turbine-slow">
              <path d="M0 0L-5 -58L5 -56L2 0Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <path d="M0 0L50 30L44 37L0 2Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <path d="M0 0L-47 32L-51 24L-2 -1Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <circle cx="0" cy="0" r="6" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
            </g>
          </g>
        </g>

        {/* Floating Brick & ? Mystery Blocks */}
        <g transform="translate(275, 130)">
          <rect x="0" y="0" width="44" height="44" rx="6" fill="#D97706" stroke="#0F172A" strokeWidth="3" />
          <line x1="0" y1="22" x2="44" y2="22" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="22" y1="0" x2="22" y2="22" stroke="#0F172A" strokeWidth="2.5" />

          <rect x="46" y="0" width="46" height="44" rx="6" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
          <text x="69" y="31" textAnchor="middle" fill="#0F172A" fontSize="26" fontWeight="800">?</text>

          <rect x="94" y="0" width="44" height="44" rx="6" fill="#D97706" stroke="#0F172A" strokeWidth="3" />
          <line x1="94" y1="22" x2="138" y2="22" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="116" y1="22" x2="116" y2="44" stroke="#0F172A" strokeWidth="2.5" />

          {/* Floating Energy Coin above ? Block */}
          <g className="animate-coin-bob">
            <ellipse cx="69" cy="-24" rx="13" ry="17" fill="#FDE047" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M70 -32L66 -24H70L69 -16L74 -24H70L70 -32Z" fill="#EA580C" />
          </g>
        </g>

        {/* Second ? Block with Star on Right */}
        <g transform="translate(830, 125)">
          <rect x="0" y="0" width="46" height="46" rx="6" fill="#FACC15" stroke="#0F172A" strokeWidth="3" />
          <text x="23" y="33" textAnchor="middle" fill="#0F172A" fontSize="26" fontWeight="800">?</text>
          <g className="animate-coin-bob">
            <ellipse cx="23" cy="-25" rx="13" ry="17" fill="#FDE047" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="20" y="-33" width="6" height="16" rx="2" fill="#D97706" />
          </g>
        </g>

        {/* Iconic Green Mario Warp Pipes */}
        <g transform="translate(650, 232)">
          <rect x="8" y="20" width="56" height="68" fill="#16A34A" stroke="#0F172A" strokeWidth="3" />
          <rect x="16" y="20" width="10" height="68" fill="#4ADE80" />
          <rect x="0" y="0" width="72" height="24" rx="5" fill="#22C55E" stroke="#0F172A" strokeWidth="3" />
          <rect x="10" y="3" width="12" height="18" fill="#86EFAC" />
        </g>

        {/* Solar Panel on Right Hill */}
        <g transform="translate(895, 252)">
          <polygon points="8,24 108,14 132,38 26,48" fill="#0284C7" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="42" y1="21" x2="64" y2="44" stroke="#BAE6FD" strokeWidth="2" />
          <line x1="76" y1="18" x2="98" y2="41" stroke="#BAE6FD" strokeWidth="2" />
          <rect x="44" y="45" width="8" height="18" fill="#334155" stroke="#0F172A" strokeWidth="2" />
          <rect x="96" y="40" width="8" height="18" fill="#334155" stroke="#0F172A" strokeWidth="2" />
        </g>

        {/* Cozy Village House */}
        <g transform="translate(415, 224)">
          <rect x="0" y="26" width="96" height="64" rx="4" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
          <path d="M-8 28L48 -6L104 28H-8Z" fill="#EF4444" stroke="#0F172A" strokeWidth="3" />
          <rect x="16" y="42" width="20" height="22" rx="3" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
          <rect x="56" y="46" width="24" height="44" rx="3" fill="#F97316" stroke="#0F172A" strokeWidth="2" />
        </g>

        {/* Grass Cap + Brick Ground */}
        <rect x="0" y="314" width="1200" height="16" fill="#22C55E" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="0" y="330" width="1200" height="40" fill="#B45309" />
      </svg>

      {/* Detective Character Standing on the Grass Platform */}
      <div className="hidden sm:block absolute bottom-12 left-10 md:left-20 lg:left-28 animate-float-gentle">
        <DetectiveCharacter pose="wave" className="w-28 h-32 md:w-32 md:h-36 drop-shadow-md" />
      </div>
    </div>
  );
};

export const MenuCardIllustration: React.FC<{ type: 'materi' | 'lab' | 'lkpd' | 'evaluasi' }> = ({ type }) => {
  if (type === 'materi') {
    return (
      <svg viewBox="0 0 180 115" className="w-full h-28" fill="none" aria-hidden="true">
        <rect x="14" y="12" width="152" height="90" rx="14" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="36" y="32" width="44" height="44" rx="8" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
        <text x="58" y="63" textAnchor="middle" fill="#0F172A" fontSize="26" fontWeight="800">?</text>
        <path d="M88 54H116" stroke="#0284C7" strokeWidth="4" strokeDasharray="5 5" className="animate-flow-dash" />
        <circle cx="132" cy="54" r="20" fill="#FDE047" stroke="#0F172A" strokeWidth="2.5" className="animate-pulse-glow" />
        <path d="M133 43L126 55H132L130 65L139 53H133L133 43Z" fill="#EA580C" />
      </svg>
    );
  }
  if (type === 'lab') {
    return (
      <svg viewBox="0 0 180 115" className="w-full h-28" fill="none" aria-hidden="true">
        <rect x="14" y="12" width="152" height="90" rx="14" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="58" cy="55" r="21" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.5" className="animate-pulse-glow" />
        <rect x="50" y="75" width="16" height="9" rx="3" fill="#64748B" stroke="#0F172A" strokeWidth="2" />
        <path d="M84 56H104" stroke="#0284C7" strokeWidth="3.5" className="animate-flow-dash" />
        <circle cx="128" cy="56" r="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
        <g transform="translate(128, 56)">
          <g className="animate-fan-2">
            <ellipse cx="0" cy="-10" rx="4.5" ry="9" fill="#0EA5E9" />
            <ellipse cx="9" cy="5" rx="9" ry="4.5" transform="rotate(30 9 5)" fill="#0284C7" />
            <ellipse cx="-9" cy="5" rx="9" ry="4.5" transform="rotate(-30 -9 5)" fill="#38BDF8" />
          </g>
          <circle cx="0" cy="0" r="4" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
        </g>
      </svg>
    );
  }
  if (type === 'lkpd') {
    return (
      <svg viewBox="0 0 180 115" className="w-full h-28" fill="none" aria-hidden="true">
        <rect x="14" y="12" width="152" height="90" rx="14" fill="#DCFCE7" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="42" y="24" width="66" height="66" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="62" y="19" width="26" height="10" rx="4" fill="#16A34A" stroke="#0F172A" strokeWidth="2" />
        <circle cx="58" cy="46" r="5" fill="#22C55E" />
        <line x1="68" y1="46" x2="96" y2="46" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        <circle cx="58" cy="60" r="5" fill="#E2E8F0" />
        <line x1="68" y1="60" x2="92" y2="60" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="58" cy="74" r="5" fill="#E2E8F0" />
        <line x1="68" y1="74" x2="88" y2="74" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="126" cy="58" r="18" fill="#BAE6FD" stroke="#0F172A" strokeWidth="3" />
        <line x1="138" y1="70" x2="148" y2="82" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 115" className="w-full h-28" fill="none" aria-hidden="true">
      <rect x="14" y="12" width="152" height="90" rx="14" fill="#FEF9C3" stroke="#0F172A" strokeWidth="2.5" />
      <path d="M90 24L99 42L119 45L104 59L108 79L90 69L72 79L76 59L61 45L81 42L90 24Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" className="animate-pulse-glow" />
      <circle cx="46" cy="54" r="11" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
      <path d="M41 54L45 58L52 50" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="134" cy="54" r="11" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
      <circle cx="131" cy="52" r="1.5" fill="#0F172A" />
      <circle cx="137" cy="52" r="1.5" fill="#0F172A" />
      <path d="M130 58Q134 62 138 58" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export const CaseIllustration: React.FC<{ caseId: 'kasus_1' | 'kasus_2' | 'kasus_3' | 'kasus_4' }> = ({
  caseId,
}) => {
  if (caseId === 'kasus_1') {
    return (
      <svg viewBox="0 0 260 140" className="w-full h-36 rounded-xl border-2 border-slate-900 bg-sky-100" fill="none" aria-hidden="true">
        <rect x="28" y="34" width="76" height="48" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <line x1="168" y1="0" x2="168" y2="38" stroke="#0F172A" strokeWidth="3" />
        <circle cx="168" cy="56" r="20" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.5" className="animate-pulse-glow" />
        <path d="M136 56H144M192 56H200M146 34L152 40M190 34L184 40" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        <rect x="148" y="94" width="52" height="24" rx="4" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
      </svg>
    );
  }
  if (caseId === 'kasus_2') {
    return (
      <svg viewBox="0 0 260 140" className="w-full h-36 rounded-xl border-2 border-slate-900 bg-emerald-100" fill="none" aria-hidden="true">
        <circle cx="106" cy="62" r="34" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
        <g transform="translate(106, 62)">
          <g className="animate-fan-2">
            <ellipse cx="0" cy="-16" rx="6" ry="15" fill="#0284C7" />
            <ellipse cx="14" cy="9" rx="15" ry="6" transform="rotate(30 14 9)" fill="#0284C7" />
            <ellipse cx="-14" cy="9" rx="15" ry="6" transform="rotate(-30 -14 9)" fill="#0284C7" />
          </g>
          <circle cx="0" cy="0" r="6" fill="#0F172A" />
        </g>
        <rect x="100" y="96" width="12" height="18" fill="#475569" stroke="#0F172A" strokeWidth="2" />
        <rect x="82" y="112" width="48" height="10" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="2" />
        <path d="M154 48H196M162 62H208M154 76H194" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" className="animate-wind-streak" />
      </svg>
    );
  }
  if (caseId === 'kasus_3') {
    return (
      <svg viewBox="0 0 260 140" className="w-full h-36 rounded-xl border-2 border-slate-900 bg-slate-900" fill="none" aria-hidden="true">
        <polygon points="115,56 230,24 230,114 115,82" fill="#FEF08A" fillOpacity="0.35" />
        <rect x="40" y="56" width="64" height="28" rx="6" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
        <polygon points="104,52 118,46 118,94 104,88" fill="#E2E8F0" />
        <rect x="48" y="62" width="24" height="16" rx="3" fill="#FACC15" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 140" className="w-full h-36 rounded-xl border-2 border-slate-900 bg-sky-100" fill="none" aria-hidden="true">
      <rect x="0" y="106" width="260" height="34" fill="#22C55E" stroke="#0F172A" strokeWidth="2" />
      <circle cx="52" cy="36" r="18" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" className="animate-pulse-glow" />
      <polygon points="36,86 106,76 118,104 44,114" fill="#0284C7" stroke="#0F172A" strokeWidth="2.5" />
      <rect x="190" y="54" width="8" height="58" fill="#475569" stroke="#0F172A" strokeWidth="2" />
      <g transform="translate(194, 54)">
        <g className="animate-fan-1">
          <ellipse cx="0" cy="-16" rx="4" ry="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <ellipse cx="14" cy="8" rx="14" ry="4" transform="rotate(30 14 8)" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <ellipse cx="-14" cy="8" rx="14" ry="4" transform="rotate(-30 -14 8)" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
        </g>
        <circle cx="0" cy="0" r="4.5" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
      </g>
    </svg>
  );
};
