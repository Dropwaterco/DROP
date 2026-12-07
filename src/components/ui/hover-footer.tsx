"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Start the R at the foot of its upright, then trace around to its diagonal leg.
const wordmarkOutlines = [
  "M22 75V25H42C55 25 62 31 62 41C62 49 58 54 51 56L65 75H53L41 57H32V75Z",
  "M69 75L87 25H99L117 75H106L102 63H84L80 75Z",
  "M118 25H129L137 59L146 25H156L165 59L173 25H184L171 75H160L151 42L142 75H131Z",
  "M213 24C229 24 239 34 239 50S229 76 213 76S187 66 187 50S197 24 213 24Z",
  "M247 25H257V55C257 63 261 67 268 67S279 63 279 55V25H289V55C289 69 281 76 268 76S247 69 247 55Z",
  "M297 60H307C308 65 312 67 319 67C326 67 329 65 329 61C329 57 325 56 316 54C304 51 298 48 298 39C298 30 306 24 318 24C330 24 337 30 338 39H328C327 35 324 33 318 33C312 33 308 35 308 38C308 42 313 43 321 45C333 48 339 51 339 61C339 70 332 76 319 76C306 76 298 70 297 60Z",
  // Raised trademark mark beside the large footer name.
  "M340 20H349V22H345.5V29H343.5V22H340Z",
  "M351 29V20H353L356 26L359 20H361V29H359V24L356 29L353 24V29Z",
  "M350 64A6 6 0 1 1 350 76A6 6 0 1 1 350 64Z",
];

const letterCounters = [
  "M32 34H42C49 34 52 36 52 41S49 48 42 48H32Z",
  "M87 54H99L93 36Z",
  "M213 33C203 33 198 39 198 50S203 67 213 67S228 61 228 50S223 33 213 33Z",
];

export const TextHoverEffect = ({
  text,
  duration,
  className,
}: {
  text: string;
  duration?: number;
  automatic?: boolean;
  className?: string;
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (svgRef.current && cursor.x !== null && cursor.y !== null) {
      const svgRect = svgRef.current.getBoundingClientRect();
      if (svgRect.width > 0 && svgRect.height > 0) {
        const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
        const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
        setMaskPosition({
          cx: `${cxPercentage}%`,
          cy: `${cyPercentage}%`,
        });
      }
    }
  }, [cursor.x, cursor.y]);

  return (
    <svg
      ref={svgRef}
      role="img"
      aria-label={text}
      width="100%"
      height="100%"
      viewBox="0 0 380 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className={cn("select-none uppercase cursor-pointer", className)}
    >
      <defs>
        <motion.radialGradient
          id="revealMask"
          gradientUnits="userSpaceOnUse"
          r="20%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration: duration ?? 0, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id="textMask">
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#revealMask)"
          />
        </mask>
      </defs>
      <g fill="none" strokeWidth="0.45" stroke="#8b5cf6" strokeOpacity="0.55" className="footer-outline-glow">
        {[...wordmarkOutlines, ...letterCounters].map((outline) => (
          <path key={outline} d={outline} />
        ))}
      </g>
      <g fill="none" stroke="#8b5cf6" strokeWidth="0.8" strokeLinecap="round" className="footer-running-light">
        {wordmarkOutlines.map((outline) => (
          <g key={outline}>
            <path d={outline} pathLength="100" className="footer-light-trail" />
            <path d={outline} pathLength="100" className="footer-light-core" />
          </g>
        ))}
      </g>
      {hovered && (
        <g fill="none" stroke="#8b5cf6" strokeWidth="0.45" opacity="0.5" className="footer-hover-glow" mask="url(#textMask)">
          {[...wordmarkOutlines, ...letterCounters].map((outline) => (
            <path key={outline} d={outline} />
          ))}
        </g>
      )}
    </svg>
  );
};

export const FooterBackgroundGradient = ({ theme = "default" }: { theme?: "default" | "olive" }) => {
  const backgroundStyle = theme === "olive" 
    ? "radial-gradient(125% 125% at 50% 10%, #1B2A22 60%, #0A120E 100%)"
    : "radial-gradient(125% 125% at 50% 10%, #000000 50%, #1A0B2E 100%)";

  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        background: backgroundStyle,
      }}
    />
  );
};
