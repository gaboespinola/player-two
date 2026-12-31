import type { GadgetIconId } from '../types';

interface Props {
  iconId: GadgetIconId;
  dimensionLabel: string;
}

/**
 * Technical schematic SVG illustrations for all 37 weeks (W4–W40).
 * 100% inline vector so every illustration renders crisply offline in both Dark & Light modes.
 */
export function GadgetIllustration({ iconId, dimensionLabel }: Props) {
  return (
    <div className="gadget-stage" aria-hidden="true">
      <svg
        viewBox="0 0 240 144"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="gadget-svg"
      >
        {/* Subtle technical reference axis */}
        <line x1="20" y1="126" x2="220" y2="126" stroke="var(--schematic-axis)" strokeWidth="1" />
        <line x1="20" y1="121" x2="20" y2="131" stroke="var(--schematic-axis)" strokeWidth="1" />
        <line x1="220" y1="121" x2="220" y2="131" stroke="var(--schematic-axis)" strokeWidth="1" />
        <text
          x="120"
          y="139"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontFamily="var(--font-mono)"
          fontSize="9.5"
          letterSpacing="0.06em"
        >
          {dimensionLabel}
        </text>
        {renderGadget(iconId)}
      </svg>
    </div>
  );
}

function renderGadget(id: GadgetIconId) {
  const stroke = 'var(--schematic-stroke)';
  const fill = 'var(--schematic-fill)';
  const detail = 'var(--schematic-detail)';
  const accent = 'var(--accent)';
  const alt = 'var(--accent-alt)';

  switch (id) {
    case 'gb_power_led':
      return (
        <g>
          {/* Zoomed Game Boy DMG screen bezel corner */}
          <rect x="34" y="20" width="172" height="88" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Screen inner frame on the right */}
          <rect x="116" y="30" width="80" height="68" rx="3" fill={alt} fillOpacity="0.12" stroke={detail} strokeWidth="1.5" />
          <text x="156" y="68" textAnchor="middle" fill={detail} fontFamily="var(--font-mono)" fontSize="9">
            DMG-01
          </text>
          {/* Glowing battery LED dot */}
          <circle cx="74" cy="58" r="14" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="74" cy="58" r="6" fill={accent} />
          <text x="74" y="88" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
            BATTERY
          </text>
        </g>
      );

    case 'gb_start_select':
      return (
        <g>
          {/* Lower Game Boy bezel silhouette */}
          <rect x="34" y="22" width="172" height="84" rx="10" fill={fill} stroke={stroke} strokeWidth="1.8" />
          {/* Two angled pill buttons */}
          <g transform="rotate(-24 94 60)">
            <rect x="70" y="53" width="48" height="14" rx="7" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="2" />
          </g>
          <g transform="rotate(-24 148 60)">
            <rect x="124" y="53" width="48" height="14" rx="7" fill={fill} stroke={stroke} strokeWidth="2" />
          </g>
          <text x="92" y="92" textAnchor="middle" fill={accent} fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
            SELECT
          </text>
          <text x="148" y="92" textAnchor="middle" fill={detail} fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
            START
          </text>
        </g>
      );

    case 'face_button':
      return (
        <g>
          {/* Neighboring buttons ghosted */}
          <circle cx="120" cy="34" r="14" stroke={detail} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="120" cy="94" r="14" stroke={detail} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="88" cy="64" r="14" stroke={detail} strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Highlighted A button */}
          <circle cx="152" cy="64" r="20" fill={fill} stroke={accent} strokeWidth="2.2" />
          <circle cx="152" cy="64" r="15" stroke={stroke} strokeWidth="1.2" />
          <text x="152" y="70" textAnchor="middle" fill={accent} fontFamily="var(--font-mono)" fontWeight="700" fontSize="16">
            A
          </text>
          <text x="88" y="68" textAnchor="middle" fill={detail} fontFamily="var(--font-mono)" fontSize="10">Y</text>
          <text x="120" y="38" textAnchor="middle" fill={detail} fontFamily="var(--font-mono)" fontSize="10">X</text>
          <text x="120" y="98" textAnchor="middle" fill={detail} fontFamily="var(--font-mono)" fontSize="10">B</text>
        </g>
      );

    case 'microsd':
      return (
        <g>
          <path
            d="M84 22 H152 V56 L160 64 V76 L154 82 V108 H84 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect x="92" y="30" width="52" height="22" rx="2" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.5" />
          <text x="118" y="45" textAnchor="middle" fill={accent} fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
            microSD
          </text>
          <text x="118" y="74" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
            512 GB
          </text>
          <line x1="94" y1="95" x2="142" y2="95" stroke={detail} strokeWidth="2" />
        </g>
      );

    case 'keycap':
      return (
        <g>
          {/* Outer 1u skirt */}
          <rect x="76" y="22" width="88" height="86" rx="12" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Sculpted top dish */}
          <rect x="88" y="30" width="64" height="62" rx="8" fill={fill} stroke={accent} strokeWidth="1.8" />
          <text x="102" y="54" fill={stroke} fontFamily="var(--font-mono)" fontWeight="700" fontSize="18">
            ESC
          </text>
          <line x1="98" y1="78" x2="142" y2="78" stroke={detail} strokeWidth="1.5" />
        </g>
      );

    case 'thumbstick':
      return (
        <g>
          {/* Stick base ring */}
          <circle cx="120" cy="64" r="42" fill={fill} stroke={stroke} strokeWidth="2" />
          <circle cx="120" cy="64" r="33" stroke={accent} strokeWidth="1.8" />
          <circle cx="120" cy="64" r="24" stroke={detail} strokeWidth="1.4" strokeDasharray="3 3" />
          <text x="120" y="69" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontWeight="700" fontSize="14">
            L3
          </text>
        </g>
      );

    case 'switch_cart':
      return (
        <g>
          <rect x="88" y="18" width="64" height="92" rx="6" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Top ridge */}
          <line x1="88" y1="28" x2="152" y2="28" stroke={detail} strokeWidth="1.5" />
          {/* Game label */}
          <rect x="95" y="35" width="50" height="58" rx="3" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.6" />
          <rect x="102" y="43" width="36" height="10" rx="2" fill={accent} />
          <line x1="102" y1="64" x2="138" y2="64" stroke={stroke} strokeWidth="1.5" />
          <line x1="102" y1="72" x2="130" y2="72" stroke={detail} strokeWidth="1.5" />
          {/* Bottom notch */}
          <path d="M114 102 L120 107 L126 102" stroke={detail} strokeWidth="1.6" />
        </g>
      );

    case 'smartwatch':
      return (
        <g>
          {/* Straps */}
          <rect x="101" y="10" width="38" height="20" rx="3" stroke={detail} strokeWidth="1.5" />
          <rect x="101" y="98" width="38" height="20" rx="3" stroke={detail} strokeWidth="1.5" />
          {/* Case */}
          <rect x="88" y="28" width="64" height="72" rx="16" fill={fill} stroke={stroke} strokeWidth="2.2" />
          {/* Digital crown */}
          <rect x="152" y="42" width="7" height="16" rx="2" fill={accent} />
          <rect x="152" y="65" width="5" height="14" rx="2" fill={detail} />
          {/* Screen */}
          <rect x="96" y="36" width="48" height="56" rx="10" stroke={detail} strokeWidth="1.4" />
          <text x="120" y="64" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontWeight="700" fontSize="14">
            10:09
          </text>
          <circle cx="109" cy="79" r="4" stroke={accent} strokeWidth="1.8" />
          <circle cx="131" cy="79" r="4" stroke={alt} strokeWidth="1.8" />
        </g>
      );

    case 'ps1_memcard':
      return (
        <g>
          <path
            d="M78 24 H162 V102 C162 106 158 109 154 109 H86 C82 109 78 106 78 102 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
          />
          {/* Top grip grooves */}
          <line x1="94" y1="32" x2="146" y2="32" stroke={detail} strokeWidth="2" />
          <line x1="94" y1="38" x2="146" y2="38" stroke={detail} strokeWidth="2" />
          {/* Sticker label */}
          <rect x="89" y="48" width="62" height="36" rx="3" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.5" />
          <text x="120" y="64" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
            MEMORY CARD
          </text>
          <text x="120" y="77" textAnchor="middle" fill={accent} fontFamily="var(--font-mono)" fontSize="8.5">
            15 BLOCKS
          </text>
          {/* Connector edge */}
          <rect x="92" y="96" width="56" height="13" stroke={detail} strokeWidth="1.5" />
        </g>
      );

    case 'gb_cart':
      return (
        <g>
          <path
            d="M76 22 H154 L164 32 V108 H76 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Top horizontal lines */}
          <line x1="80" y1="30" x2="148" y2="30" stroke={detail} strokeWidth="1.4" />
          <line x1="80" y1="36" x2="156" y2="36" stroke={detail} strokeWidth="1.4" />
          <rect x="96" y="25" width="44" height="14" rx="5" fill={fill} stroke={detail} strokeWidth="1.4" />
          {/* Cartridge label */}
          <rect x="86" y="46" width="68" height="48" rx="3" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.6" />
          <text x="120" y="68" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
            GAME BOY
          </text>
          <text x="120" y="81" textAnchor="middle" fill={accent} fontFamily="var(--font-mono)" fontSize="8.5">
            DMG-01
          </text>
          <path d="M114 99 L120 105 L126 99" fill={detail} />
        </g>
      );

    case 'gba_sp':
      return (
        <g>
          {/* Clamshell folded GBA SP square chassis */}
          <rect x="74" y="18" width="92" height="92" rx="10" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Top hinge cylinder */}
          <rect x="74" y="18" width="92" height="16" rx="7" fill={fill} stroke={stroke} strokeWidth="1.8" />
          <line x1="94" y1="18" x2="94" y2="34" stroke={detail} strokeWidth="1.4" />
          <line x1="146" y1="18" x2="146" y2="34" stroke={detail} strokeWidth="1.4" />
          {/* Center clamshell emblem */}
          <rect x="92" y="52" width="56" height="24" rx="12" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.6" />
          <text x="120" y="67" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
            GBA SP
          </text>
          {/* Side power / charge LEDs */}
          <circle cx="155" cy="96" r="2.5" fill={alt} />
          <circle cx="147" cy="96" r="2.5" fill={accent} />
        </g>
      );

    case 'joycon':
      return (
        <g>
          {/* Single vertical Joy-Con */}
          <path
            d="M102 14 H130 C142 14 148 22 148 34 V94 C148 106 142 114 130 114 H102 C97 114 94 111 94 106 V22 C94 17 97 14 102 14 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
          />
          {/* Rail edge */}
          <line x1="94" y1="22" x2="94" y2="106" stroke={accent} strokeWidth="3.5" />
          {/* Plus button */}
          <path d="M106 28 H114 M110 24 V32" stroke={detail} strokeWidth="1.8" />
          {/* ABXY */}
          <circle cx="122" cy="40" r="3.5" stroke={stroke} strokeWidth="1.4" />
          <circle cx="122" cy="54" r="3.5" stroke={stroke} strokeWidth="1.4" />
          <circle cx="115" cy="47" r="3.5" stroke={stroke} strokeWidth="1.4" />
          <circle cx="129" cy="47" r="3.5" stroke={stroke} strokeWidth="1.4" />
          {/* Analog stick */}
          <circle cx="122" cy="76" r="10" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.8" />
          {/* Home button */}
          <circle cx="112" cy="98" r="3.5" stroke={alt} strokeWidth="1.5" />
        </g>
      );

    case 'n64_cart':
      return (
        <g>
          <path
            d="M52 38 C52 24 64 20 82 20 H158 C176 20 188 24 188 38 V106 H52 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
          />
          {/* Side grip columns */}
          <line x1="70" y1="22" x2="70" y2="106" stroke={detail} strokeWidth="1.4" />
          <line x1="170" y1="22" x2="170" y2="106" stroke={detail} strokeWidth="1.4" />
          {/* Center art label */}
          <rect x="80" y="34" width="80" height="58" rx="6" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.8" />
          <text x="120" y="61" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontWeight="700" fontSize="14">
            N64
          </text>
          <text x="120" y="76" textAnchor="middle" fill={accent} fontFamily="var(--font-mono)" fontSize="8.5">
            64-BIT CART
          </text>
        </g>
      );

    case 'snes_cart':
      return (
        <g>
          {/* Outer Super Nintendo cartridge silhouette with side notch columns */}
          <path
            d="M46 24 H194 V104 H46 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Classic SNES front ridges */}
          <line x1="66" y1="24" x2="66" y2="104" stroke={detail} strokeWidth="1.5" />
          <line x1="174" y1="24" x2="174" y2="104" stroke={detail} strokeWidth="1.5" />
          {/* Side grip grooves */}
          {[36, 46, 56].map((y) => (
            <g key={y} stroke={detail} strokeWidth="1.4">
              <line x1="51" y1={y} x2="61" y2={y} />
              <line x1="179" y1={y} x2="189" y2={y} />
            </g>
          ))}
          {/* Label plate */}
          <rect x="74" y="34" width="92" height="56" rx="4" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.8" />
          <text x="120" y="59" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontWeight="700" fontSize="14">
            SNES
          </text>
          <text x="120" y="74" textAnchor="middle" fill={accent} fontFamily="var(--font-mono)" fontSize="8.5">
            16-BIT CART
          </text>
          {/* Bottom lock notch */}
          <rect x="86" y="96" width="68" height="8" rx="1.5" stroke={detail} strokeWidth="1.3" />
        </g>
      );

    case 'gameboy_dmg':
      return (
        <g>
          <path
            d="M84 14 H156 V96 C156 106 148 112 138 112 H84 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Screen bezel */}
          <rect x="92" y="22" width="56" height="42" rx="4" stroke={detail} strokeWidth="1.5" />
          <rect x="100" y="28" width="40" height="30" rx="2" fill={alt} fillOpacity="0.22" stroke={alt} strokeWidth="1.5" />
          {/* Battery LED */}
          <circle cx="96" cy="40" r="2" fill={accent} />
          {/* D-pad */}
          <path d="M96 82 H112 M104 74 V90" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
          {/* A & B buttons */}
          <circle cx="132" cy="86" r="4.5" fill={accent} />
          <circle cx="144" cy="79" r="4.5" fill={accent} />
          {/* Start/Select */}
          <line x1="110" y1="101" x2="118" y2="98" stroke={detail} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="122" y1="101" x2="130" y2="98" stroke={detail} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'dualsense':
      return (
        <g>
          <path
            d="M66 36 C74 30 92 32 102 36 H138 C148 32 166 30 174 36 C188 46 196 80 186 102 C180 112 168 110 162 98 L152 82 H88 L78 98 C72 110 60 112 54 102 C44 80 52 46 66 36 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Touchpad */}
          <path d="M96 36 H144 L140 58 H100 Z" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.6" />
          {/* Left D-pad */}
          <path d="M68 56 H82 M75 49 V63" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          {/* Right buttons */}
          <circle cx="165" cy="49" r="2.6" fill={alt} />
          <circle cx="165" cy="63" r="2.6" fill={stroke} />
          <circle cx="158" cy="56" r="2.6" fill={stroke} />
          <circle cx="172" cy="56" r="2.6" fill={accent} />
          {/* Symmetrical sticks */}
          <circle cx="96" cy="72" r="8" stroke={stroke} strokeWidth="1.8" />
          <circle cx="144" cy="72" r="8" stroke={stroke} strokeWidth="1.8" />
        </g>
      );

    case 'switch_console':
      return (
        <g>
          {/* Left Joy-Con */}
          <path d="M36 32 H58 V96 H36 C28 96 24 90 24 82 V46 C24 38 28 32 36 32 Z" fill={alt} fillOpacity="0.18" stroke={alt} strokeWidth="2" />
          {/* Right Joy-Con */}
          <path d="M182 32 H204 C212 32 216 38 216 46 V82 C216 90 212 96 204 96 H182 Z" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2" />
          {/* Main tablet body */}
          <rect x="58" y="32" width="124" height="64" fill={fill} stroke={stroke} strokeWidth="2" />
          <rect x="66" y="39" width="108" height="50" rx="2" stroke={detail} strokeWidth="1.4" />
          {/* Sticks */}
          <circle cx="41" cy="52" r="6" stroke={stroke} strokeWidth="1.6" />
          <circle cx="199" cy="74" r="6" stroke={stroke} strokeWidth="1.6" />
          <text x="120" y="68" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
            OLED · 24.2 CM
          </text>
        </g>
      );

    case 'tablet':
      return (
        <g>
          <rect x="44" y="22" width="152" height="88" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
          <rect x="52" y="29" width="136" height="74" rx="3" stroke={accent} strokeWidth="1.4" />
          <circle cx="120" cy="25.5" r="1.5" fill={detail} />
          <text x="120" y="70" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
            11&quot; DISPLAY
          </text>
        </g>
      );

    case 'ps1_console':
      return (
        <g>
          {/* Classic PS1 top-down chassis */}
          <rect x="44" y="20" width="152" height="90" rx="5" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Side vent grooves */}
          {[32, 42, 52, 62, 72].map((y) => (
            <g key={y} stroke={detail} strokeWidth="1.4">
              <line x1="48" y1={y} x2="58" y2={y} />
              <line x1="182" y1={y} x2="192" y2={y} />
            </g>
          ))}
          {/* Iconic circular CD lid */}
          <circle cx="120" cy="60" r="33" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.8" />
          <circle cx="120" cy="60" r="24" stroke={detail} strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="120" y="64" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
            PS1
          </text>
          {/* Power & Reset buttons (left), Open button (right) */}
          <circle cx="72" cy="88" r="7" stroke={stroke} strokeWidth="1.6" />
          <circle cx="72" cy="69" r="3.5" fill={alt} />
          <circle cx="168" cy="88" r="7" stroke={accent} strokeWidth="1.6" />
          {/* Front memory/controller port notches */}
          <rect x="92" y="103" width="22" height="7" rx="1" stroke={detail} strokeWidth="1.3" />
          <rect x="126" y="103" width="22" height="7" rx="1" stroke={detail} strokeWidth="1.3" />
        </g>
      );

    case 'n64_console':
      return (
        <g>
          {/* Classic sculpted N64 console silhouette with front rounded pods */}
          <path
            d="M42 42 C42 28 56 22 78 22 H162 C184 22 198 28 198 42 V86 C198 102 184 108 168 108 H152 L144 96 H96 L88 108 H72 C56 108 42 102 42 86 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Cartridge slot */}
          <rect x="82" y="34" width="76" height="14" rx="3" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.6" />
          {/* Expansion pak lid */}
          <rect x="98" y="54" width="44" height="16" rx="2.5" stroke={detail} strokeWidth="1.4" />
          {/* Power & Reset switches */}
          <rect x="58" y="56" width="14" height="18" rx="3" stroke={stroke} strokeWidth="1.5" />
          <circle cx="174" cy="66" r="6" stroke={alt} strokeWidth="1.6" />
          {/* 4 front controller ports */}
          {[68, 92, 148, 172].map((cx) => (
            <circle key={cx} cx={cx} cy="94" r="4.5" stroke={detail} strokeWidth="1.4" />
          ))}
          <text x="120" y="88" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
            N64
          </text>
        </g>
      );

    case 'steam_deck':
      return (
        <g>
          <path
            d="M36 32 H204 C216 32 222 44 220 66 C218 88 210 98 196 98 H44 C30 98 22 88 20 66 C18 44 24 32 36 32 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
          />
          {/* Center screen */}
          <rect x="74" y="40" width="92" height="50" rx="3" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.6" />
          {/* Trackpads */}
          <rect x="44" y="64" width="18" height="18" rx="3" stroke={alt} strokeWidth="1.5" />
          <rect x="178" y="64" width="18" height="18" rx="3" stroke={alt} strokeWidth="1.5" />
          {/* Sticks */}
          <circle cx="53" cy="48" r="6" stroke={stroke} strokeWidth="1.6" />
          <circle cx="187" cy="48" r="6" stroke={stroke} strokeWidth="1.6" />
          <text x="120" y="69" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
            STEAM DECK
          </text>
        </g>
      );

    case 'macbook_air':
      return (
        <g>
          {/* Thin MacBook Air lid */}
          <rect x="52" y="24" width="136" height="76" rx="6" fill={fill} stroke={stroke} strokeWidth="2" />
          <rect x="58" y="30" width="124" height="64" rx="2.5" stroke={detail} strokeWidth="1.3" />
          {/* Camera notch */}
          <rect x="108" y="30" width="24" height="5" rx="1.5" fill={detail} />
          {/* Diagonal dimension line */}
          <line x1="60" y1="92" x2="180" y2="33" stroke={accent} strokeWidth="1.8" strokeDasharray="5 3" />
          <text x="120" y="66" textAnchor="middle" fill={accent} fontFamily="var(--font-mono)" fontWeight="700" fontSize="10.5">
            13.6&quot; AIR
          </text>
          {/* Ultra-slim base */}
          <path d="M38 100 H202 L197 107 H43 Z" fill={fill} stroke={stroke} strokeWidth="1.8" />
          <line x1="108" y1="103.5" x2="132" y2="103.5" stroke={alt} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );

    case 'ps3_launch':
      return (
        <g>
          {/* Iconic curved dome-top Launch PS3 chassis */}
          <path
            d="M34 46 C58 24 182 24 206 46 V94 C206 99 202 102 196 102 H44 C38 102 34 99 34 94 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
          />
          {/* Signature chrome trim band */}
          <line x1="36" y1="68" x2="204" y2="68" stroke={accent} strokeWidth="2.2" />
          {/* Curved deck lettering */}
          <text x="120" y="55" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" letterSpacing="0.14em">
            PLAYSTATION 3
          </text>
          {/* Slot-load Blu-ray tray & touch power/eject indicators */}
          <line x1="78" y1="84" x2="152" y2="84" stroke={detail} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="176" cy="84" r="3" fill={alt} />
          <circle cx="188" cy="84" r="3" fill={accent} />
        </g>
      );

    case 'ps5_slim':
      return (
        <g>
          {/* Curved outer plates */}
          <path d="M98 16 C88 46 88 86 96 112 H144 C152 86 152 46 142 16 Z" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Center black core */}
          <rect x="111" y="18" width="18" height="94" fill={detail} fillOpacity="0.4" stroke={stroke} strokeWidth="1.4" />
          {/* Slim horizontal split line */}
          <line x1="90" y1="64" x2="150" y2="64" stroke={accent} strokeWidth="2" />
          {/* Blue LED strip */}
          <line x1="112" y1="26" x2="112" y2="56" stroke={alt} strokeWidth="2" />
        </g>
      );

    case 'fight_stick':
      return (
        <g>
          <rect x="34" y="34" width="172" height="66" rx="7" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Arcade joystick */}
          <circle cx="78" cy="67" r="16" stroke={detail} strokeWidth="1.5" />
          <circle cx="78" cy="67" r="9" fill={accent} />
          {/* 8 Sanwa buttons in 2 curved rows */}
          {[122, 140, 158, 176].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy={56 + (i === 0 ? 4 : 0)} r="6.5" stroke={stroke} strokeWidth="1.6" />
              <circle cx={cx} cy={74 + (i === 0 ? 4 : 0)} r="6.5" stroke={alt} strokeWidth="1.6" />
            </g>
          ))}
        </g>
      );

    case 'ps5_launch':
      return (
        <g>
          {/* Tall launch PS5 silhouette with flared collar */}
          <path d="M92 12 C84 44 86 84 94 114 H146 C154 84 156 44 148 12 L134 20 H106 Z" fill={fill} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          <rect x="108" y="20" width="24" height="94" fill={detail} fillOpacity="0.45" stroke={stroke} strokeWidth="1.5" />
          <line x1="108" y1="24" x2="108" y2="62" stroke={alt} strokeWidth="2.2" />
          <line x1="132" y1="24" x2="132" y2="62" stroke={alt} strokeWidth="2.2" />
          {/* Disc slot */}
          <line x1="142" y1="68" x2="142" y2="96" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'laptop_16':
      return (
        <g>
          <rect x="44" y="22" width="152" height="80" rx="5" fill={fill} stroke={stroke} strokeWidth="2" />
          <rect x="52" y="29" width="136" height="66" rx="2" stroke={detail} strokeWidth="1.4" />
          {/* Diagonal measurement line */}
          <line x1="54" y1="93" x2="186" y2="31" stroke={accent} strokeWidth="1.8" strokeDasharray="5 3" />
          <text x="120" y="66" textAnchor="middle" fill={accent} fontFamily="var(--font-mono)" fontWeight="700" fontSize="11">
            16&quot; DIAG
          </text>
          {/* Base lip */}
          <path d="M30 102 H210 L204 110 H36 Z" fill={fill} stroke={stroke} strokeWidth="2" />
        </g>
      );

    case 'genesis_cd':
      return (
        <g>
          {/* Left: Sega Genesis deck */}
          <rect x="22" y="28" width="102" height="74" rx="5" fill={fill} stroke={stroke} strokeWidth="2" />
          <circle cx="73" cy="60" r="24" stroke={detail} strokeWidth="1.5" />
          <rect x="55" y="54" width="36" height="12" rx="2" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.5" />
          <text x="73" y="94" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="8" fontWeight="700">
            16-BIT
          </text>
          {/* Right: Attached Sega CD flip-top disc wing */}
          <path
            d="M124 28 H194 C208 28 218 42 218 65 C218 88 208 102 194 102 H124 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
          />
          <circle cx="170" cy="65" r="27" fill={alt} fillOpacity="0.14" stroke={alt} strokeWidth="1.8" />
          <circle cx="170" cy="65" r="9" stroke={detail} strokeWidth="1.4" />
          <text x="170" y="68" textAnchor="middle" fill={alt} fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700">
            CD
          </text>
        </g>
      );

    case 'portable_monitor':
      return (
        <g>
          <rect x="38" y="24" width="164" height="84" rx="5" fill={fill} stroke={stroke} strokeWidth="2" />
          <rect x="45" y="31" width="150" height="68" rx="2" stroke={alt} strokeWidth="1.5" />
          <line x1="47" y1="97" x2="193" y2="33" stroke={accent} strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="120" y="69" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
            17&quot; 144Hz
          </text>
        </g>
      );

    case 'keyboard_full':
      return (
        <g>
          <rect x="18" y="36" width="204" height="60" rx="5" fill={fill} stroke={stroke} strokeWidth="2" />
          {[46, 56, 66, 76].map((y) => (
            <line key={y} x1="26" y1={y} x2="144" y2={y} stroke={detail} strokeWidth="4.5" strokeDasharray="6 3" />
          ))}
          <line x1="52" y1="86" x2="114" y2="86" stroke={accent} strokeWidth="4.5" strokeLinecap="round" />
          {/* Nav + Numpad */}
          <rect x="150" y="44" width="22" height="44" rx="2" stroke={detail} strokeWidth="1.4" />
          <rect x="178" y="44" width="36" height="44" rx="2" fill={alt} fillOpacity="0.14" stroke={alt} strokeWidth="1.5" />
          <text x="196" y="70" textAnchor="middle" fill={alt} fontFamily="var(--font-mono)" fontSize="8">
            NUM
          </text>
        </g>
      );

    case 'mousepad_xl':
      return (
        <g>
          <rect x="34" y="22" width="172" height="88" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Stitched perimeter */}
          <rect x="39" y="27" width="162" height="78" rx="5" stroke={detail} strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Mouse outline on pad */}
          <rect x="148" y="48" width="24" height="38" rx="12" stroke={accent} strokeWidth="1.8" />
          <line x1="160" y1="48" x2="160" y2="62" stroke={accent} strokeWidth="1.5" />
          <text x="90" y="70" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
            450 × 400 MM
          </text>
        </g>
      );

    case 'tech_backpack':
      return (
        <g>
          {/* Top handle */}
          <path d="M104 22 C104 14 136 14 136 22" stroke={stroke} strokeWidth="2.2" />
          {/* Main pack body */}
          <rect x="78" y="22" width="84" height="90" rx="16" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Front tech organizer pocket */}
          <rect x="90" y="58" width="60" height="42" rx="8" stroke={accent} strokeWidth="1.7" />
          <line x1="92" y1="44" x2="148" y2="44" stroke={detail} strokeWidth="1.8" />
          <rect x="112" y="39" width="16" height="10" rx="2" fill={alt} />
        </g>
      );

    case 'arcade_deck_2p':
      return (
        <g>
          {/* Wide 2-player tabletop arcade deck */}
          <rect x="18" y="32" width="204" height="66" rx="7" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Center divider + 1P/2P start buttons */}
          <line x1="120" y1="36" x2="120" y2="94" stroke={detail} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="109" cy="43" r="3" fill={accent} />
          <circle cx="131" cy="43" r="3" fill={alt} />
          {/* Player 1 stick + 6 buttons */}
          <circle cx="44" cy="68" r="11" stroke={detail} strokeWidth="1.4" />
          <circle cx="44" cy="68" r="6" fill={accent} />
          {[68, 82, 96].map((cx) => (
            <g key={`p1-${cx}`}>
              <circle cx={cx} cy="60" r="4.5" stroke={stroke} strokeWidth="1.4" />
              <circle cx={cx} cy="75" r="4.5" stroke={accent} strokeWidth="1.4" />
            </g>
          ))}
          {/* Player 2 stick + 6 buttons */}
          <circle cx="144" cy="68" r="11" stroke={detail} strokeWidth="1.4" />
          <circle cx="144" cy="68" r="6" fill={alt} />
          {[168, 182, 196].map((cx) => (
            <g key={`p2-${cx}`}>
              <circle cx={cx} cy="60" r="4.5" stroke={stroke} strokeWidth="1.4" />
              <circle cx={cx} cy="75" r="4.5" stroke={alt} strokeWidth="1.4" />
            </g>
          ))}
        </g>
      );

    case 'wii_balance':
      return (
        <g>
          {/* Classic rounded white Wii Balance Board top view */}
          <rect x="26" y="24" width="188" height="82" rx="12" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Center balance seam */}
          <line x1="120" y1="26" x2="120" y2="104" stroke={detail} strokeWidth="1.4" />
          {/* Left & Right stance zones */}
          <rect x="44" y="36" width="58" height="58" rx="8" stroke={detail} strokeWidth="1.3" strokeDasharray="4 3" />
          <rect x="138" y="36" width="58" height="58" rx="8" stroke={detail} strokeWidth="1.3" strokeDasharray="4 3" />
          <text x="73" y="69" textAnchor="middle" fill={detail} fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
            L
          </text>
          <text x="167" y="69" textAnchor="middle" fill={detail} fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
            R
          </text>
          {/* Iconic front glowing power button */}
          <rect x="108" y="100" width="24" height="8" rx="4" fill={alt} fillOpacity="0.24" stroke={alt} strokeWidth="1.6" />
          <circle cx="120" cy="104" r="2" fill={alt} />
        </g>
      );

    case 'soundbar':
      return (
        <g>
          <rect x="20" y="48" width="200" height="32" rx="14" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Speaker drivers */}
          {[48, 92, 148, 192].map((cx) => (
            <circle key={cx} cx={cx} cy="64" r="10" stroke={detail} strokeWidth="1.4" />
          ))}
          {/* Center accent bar */}
          <line x1="108" y1="64" x2="132" y2="64" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'retro_crt':
      return (
        <g>
          {/* Chunky CRT TV bezel */}
          <rect x="46" y="18" width="148" height="94" rx="10" fill={fill} stroke={stroke} strokeWidth="2" />
          {/* Curved 4:3 tube */}
          <rect x="58" y="28" width="104" height="72" rx="14" fill={alt} fillOpacity="0.14" stroke={alt} strokeWidth="1.8" />
          {/* Scanlines hint */}
          <line x1="68" y1="46" x2="152" y2="46" stroke={alt} strokeWidth="1" strokeOpacity="0.4" />
          <line x1="68" y1="58" x2="152" y2="58" stroke={alt} strokeWidth="1" strokeOpacity="0.4" />
          <line x1="68" y1="70" x2="152" y2="70" stroke={alt} strokeWidth="1" strokeOpacity="0.4" />
          {/* Side speaker & knobs */}
          <circle cx="177" cy="40" r="6" stroke={accent} strokeWidth="1.6" />
          <circle cx="177" cy="58" r="6" stroke={detail} strokeWidth="1.5" />
          <line x1="171" y1="76" x2="183" y2="76" stroke={detail} strokeWidth="1.8" />
          <line x1="171" y1="83" x2="183" y2="83" stroke={detail} strokeWidth="1.8" />
          <line x1="171" y1="90" x2="183" y2="90" stroke={detail} strokeWidth="1.8" />
        </g>
      );

    case 'gaming_monitor':
      return (
        <g>
          {/* 24-inch screen */}
          <rect x="28" y="16" width="184" height="78" rx="4" fill={fill} stroke={stroke} strokeWidth="2" />
          <rect x="34" y="22" width="172" height="64" rx="2" stroke={accent} strokeWidth="1.5" />
          <text x="120" y="54" textAnchor="middle" fill={stroke} fontFamily="var(--font-mono)" fontWeight="700" fontSize="13">
            PLAYER TWO
          </text>
          <text x="120" y="70" textAnchor="middle" fill={alt} fontFamily="var(--font-mono)" fontSize="9">
            v1.0 · RELEASE CANDIDATE
          </text>
          {/* Stand */}
          <line x1="120" y1="94" x2="120" y2="110" stroke={stroke} strokeWidth="4" />
          <path d="M88 112 L120 107 L152 112" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
  }
}
