import {
  siBetterauth,
  siBootstrap,
  siCss,
  siDaisyui,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siHeroui,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLucide,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siShadcnui,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import { CreditCard } from "lucide-react";

// Centralized mapping from the JSON `icon` slug to a verified
// `simple-icons` export. Every export above was verified against
// the installed package (simple-icons@16.41.0):
// - `css3` maps to `siCss` (title "CSS"): `siCss3` no longer exists
//   in the package; `siCss` is the current CSS logo export.
// - `jwt` maps to `siJsonwebtokens`: there is no `siJwt` export.
// - `daisyui` maps to `siDaisyui` and `lucidereact` to `siLucide`:
//   both verified against the installed package.
const SIMPLE_ICONS = {
  javascript: siJavascript,
  typescript: siTypescript,
  html5: siHtml5,
  css3: siCss,
  react: siReact,
  nextdotjs: siNextdotjs,
  tailwindcss: siTailwindcss,
  bootstrap: siBootstrap,
  heroui: siHeroui,
  shadcnui: siShadcnui,
  nodedotjs: siNodedotjs,
  express: siExpress,
  jwt: siJsonwebtokens,
  betterauth: siBetterauth,
  mongodb: siMongodb,
  daisyui: siDaisyui,
  lucidereact: siLucide,
  git: siGit,
  github: siGithub,
  figma: siFigma,
};

// Technologies with no matching Simple Icon use a suitable Lucide
// icon instead of an unrelated brand logo.
const LUCIDE_FALLBACKS = {
  sslcommerz: CreditCard,
};

const SURFACE_HEX = "121621";
const LIGHT_FALLBACK_COLOR = "#F5F6FA";

function relativeLuminance(hex) {
  const channels = [0, 2, 4].map((index) =>
    parseInt(hex.slice(index, index + 2), 16) / 255,
  );
  const linear = channels.map((channel) =>
    channel <= 0.03928
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

const SURFACE_LUMINANCE = relativeLuminance(SURFACE_HEX);

/**
 * Return the brand color when it stays visible on the dark surface
 * (WCAG non-text contrast >= 3:1); otherwise fall back to the primary
 * text color so dark brands (e.g. Next.js, GitHub) don't disappear.
 */
function getSafeBrandColor(hex) {
  const luminance = relativeLuminance(hex);
  const contrast =
    (Math.max(luminance, SURFACE_LUMINANCE) + 0.05) /
    (Math.min(luminance, SURFACE_LUMINANCE) + 0.05);
  return contrast >= 3 ? `#${hex}` : LIGHT_FALLBACK_COLOR;
}

function getMonogram(name = "") {
  const letters = name.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase();
  return letters || "?";
}

/**
 * Renders a technology logo: a real brand SVG from Simple Icons when
 * available, a Lucide fallback for technologies without one, and a
 * clean text monogram as a last resort. The visible technology name
 * rendered next to this component is its accessible label, so the
 * icon itself is decorative (`aria-hidden`).
 */
export default function TechnologyIcon({
  icon,
  name,
  className = "size-6 sm:size-7",
}) {
  const simpleIcon = SIMPLE_ICONS[icon];

  if (simpleIcon) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        fill="currentColor"
        style={{ color: getSafeBrandColor(simpleIcon.hex) }}
        className={className}
      >
        <path d={simpleIcon.path} />
      </svg>
    );
  }

  const FallbackIcon = LUCIDE_FALLBACKS[icon];
  if (FallbackIcon) {
    return (
      <FallbackIcon
        aria-hidden="true"
        className={`${className} text-brand-secondary`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center font-mono text-[10px] font-bold tracking-wide text-brand ${className}`}
    >
      {getMonogram(name)}
    </span>
  );
}
