import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Brand Icon: Mary and the Blessed Sacrament
 * Establishing image from the Blessed Sacrament in Niepokalanów, Poland:
 * Slim-looking Mary outline without the circle around Mary (which made it look fat).
 * Depicts her slender veiled head, slim graceful silhouette, her open hands
 * flanking the Blessed Sacrament, and radiating Eucharistic Monstrance.
 */
/**
 * Brand Icon: Mary and the Blessed Sacrament
 * Establishing image from the Blessed Sacrament in Niepokalanów, Poland:
 * - Beautifully contoured veiled head bowed in adoration (no fat circle)
 * - Distinct, visible arms and reverent hands cupping the Blessed Sacrament
 * - Graceful tapered lower torso narrowing down toward a slender sacred base
 * - Radiant Eucharistic Monstrance in the center
 */
export const MaryAndBlessedSacramentIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg 
    viewBox="0 0 32 32" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.35" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {/* Circular Halo behind Mary's head */}
    <circle cx="16" cy="5" r="4.2" strokeWidth="0.9" opacity="0.65" className="text-amber-300" />

    {/* IMPROVED SHAPE OF MARY'S HEAD and VEIL: Graceful, serene, gently inclined oval head */}
    <path 
      d="M16 2.2c-2.2 0-3.8 1.4-3.8 3.4 0 1.5.8 2.8 1.8 3.6" 
      strokeWidth="1.3" 
    />
    <path 
      d="M16 2.2c2.2 0 3.8 1.4 3.8 3.4 0 1.5-.8 2.8-1.8 3.6" 
      strokeWidth="1.3" 
    />
    {/* Delicate face profile inclined in peaceful contemplation */}
    <path 
      d="M14.8 4.2c.3-.5.8-.7 1.3-.6.6.1.9.6.9 1.2 0 .6-.4 1.2-.8 1.5" 
      strokeWidth="1.0" 
    />

    {/* MARY'S ARMS AND HANDS: Clearly visible, graceful sleeves, arms and joined/reverencing hands */}
    {/* Left Arm: From left shoulder (12.2, 9.2) to elbow (9.5, 15) and forearm reaching to center */}
    <path d="M12.2 9.2c-1.6 1.4-2.7 3.5-2.7 5.8 0 1.4.5 2.5 1.5 3.2" strokeWidth="1.3" />
    <path d="M11 18.2l2.6-.4c.8-.1 1.4-.6 1.7-1.3l.5-1.2" strokeWidth="1.2" />
    {/* Left Hand: Slender fingers cupping/adoring the Blessed Sacrament */}
    <path d="M14.5 14.8c.2-.5.5-.8.9-.7.4.1.5.5.3 1.0-.3.7-.8 1.2-1.3 1.5" strokeWidth="1.1" />

    {/* Right Arm: From right shoulder (19.8, 9.2) to elbow (22.5, 15) and forearm reaching to center */}
    <path d="M19.8 9.2c1.6 1.4 2.7 3.5-2.7 5.8 0 1.4.5 2.5-1.5 3.2" strokeWidth="1.3" />
    <path d="M21 18.2l-2.6-.4c-.8-.1-1.4-.6-1.7-1.3l-.5-1.2" strokeWidth="1.2" />
    {/* Right Hand: Slender fingers cupping/adoring the Blessed Sacrament */}
    <path d="M17.5 14.8c-.2-.5-.5-.8-.9-.7-.4.1-.5.5-.3 1.0.3.7.8 1.2 1.3 1.5" strokeWidth="1.1" />

    {/* THE BLESSED SACRAMENT and RADIANT MONSTRANCE: Held at center */}
    {/* Monstrance outer glory circle */}
    <circle cx="16" cy="16.5" r="2.8" strokeWidth="1.3" className="text-amber-300" />
    {/* Radiant starburst rays */}
    <path d="M16 12.6v-1.2M16 20.4v1.2M12.1 16.5h-1.2M21.1 16.5h-1.2M13.2 13.7l-.8-.8M19.6 19.3l-.8-.8M13.2 19.3l-.8.8M19.6 13.7l-.8.8" strokeWidth="0.85" />
    {/* The Sacred Host inside - bright white with sacred cross */}
    <circle cx="16" cy="16.5" r="1.4" strokeWidth="0.7" fill="#FFFFFF" stroke="#D4A373" />
    <path d="M16 15.7v1.6M15.2 16.5h1.6" stroke="#B45309" strokeWidth="0.6" strokeLinecap="round" />
    {/* Monstrance stem and base */}
    <path d="M15.4 19.3v1.8h1.2v-1.8" strokeWidth="1.0" />
    <path d="M14.2 21.1h3.6" strokeWidth="1.1" />

    {/* LOWER TORSO SUPPOSED TO TAPER: Slender waist tapering inward toward the bottom base */}
    {/* Left outer silhouette tapering inward from waist (11.5, 18.5) down to slender base (14.2, 30) */}
    <path d="M11.5 18.5c.6 3.2 1.8 7.2 2.7 11.5" strokeWidth="1.3" />
    {/* Right outer silhouette tapering inward from waist (20.5, 18.5) down to slender base (17.8, 30) */}
    <path d="M20.5 18.5c-.6 3.2-1.8 7.2-2.7 11.5" strokeWidth="1.3" />

    {/* Slender tapered pedestal base */}
    <path d="M14.2 30c1.2.3 2.4.3 3.6 0" strokeWidth="1.3" />
    {/* Central vertical flowing fold running down the tapered torso */}
    <path d="M16 21.8v8" strokeWidth="0.9" opacity="0.75" />
    <path d="M14.8 23c.3 2.2.6 4.5.8 6.8" strokeWidth="0.75" opacity="0.5" />
    <path d="M17.2 23c-.3 2.2-.6 4.5-.8 6.8" strokeWidth="0.75" opacity="0.5" />
  </svg>
);

/**
 * Main App Icon: Golden Monstrance with a White Host in the Middle
 * - Majestic golden solar rays (sunburst) radiating outward
 * - Ornate cross crowning the monstrance
 * - Outer golden lunette ring holding the sacred luna
 * - Brilliant pure white Consecrated Host in the center with delicate holy cross embossing
 * - Sculpted golden knop / node and flared tiered altar base
 */
export const GoldenMonstranceIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg 
    viewBox="0 0 32 32" 
    fill="none" 
    className={className}
    aria-label="Golden Monstrance with White Host"
  >
    <defs>
      <linearGradient id="monstranceGoldMain" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="30%" stopColor="#F59E0B" />
        <stop offset="65%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#92400E" />
      </linearGradient>
      <linearGradient id="monstranceStemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#D97706" />
        <stop offset="50%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
      <radialGradient id="sacredWhiteHost" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="85%" stopColor="#FDFEFE" />
        <stop offset="100%" stopColor="#E2E8F0" />
      </radialGradient>
      <filter id="goldHostAura" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="0" stdDeviation="0.8" floodColor="#FBBF24" floodOpacity="0.8" />
      </filter>
      {/* Divine Mercy Red Blood Ray Gradients (Left Stream per user instruction) */}
      <linearGradient id="divineMercyRedGrad" x1="60%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#EF4444" stopOpacity="0.95" />
        <stop offset="50%" stopColor="#DC2626" stopOpacity="0.80" />
        <stop offset="100%" stopColor="#991B1B" stopOpacity="0.25" />
      </linearGradient>
      {/* Divine Mercy Pale Water Ray Gradients (Right Stream per user instruction) */}
      <linearGradient id="divineMercyPaleGrad" x1="40%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
        <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.80" />
        <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.25" />
      </linearGradient>
    </defs>

    {/* DIVINE MERCY LOWER RAYS: Streaming downward from the Sacred Host / Heart of Christ */}
    {/* 1. Red Ray Stream (Blood of Christ / Holy Eucharist) on the LEFT per user request */}
    <path 
      d="M15 14L3.5 31.5h8.5l3.2-17.5z" 
      fill="url(#divineMercyRedGrad)" 
      opacity="0.45" 
    />
    <g stroke="url(#divineMercyRedGrad)" strokeLinecap="round">
      <line x1="15" y1="15" x2="4.5" y2="31" strokeWidth="1.3" />
      <line x1="15.2" y1="15.5" x2="8" y2="31.2" strokeWidth="1.1" />
      <line x1="15.5" y1="16" x2="11.5" y2="31.5" strokeWidth="0.9" />
    </g>

    {/* 2. Pale Ray Stream (Water of Baptism / Justification) on the RIGHT per user request */}
    <path 
      d="M17 14L28.5 31.5h-8.5l-3.2-17.5z" 
      fill="url(#divineMercyPaleGrad)" 
      opacity="0.40" 
    />
    <g stroke="url(#divineMercyPaleGrad)" strokeLinecap="round">
      <line x1="17" y1="15" x2="27.5" y2="31" strokeWidth="1.3" />
      <line x1="16.8" y1="15.5" x2="24" y2="31.2" strokeWidth="1.1" />
      <line x1="16.5" y1="16" x2="20.5" y2="31.5" strokeWidth="0.9" />
    </g>

    {/* Radiant golden sunburst rays: mathematically equidistant and of the exact same size around (16, 13) */}
    <g stroke="url(#monstranceGoldMain)" strokeWidth="1.2" strokeLinecap="round">
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(-120 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(-105 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(-90 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(-75 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(-60 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(-45 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(-30 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(-15 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(15 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(30 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(45 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(60 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(75 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(90 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(105 16 13)" />
      <line x1="16" y1="1.0" x2="16" y2="5.8" transform="rotate(120 16 13)" />
    </g>

    {/* Top Cross crowning the Monstrance */}
    <path 
      d="M16 1v3.4M14.6 2.4h2.8" 
      stroke="#FEF08A" 
      strokeWidth="1.35" 
      strokeLinecap="round" 
    />

    {/* Outer ornate golden lunette ring */}
    <circle 
      cx="16" 
      cy="13" 
      r="6.2" 
      stroke="url(#monstranceGoldMain)" 
      strokeWidth="1.8" 
      fill="none" 
    />

    {/* Inner golden rim of the Luna */}
    <circle 
      cx="16" 
      cy="13" 
      r="4.6" 
      stroke="#FDE047" 
      strokeWidth="0.8" 
      fill="none" 
    />

    {/* THE WHITE HOST IN THE MIDDLE: Pure, immaculate, luminous Consecrated Host */}
    <circle 
      cx="16" 
      cy="13" 
      r="3.8" 
      fill="url(#sacredWhiteHost)" 
      stroke="#D4A373" 
      strokeWidth="0.7" 
      filter="url(#goldHostAura)"
    />

    {/* Monstrance Stem and Node (Knop) */}
    <path 
      d="M14.8 19.2h2.4v1.8h-2.4z" 
      fill="url(#monstranceStemGrad)" 
    />
    <ellipse 
      cx="16" 
      cy="22.2" 
      rx="2.2" 
      ry="1.4" 
      fill="url(#monstranceGoldMain)" 
      stroke="#FDE047" 
      strokeWidth="0.6" 
    />
    <path 
      d="M15.2 23.6h1.6v2.2h-1.6z" 
      fill="url(#monstranceStemGrad)" 
    />

    {/* Flared Monstrance Altar Pedestal with stepped tiers */}
    <path 
      d="M12.4 28.4c.8-1.7 2.2-2.6 3.6-2.6s2.8.9 3.6 2.6l1.2 1.8H11.2l1.2-1.8z" 
      fill="url(#monstranceGoldMain)" 
      stroke="#FDE047" 
      strokeWidth="0.7" 
    />
    <rect 
      x="10.5" 
      y="30" 
      width="11" 
      height="1.3" 
      rx="0.6" 
      fill="#B45309" 
      stroke="#FEF08A" 
      strokeWidth="0.5" 
    />
  </svg>
);

/**
 * Saint of the Day icon: A head and a halo, but without eyes, nose, ears, and mouth.
 * Displays a serene head silhouette in front of a circular halo behind the head.
 * When hovered on, the halo slowly increases in size and glows.
 */
export const SaintWithHaloIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Saint with Halo"
  >
    {/* Circular Halo BEHIND the head (slowly increases in size and glows on hover) */}
    <g className="sanctum-saint-halo">
      <circle
        cx="12"
        cy="9"
        r="7.2"
        fill="#FEF08A"
        stroke="none"
        className="sanctum-saint-halo-aura"
      />
      <circle 
        cx="12" 
        cy="9" 
        r="7" 
        stroke="currentColor" 
        strokeWidth="1.6" 
        className="sanctum-saint-halo-ring"
      />
      <circle 
        cx="12" 
        cy="9" 
        r="5.6" 
        stroke="currentColor" 
        strokeWidth="0.9" 
        opacity="0.6" 
        className="sanctum-saint-halo-inner"
      />
    </g>
    
    {/* Serene Head ONLY in front of the halo - smooth silhouette WITHOUT eyes, nose, ears, or mouth */}
    <path 
      d="M12 7.5c-2.4 0-4.2 1.8-4.2 4.2 0 2.2 1.5 4.3 3.4 5.3.5.2 1.1.2 1.6 0 1.9-1 3.4-3.1 3.4-5.3 0-2.4-1.8-4.2-4.2-4.2z" 
      stroke="currentColor" 
      strokeWidth="1.8" 
      fill="currentColor" 
      fillOpacity="0.12" 
    />
  </svg>
);

/**
 * 2. Reflection icon: Outline of Auguste Rodin's "The Thinker" (Le Penseur)
 * When not hovered on, the figure is sitting upright on the pedestal;
 * when hovered on, it slowly bends forward into its contemplative Thinker position.
 */
export const RightFacingQuoteIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.75" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Rodin's The Thinker — Reflection"
  >
    {/* Head: upright by default, bows forward in contemplation on hover */}
    <circle
      cx="9.4"
      cy="3.8"
      r="2.1"
      className="sanctum-thinker-head"
    />

    {/* Neck, shoulders, and spine down to seated hip: upright by default, arches forward on hover */}
    <path
      d="M 8.8 6.2 C 8.4 8.4 8.2 10.8 8.2 13.0 C 8.2 14.4 8.3 15.2 8.6 15.6"
      className="sanctum-thinker-spine"
    />

    {/* Upper arm and forearm: resting on lap when upright, propping chin on knee when bent on hover */}
    <path
      d="M 9.0 7.4 L 10.2 12.6 L 14.4 13.4"
      className="sanctum-thinker-arm"
    />

    {/* Seated thigh extending to knee, and lower leg descending to foot on pedestal */}
    <path d="M8.6 15.6L15.4 13.8L14.4 20.4" />

    {/* Second leg / calf in subtle relief behind */}
    <path d="M12.2 14.8L11.5 20.4" strokeWidth="1.4" opacity="0.8" />

    {/* Sculpted rock pedestal base beneath the seated figure */}
    <path d="M4.5 16.0H8.8V20.5H17.5" />
    <line x1="3.8" y1="20.5" x2="19.2" y2="20.5" />
  </svg>
);

export const RodinThinkerIcon = RightFacingQuoteIcon;
export const ReflectionIcon = RightFacingQuoteIcon;

/**
 * 3. Catechism icon: Wooden scroll rollers closed when not hovered,
 * smoothly unrolling open to reveal the Catechism parchment and cross on hover.
 */
export const BetterScrollIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.75" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Catechism Scroll"
  >
    {/* Unrolled Parchment Body, Sacred Cross & Doctrinal Lines (hidden/collapsed when closed, unfurls gradually on hover) */}
    <g className="sanctum-scroll-parchment">
      {/* Flat straight parchment sheet between the two wooden rollers (y=5.7 to y=18.3, centered at y=12) */}
      <line x1="5.8" y1="5.7" x2="5.8" y2="18.3" strokeWidth="1.6" />
      <line x1="18.2" y1="5.7" x2="18.2" y2="18.3" strokeWidth="1.6" />
      <rect x="5.8" y="5.7" width="12.4" height="12.6" fill="currentColor" fillOpacity="0.06" stroke="none" />

      {/* Sacred Cross on Catechism scroll */}
      <line x1="12" y1="7.6" x2="12" y2="13.2" strokeWidth="1.6" />
      <line x1="9.6" y1="9.6" x2="14.4" y2="9.6" strokeWidth="1.6" />

      {/* Straight doctrinal teaching lines */}
      <line x1="8.6" y1="15.0" x2="15.4" y2="15.0" strokeWidth="1.3" />
      <line x1="8.6" y1="16.8" x2="13.6" y2="16.8" strokeWidth="1.3" />
    </g>

    {/* Top Wooden Scroll Roller & Turned Finials (closed at center by default, rolls up on hover) */}
    <g className="sanctum-scroll-top">
      {/* Left & right wooden dowel spindles */}
      <line x1="2.8" y1="4.5" x2="5.2" y2="4.5" strokeWidth="1.9" />
      <line x1="18.8" y1="4.5" x2="21.2" y2="4.5" strokeWidth="1.9" />
      {/* Turned wooden finials */}
      <circle cx="2.5" cy="4.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="21.5" cy="4.5" r="1.2" fill="currentColor" stroke="none" />
      {/* Wooden scroll roller barrel */}
      <rect
        x="5.2"
        y="3.3"
        width="13.6"
        height="2.4"
        rx="1.1"
        fill="currentColor"
        fillOpacity="0.18"
        strokeWidth="1.65"
      />
    </g>

    {/* Bottom Wooden Scroll Roller & Turned Finials (closed at center by default, rolls down on hover) */}
    <g className="sanctum-scroll-bottom">
      {/* Left & right wooden dowel spindles */}
      <line x1="2.8" y1="19.5" x2="5.2" y2="19.5" strokeWidth="1.9" />
      <line x1="18.8" y1="19.5" x2="21.2" y2="19.5" strokeWidth="1.9" />
      {/* Turned wooden finials */}
      <circle cx="2.5" cy="19.5" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="21.5" cy="19.5" r="1.2" fill="currentColor" stroke="none" />
      {/* Wooden scroll roller barrel */}
      <rect
        x="5.2"
        y="18.3"
        width="13.6"
        height="2.4"
        rx="1.1"
        fill="currentColor"
        fillOpacity="0.18"
        strokeWidth="1.65"
      />
    </g>
  </svg>
);

export const ScrollWithoutBendsIcon = BetterScrollIcon;

/**
 * 4. Wisdom of the Saints icon: Front-facing Holy Spirit Dove modeled after
 * the St. Ann Parish church baptistery fresco (https://www.stannparish.org/blog-post/dove-kd2dg):
 * - Circular radiant halo behind the dove's head
 * - Front-facing head with downward-pointing beak and smooth breast
 * - Two wings only, horizontally extended with pronounced, layered flight feathers
 * - Beautiful fanned tail feathers descending beneath the body
 */
export const DoveWithHaloIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.6" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Holy Spirit Dove — Wisdom of the Saints"
  >
    <g className="sanctum-dove-body">
      {/* Circular radiant halo behind the head */}
      <circle 
        cx="12" 
        cy="7" 
        r="4.2" 
        strokeWidth="1.15" 
        stroke="currentColor" 
        opacity="0.85" 
      />
      {/* Subtle celestial glory rays radiating from halo */}
      <g stroke="currentColor" strokeWidth="0.85" opacity="0.65">
        <line x1="12" y1="1.6" x2="12" y2="2.7" />
        <line x1="8.2" y1="3.2" x2="9.0" y2="4.0" />
        <line x1="15.8" y1="3.2" x2="15.0" y2="4.0" />
        <line x1="6.8" y1="7.0" x2="7.7" y2="7.0" />
        <line x1="17.2" y1="7.0" x2="16.3" y2="7.0" />
      </g>

      {/* Left Wing: Extended horizontally with pronounced primary and secondary feathers */}
      <g className="sanctum-dove-wing-left">
        <path 
          d="M10.8 8.4 C7.8 7.5 4.5 7.6 1.2 9.0 c1.1 1.4 2.2 2.3 3.4 2.8-.2.7.2 1.3.8 1.7.8.5 1.7.6 2.6.6.6.6 1.4.9 2.2.9" 
          strokeWidth="1.6" 
        />
        {/* Left wing internal feather contour lines */}
        <path d="M4.6 11.8 c2.0-.4 4.0-.8 6.0-1.1" strokeWidth="1.0" opacity="0.65" />
        <path d="M7.4 13.5 c1.1-.3 2.2-.6 3.2-.8" strokeWidth="0.85" opacity="0.5" />
      </g>

      {/* Right Wing: Extended horizontally with pronounced primary and secondary feathers */}
      <g className="sanctum-dove-wing-right">
        <path 
          d="M13.2 8.4 C16.2 7.5 19.5 7.6 22.8 9.0 c-1.1 1.4-2.2 2.3-3.4 2.8.2.7-.2 1.3-.8 1.7-.8.5-1.7.6-2.6.6-.6.6-1.4.9-2.2.9" 
          strokeWidth="1.6" 
        />
        {/* Right wing internal feather contour lines */}
        <path d="M19.4 11.8 c-2.0-.4-4.0-.8-6.0-1.1" strokeWidth="1.0" opacity="0.65" />
        <path d="M16.6 13.5 c-1.1-.3-2.2-.6-3.2-.8" strokeWidth="0.85" opacity="0.5" />
      </g>

      {/* Front-facing Head and downward beak */}
      <path 
        d="M10.8 6.8c0-1.0.5-1.7 1.2-1.7s1.2.7 1.2 1.7c0 .5-.3 1.0-.6 1.3L12 9.5l-.6-1.4c-.4-.3-.6-.8-.6-1.3Z" 
        strokeWidth="1.5" 
        fill="currentColor" 
        fillOpacity="0.12" 
      />
      <path d="M11.5 7.6L12 8.9L12.5 7.6" strokeWidth="1.2" />

      {/* Smooth Dove Breast / Torso facing front */}
      <path 
        d="M10.2 14.0 c-.1 1.6.7 2.8 1.8 3.2 1.1-.4 1.9-1.6 1.8-3.2" 
        strokeWidth="1.5" 
        fill="currentColor" 
        fillOpacity="0.08" 
      />

      {/* Fanned Tail Feathers descending beneath the body */}
      <path 
        d="M10.8 17.2 L8.8 21.8 c2.0.7 4.4.7 6.4 0 L13.2 17.2" 
        strokeWidth="1.6" 
      />
      {/* Center tail quill and feather splits */}
      <line x1="12" y1="17.2" x2="12" y2="22.2" strokeWidth="1.2" />
      <line x1="10.4" y1="19.5" x2="9.6" y2="21.5" strokeWidth="0.9" opacity="0.6" />
      <line x1="13.6" y1="19.5" x2="14.4" y2="21.5" strokeWidth="0.9" opacity="0.6" />
    </g>
  </svg>
);

// Backward-compatible alias
export const BulbWithHaloIcon = DoveWithHaloIcon;

/**
 * 5. Treasury of Prayers icon: Two books standing, and a third book leaning ON the second book.
 * When hovered on, the books turn once and seamlessly become two hands joined in prayer.
 */
export const ThreePrayerBooksIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Treasury of Prayers — Books Turning into Hands Joined in Prayer"
  >
    {/* Resting State: Three Prayer Books (turns to edge-on at 50% of hover animation) */}
    <g className="sanctum-treasury-books">
      {/* Shelf line / base */}
      <line x1="2" y1="21" x2="22" y2="21" strokeWidth="1.8" />

      {/* Book 1: Standing upright on the left */}
      <rect x="4" y="5.5" width="3.5" height="15.5" rx="0.6" strokeWidth="1.6" />
      <line x1="5.7" y1="8.5" x2="5.7" y2="13.5" strokeWidth="1.2" />

      {/* Book 2: Standing upright beside Book 1 */}
      <rect x="8.5" y="4" width="3.5" height="17" rx="0.6" strokeWidth="1.6" />
      <line x1="10.2" y1="7" x2="10.2" y2="12" strokeWidth="1.2" />
      <path d="M10.2 14v4l1-1 1 1v-4" strokeWidth="1.1" />

      {/* Book 3: Leaning ON Book 2 (tilted left toward Book 2, resting against it) */}
      <g transform="rotate(-18 19 21)">
        <rect x="13.5" y="4.5" width="3.5" height="16.5" rx="0.6" strokeWidth="1.6" />
        <line x1="15.2" y1="7.5" x2="15.2" y2="12.5" strokeWidth="1.2" />
      </g>
    </g>

    {/* Hover State: Two Hands Joined in Prayer with Visible Forearms (emerges seamlessly from the 50% midpoint of the single turn) */}
    <g className="sanctum-treasury-praying-hands">
      {/* Soft warm fill inside the joined hands */}
      <path
        d="M12 2.2 C10.7 2.4, 9.7 3.5, 9.1 5.5 L7.8 10.2 C7.4 11.6, 7.7 12.9, 8.4 13.8 L11.4 14.2 L12 14.2 L12.6 14.2 L15.6 13.8 C16.3 12.9, 16.6 11.6, 16.2 10.2 L14.9 5.5 C14.3 3.5, 13.3 2.4, 12 2.2 Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="none"
      />

      {/* Center line where the two palms and fingers press together in prayer */}
      <line x1="12" y1="2.2" x2="12" y2="14.2" strokeWidth="1.5" />

      {/* Left Hand: joined fingertips, back of hand, and thumb */}
      <path
        d="M12 2.2 C10.7 2.4, 9.7 3.5, 9.1 5.5 L7.8 10.2 C7.4 11.6, 7.7 12.9, 8.4 13.8"
        strokeWidth="1.75"
      />
      <path
        d="M12 6.8 C10.7 7.3, 9.8 8.5, 9.7 10.2 C9.6 11.4, 10.4 12.4, 12 13.0"
        strokeWidth="1.35"
      />

      {/* Right Hand: joined fingertips, back of hand, and thumb */}
      <path
        d="M12 2.2 C13.3 2.4, 14.3 3.5, 14.9 5.5 L16.2 10.2 C16.6 11.6, 16.3 12.9, 15.6 13.8"
        strokeWidth="1.75"
      />
      <path
        d="M12 6.8 C13.3 7.3, 14.2 8.5, 14.3 10.2 C14.4 11.4, 13.6 12.4, 12 13.0"
        strokeWidth="1.35"
      />

      {/* Left Forearm Outline: distinct outer and inner forearm borders extending down from the left wrist */}
      <path
        d="M8.4 13.8 L4.6 21.6 L8.4 21.6 L11.4 14.2 Z"
        fill="currentColor"
        fillOpacity="0.1"
        strokeWidth="1.7"
      />

      {/* Right Forearm Outline: distinct outer and inner forearm borders extending down from the right wrist */}
      <path
        d="M15.6 13.8 L19.4 21.6 L15.6 21.6 L12.6 14.2 Z"
        fill="currentColor"
        fillOpacity="0.1"
        strokeWidth="1.7"
      />
    </g>
  </svg>
);

// Backward-compatible alias
export const PrayingHandsIcon = ThreePrayerBooksIcon;

/**
 * 6. Rosary and Chaplet icon: A ten-bead Rosary. The Chaplet at the left, and the Rosary at the right.
 * When hovered on, the front beads successively change color from yellow to dark brown.
 */
export const RosaryAndChapletIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Chaplet and Rosary — Ten-Bead Rosary"
  >
    {/* Connecting cord loop (rendered behind the front beads) */}
    <path d="M8 4c2.5-1.5 5.5-1.5 8 0" strokeWidth="1" strokeDasharray="1 1" />
    <path d="M4.5 11c0-2 .5-3 1-4" strokeWidth="1" />
    <path d="M19.5 11c0-2-.5-3-1-4" strokeWidth="1" />
    <path d="M6 14.5c1 1.5 2 2 3 2.5" strokeWidth="1" />
    <path d="M18 14.5c-1 1.5-2 2-3 2.5" strokeWidth="1" />

    {/* Centerpiece Medallion */}
    <circle cx="12" cy="17.5" r="1.5" fill="currentColor" />

    {/* Crucifix hanging down from centerpiece */}
    <path d="M12 19v4.5" strokeWidth="1.8" />
    <path d="M10 21h4" strokeWidth="1.8" />

    {/* 10 Front Beads around the loop (successively change from yellow to dark brown on hover): */}
    {/* Left 5 beads: The Chaplet (bottom-left up to top-left) */}
    <circle cx="9" cy="17" r="1.55" fill="currentColor" strokeWidth="0.65" className="sanctum-rosary-bead sanctum-rosary-bead-1" />
    <circle cx="6" cy="14.5" r="1.55" fill="currentColor" strokeWidth="0.65" className="sanctum-rosary-bead sanctum-rosary-bead-2" />
    <circle cx="4.5" cy="11" r="1.55" fill="currentColor" strokeWidth="0.65" className="sanctum-rosary-bead sanctum-rosary-bead-3" />
    <circle cx="5.5" cy="7" r="1.55" fill="currentColor" strokeWidth="0.65" className="sanctum-rosary-bead sanctum-rosary-bead-4" />
    <circle cx="8" cy="4" r="1.55" fill="currentColor" strokeWidth="0.65" className="sanctum-rosary-bead sanctum-rosary-bead-5" />

    {/* Right 5 beads: The Holy Rosary (top-right down to bottom-right) */}
    <circle cx="16" cy="4" r="1.55" fill="currentColor" strokeWidth="0.65" className="sanctum-rosary-bead sanctum-rosary-bead-6" />
    <circle cx="18.5" cy="7" r="1.55" fill="currentColor" strokeWidth="0.65" className="sanctum-rosary-bead sanctum-rosary-bead-7" />
    <circle cx="19.5" cy="11" r="1.55" fill="currentColor" strokeWidth="0.65" className="sanctum-rosary-bead sanctum-rosary-bead-8" />
    <circle cx="18" cy="14.5" r="1.55" fill="currentColor" strokeWidth="0.65" className="sanctum-rosary-bead sanctum-rosary-bead-9" />
    <circle cx="15" cy="17" r="1.55" fill="currentColor" strokeWidth="0.65" className="sanctum-rosary-bead sanctum-rosary-bead-10" />
  </svg>
);

/**
 * 7. Marian Apparitions icon: Saint Bernadette (child) and Our Lady of Lourdes.
 * The kneeling child appears first in prayer at the grotto; then the Blessed Virgin Mary
 * appears in radiant celestial light with her halo, flowing veil, blue sash, golden roses,
 * and hands joined in prayer with her golden Rosary.
 */
export const MaryPrayingOutlineIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Marian Apparitions — Saint Bernadette and the Blessed Virgin Mary"
  >
    {/* Subtle Grotto Rock Arch & Riverbank Ground */}
    <path 
      d="M10.2 1.5 C16.5 1.0, 22.8 4.5, 22.8 12.0 C22.8 17.5, 20.5 21.5, 17.5 22.5" 
      stroke="currentColor" 
      strokeWidth="0.85" 
      opacity="0.3" 
      strokeDasharray="1.5 2" 
    />
    <path d="M1.2 22.4c3.8-.4 8.2-.4 11.8 0" strokeWidth="1.2" opacity="0.6" />

    {/* 1. First: The Young Lady (14-year-old Saint Bernadette) clearly kneeling in prayer */}
    <g className="sanctum-lourdes-bernadette">
      {/* Flowing feminine hair & white Pyrenean headscarf/capeline draping down her back */}
      <path
        d="M6.2 8.9 C4.4 8.9, 3.1 10.3, 2.9 12.6 C2.8 13.9, 3.1 15.1, 3.7 15.8 L5.3 15.2 C5.0 13.8, 5.1 12.0, 6.2 10.6 Z"
        fill="#FFFFFF"
        fillOpacity="0.9"
        stroke="#E2E8F0"
        strokeWidth="0.95"
      />
      {/* Long dark hair tress beneath headscarf */}
      <path
        d="M4.6 11.4 C3.9 12.8, 3.8 14.5, 4.2 15.9"
        stroke="#78350F"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Young lady's serene head tilted upward toward Our Lady */}
      <circle
        cx="6.3"
        cy="10.7"
        r="1.6"
        fill="#FEF3C7"
        stroke="#D97706"
        strokeWidth="0.85"
      />

      {/* Slender neck, modest white shawl (fichu), and fitted feminine bodice */}
      <path
        d="M5.0 12.4 L7.1 12.4 L7.4 16.0 L4.7 16.0 Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      {/* Crossed white shawl over shoulders */}
      <path
        d="M4.9 12.4 C5.5 13.6, 6.4 14.2, 7.3 14.5"
        stroke="#FFFFFF"
        strokeWidth="1.05"
      />

      {/* Unmistakable Kneeling Posture:
          - Front knee planted on the ground at (8.0, 21.8)
          - Long flared skirt & lower legs folded horizontally backward along the ground to (1.9, 21.8)
          - Tucked foot visible at the back left (1.3, 20.5 -> 1.6, 22.1) */}
      <path
        d="M4.7 16.0 L7.3 16.0 L8.3 21.8 L1.9 21.8 C1.8 20.5, 2.5 19.4, 4.1 18.8 Z"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Clear knee bend & horizontal lower-leg fold line inside the kneeling skirt */}
      <path
        d="M6.8 16.2 L8.1 21.7 L2.1 21.7"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.3 18.9 L6.9 20.6"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.65"
      />
      {/* Petite foot tucked behind the kneeling skirt on the left */}
      <path
        d="M1.9 20.6 C1.2 20.8, 1.1 21.8, 1.8 22.2"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      {/* Bent arm & praying hands lifted reverently toward the Grotto */}
      <path
        d="M6.4 13.2 L7.3 15.1 L9.3 13.3"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.8 13.7 L9.6 12.9"
        stroke="#FEF3C7"
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* Small Rosary dangling from her praying hands */}
      <path d="M9.3 13.5c.25 1.25.15 2.45-.15 3.45" stroke="#FACC15" strokeWidth="0.85" strokeDasharray="0.65 0.75" />
      <circle cx="9.1" cy="17.4" r="0.45" fill="#FEF08A" stroke="none" />
    </g>

    {/* 2. Then: The Blessed Virgin Mary (Our Lady of Lourdes) in her authentic Lourdes colors */}
    <g className="sanctum-lourdes-mary">
      {/* Celestial Golden Halo behind Our Lady of Lourdes */}
      <circle cx="16.2" cy="3.6" r="3.2" fill="#FEF08A" fillOpacity="0.18" stroke="#FACC15" strokeWidth="0.85" />
      <circle cx="16.2" cy="3.6" r="4.0" stroke="#FEF08A" strokeWidth="0.6" strokeDasharray="0.8 1.3" opacity="0.9" />

      {/* Flowing Immaculate White Veil (Maforion) draping over her head and shoulders */}
      <path
        d="M16.2 1.2 C14.1 1.2, 13.0 3.2, 13.2 6.8 C13.3 9.2, 13.6 11.4, 14.0 13.2 L18.4 13.2 C18.8 11.4, 19.1 9.2, 19.2 6.8 C19.4 3.2, 18.3 1.2, 16.2 1.2 Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
        stroke="#F8FAFC"
        strokeWidth="1.1"
      />

      {/* Cascading Immaculate White Gown */}
      <path
        d="M14.4 6.4 L18.0 6.4 L19.3 19.3 C17.3 19.7, 15.1 19.7, 13.1 19.3 Z"
        fill="#FFFFFF"
        fillOpacity="0.96"
        stroke="#E2E8F0"
        strokeWidth="1.05"
      />
      {/* Subtle vertical pleats on the white gown */}
      <path d="M15.4 10.6c-.15 2.6-.3 5.2-.4 8.5" stroke="#CBD5E1" strokeWidth="0.65" />
      <path d="M17.0 10.6c.15 2.6.3 5.2.4 8.5" stroke="#CBD5E1" strokeWidth="0.65" />

      {/* Our Lady's serene face & neck */}
      <path 
        d="M16.2 1.9c-.9 0-1.55.72-1.55 1.7 0 1.05.65 1.85 1.55 1.85s1.55-.8 1.55-1.85c0-.98-.65-1.7-1.55-1.7z" 
        fill="#FEF3C7" 
        stroke="#D97706" 
        strokeWidth="0.75" 
      />

      {/* Distinct Lourdes Sky-Blue Sash around waist with two long flowing blue ribbons */}
      <path
        d="M14.3 9.2 C15.5 9.55, 16.9 9.55, 18.1 9.2"
        stroke="#0284C7"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M14.3 9.2 C15.5 9.55, 16.9 9.55, 18.1 9.2"
        stroke="#38BDF8"
        strokeWidth="1.0"
        strokeLinecap="round"
      />
      {/* Two long Lourdes blue sash tails hanging down the front of the white dress */}
      <path d="M15.5 9.5 L15.1 17.8" stroke="#0284C7" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M16.7 9.5 L17.0 17.8" stroke="#38BDF8" strokeWidth="1.35" strokeLinecap="round" />

      {/* White sleeves & hands joined reverently in prayer at her breast (not outstretched) */}
      <path d="M14.3 6.8 C14.6 7.8, 15.3 8.3, 16.2 7.4" stroke="#CBD5E1" strokeWidth="1.15" />
      <path d="M18.1 6.8 C17.8 7.8, 17.1 8.3, 16.2 7.4" stroke="#CBD5E1" strokeWidth="1.15" />
      <path d="M15.5 7.9 L16.2 6.7 L16.9 7.9 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.7" />

      {/* Lourdes Rosary: Golden chain with white beads hanging from her right arm */}
      <path d="M17.0 7.9c.55 1.4.55 2.8.15 4.1l-.15 1.0" stroke="#FACC15" strokeWidth="0.85" />
      <path d="M17.0 7.9c.55 1.4.55 2.8.15 4.1" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="0.45 0.9" />
      <path d="M17.0 13.0v1.1M16.55 13.55h.9" stroke="#FACC15" strokeWidth="0.75" />

      {/* Two Golden Yellow Roses resting on each of Our Lady's feet */}
      <circle cx="14.7" cy="19.6" r="0.85" fill="#FACC15" stroke="#D97706" strokeWidth="0.45" />
      <circle cx="14.7" cy="19.6" r="0.35" fill="#FEF08A" stroke="none" />
      <circle cx="17.7" cy="19.6" r="0.85" fill="#FACC15" stroke="#D97706" strokeWidth="0.45" />
      <circle cx="17.7" cy="19.6" r="0.35" fill="#FEF08A" stroke="none" />
    </g>
  </svg>
);

/**
 * 8. Novena Tracker icon: Roman numeral IX with flickering fire on the top parts
 * as though the strokes of IX were lit liturgical candles.
 */
export const NovenaHands9Icon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Novena Tracker — Roman Numeral IX Flickering Candles"
  >
    <style>{`
      @keyframes sanctumFlameFlicker1 {
        0%, 100% { transform: translateY(0px) scale(1, 1) rotate(-2.5deg); opacity: 0.98; }
        35% { transform: translateY(-0.25px) scale(0.95, 1.07) rotate(3deg); opacity: 0.84; }
        70% { transform: translateY(0.15px) scale(1.04, 0.95) rotate(-3deg); opacity: 0.94; }
      }
      @keyframes sanctumFlameFlicker2 {
        0%, 100% { transform: translateY(-0.15px) scale(0.97, 1.05) rotate(2.5deg); opacity: 0.9; }
        40% { transform: translateY(0.15px) scale(1.04, 0.95) rotate(-3deg); opacity: 1; }
        75% { transform: translateY(-0.25px) scale(0.95, 1.07) rotate(2deg); opacity: 0.82; }
      }
      @keyframes sanctumFlameFlicker3 {
        0%, 100% { transform: translateY(0.1px) scale(1.03, 0.96) rotate(-2deg); opacity: 0.95; }
        30% { transform: translateY(-0.25px) scale(0.95, 1.06) rotate(3deg); opacity: 0.83; }
        65% { transform: translateY(0.1px) scale(1.03, 0.97) rotate(-2.5deg); opacity: 1; }
      }
      @keyframes sanctumHaloPulse {
        0%, 100% { opacity: 0.14; transform: scale(0.95); }
        50% { opacity: 0.28; transform: scale(1.08); }
      }
      .sanctum-flame-1,
      .sanctum-flame-2,
      .sanctum-flame-3 {
        transform-box: fill-box;
        transform-origin: 50% 100%;
      }
      .sanctum-halo-1,
      .sanctum-halo-2,
      .sanctum-halo-3 {
        transform-box: fill-box;
        transform-origin: 50% 50%;
        opacity: 0.14;
      }
      .group:hover .sanctum-flame-1,
      svg:hover .sanctum-flame-1 {
        animation: sanctumFlameFlicker1 1.2s infinite ease-in-out;
      }
      .group:hover .sanctum-flame-2,
      svg:hover .sanctum-flame-2 {
        animation: sanctumFlameFlicker2 1.2s infinite ease-in-out;
      }
      .group:hover .sanctum-flame-3,
      svg:hover .sanctum-flame-3 {
        animation: sanctumFlameFlicker3 1.2s infinite ease-in-out;
      }
      .group:hover .sanctum-halo-1,
      svg:hover .sanctum-halo-1 {
        animation: sanctumHaloPulse 1.2s infinite ease-in-out;
      }
      .group:hover .sanctum-halo-2,
      svg:hover .sanctum-halo-2 {
        animation: sanctumHaloPulse 1.2s infinite ease-in-out;
      }
      .group:hover .sanctum-halo-3,
      svg:hover .sanctum-halo-3 {
        animation: sanctumHaloPulse 1.2s infinite ease-in-out;
      }
    `}</style>

    {/* === GENTLE FLICKERING FIRE ON TOP OF "I" (x = 5.5) === */}
    <circle cx="5.5" cy="4.5" r="2.1" fill="#F59E0B" stroke="none" className="sanctum-halo-1" />
    <g className="sanctum-flame-1">
      {/* Outer flickering flame tongue */}
      <path
        d="M5.5 1.1C4.1 2.9 3.6 4.5 3.8 5.8c.2 1.0.9 1.6 1.7 1.6s1.5-.6 1.7-1.6C7.4 4.5 6.9 2.9 5.5 1.1Z"
        fill="#F59E0B"
        fillOpacity="0.7"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Inner white-gold hot flame core */}
      <path
        d="M5.5 3.3c-.5 1.0-.7 1.8-.5 2.5.1.5.3.8.5.8s.4-.3.5-.8c.2-.7 0-1.5-.5-2.5Z"
        fill="#FEF08A"
        stroke="none"
      />
    </g>

    {/* === GENTLE FLICKERING FIRE ON TOP-LEFT OF "X" (x = 12.0) === */}
    <circle cx="12.0" cy="4.5" r="2.1" fill="#F59E0B" stroke="none" className="sanctum-halo-2" />
    <g className="sanctum-flame-2">
      {/* Outer flickering flame tongue */}
      <path
        d="M12.0 1.1C10.6 2.9 10.1 4.5 10.3 5.8c.2 1.0.9 1.6 1.7 1.6s1.5-.6 1.7-1.6c.2-1.3-.3-2.9-1.7-4.7Z"
        fill="#F59E0B"
        fillOpacity="0.7"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Inner white-gold hot flame core */}
      <path
        d="M12.0 3.3c-.5 1.0-.7 1.8-.5 2.5.1.5.3.8.5.8s.4-.3.5-.8c.2-.7 0-1.5-.5-2.5Z"
        fill="#FEF08A"
        stroke="none"
      />
    </g>

    {/* === GENTLE FLICKERING FIRE ON TOP-RIGHT OF "X" (x = 19.0) === */}
    <circle cx="19.0" cy="4.5" r="2.1" fill="#F59E0B" stroke="none" className="sanctum-halo-3" />
    <g className="sanctum-flame-3">
      {/* Outer flickering flame tongue */}
      <path
        d="M19.0 1.1C17.6 2.9 17.1 4.5 17.3 5.8c.2 1.0.9 1.6 1.7 1.6s1.5-.6 1.7-1.6c.2-1.3-.3-2.9-1.7-4.7Z"
        fill="#F59E0B"
        fillOpacity="0.7"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Inner white-gold hot flame core */}
      <path
        d="M19.0 3.3c-.5 1.0-.7 1.8-.5 2.5.1.5.3.8.5.8s.4-.3.5-.8c.2-.7 0-1.5-.5-2.5Z"
        fill="#FEF08A"
        stroke="none"
      />
    </g>

    {/* === CANDLE WICKS === */}
    <line x1="5.5" y1="7.5" x2="5.5" y2="8.8" strokeWidth="1.15" />
    <line x1="12.0" y1="7.5" x2="12.0" y2="8.8" strokeWidth="1.15" />
    <line x1="19.0" y1="7.5" x2="19.0" y2="8.8" strokeWidth="1.15" />

    {/* === TRAJAN ROMAN NUMERAL "IX" (CHISELED BRACKETED SERIFS & CLASSICAL PROPORTIONS) === */}
    <g className="sanctum-trajan-ix" fill="currentColor" stroke="none">
      {/* Trajan "I": Classical Roman column stem with entasis and flared concave bracketed serifs */}
      <path d="M 3.1 8.8 H 7.9 V 9.35 C 6.85 9.35 6.45 9.8 6.4 11.1 L 6.35 15.1 L 6.4 19.1 C 6.45 20.4 6.85 20.85 7.9 20.85 V 21.4 H 3.1 V 20.85 C 4.15 20.85 4.55 20.4 4.6 19.1 L 4.65 15.1 L 4.6 11.1 C 4.55 9.8 4.15 9.35 3.1 9.35 Z" />

      {/* Trajan "X" — Primary monumental down-stroke (top-left 12.0 to bottom-right 19.0) with flared Trajan serifs */}
      <path d="M 9.8 8.8 H 14.3 V 9.35 C 13.35 9.35 13.05 9.65 13.45 10.35 L 19.75 19.65 C 20.15 20.3 20.55 20.85 21.35 20.85 V 21.4 H 16.65 V 20.85 C 17.6 20.85 17.85 20.5 17.45 19.85 L 11.15 10.55 C 10.75 9.9 10.4 9.35 9.8 9.35 Z" />

      {/* Trajan "X" — Secondary slender hairline cross-stroke (top-right 19.0 to bottom-left 12.0) with flared Trajan serifs */}
      <path d="M 16.95 8.8 H 21.05 V 9.35 C 20.25 9.35 19.8 9.75 19.35 10.45 L 12.8 19.85 C 12.35 20.5 12.65 20.85 13.65 20.85 V 21.4 H 9.95 V 20.85 C 10.75 20.85 11.2 20.4 11.65 19.7 L 18.2 10.3 C 18.65 9.65 18.35 9.35 16.95 9.35 Z" />
    </g>
  </svg>
);

// Backward-compatible alias
export const NovenaHands1to9Icon = NovenaHands9Icon;

/**
 * 9. Bible study icon: A Bible with three lines on each side representing highlighting.
 * When hovered on, one highlighter sweeps across one line of the left page, making it very bright.
 */
export const BibleStudyHighlightedIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Bible Commentary — Highlighted Scripture"
  >
    {/* Open Bible Pages Outline */}
    <path d="M12 6.5C10 5 6.5 5 2 6v14c4.5-1 8-1 10 .5 2-1.5 5.5-1.5 10-.5V6c-4.5-1-8-1-10 .5z" strokeWidth="1.8" />
    {/* Center Spine */}
    <line x1="12" y1="6.5" x2="12" y2="20.5" strokeWidth="1.8" />

    {/* Three Base Lines on Left Page */}
    <line x1="4.5" y1="9.5" x2="9.5" y2="9.5" strokeWidth="1.8" />
    <line x1="4.5" y1="12.5" x2="9.5" y2="12.5" strokeWidth="1.8" />
    <line x1="4.5" y1="15.5" x2="8" y2="15.5" strokeWidth="1.8" />

    {/* Very Bright Highlighted Line on Left Page (drawn by the highlighter on hover) */}
    <line
      x1="4.5"
      y1="9.5"
      x2="9.5"
      y2="9.5"
      pathLength={10}
      stroke="#FEF08A"
      strokeWidth="3.1"
      className="sanctum-bible-highlight-glow"
    />
    <line
      x1="4.5"
      y1="9.5"
      x2="9.5"
      y2="9.5"
      pathLength={10}
      stroke="#FFFFFF"
      strokeWidth="1.9"
      className="sanctum-bible-highlight-core"
    />

    {/* Three Base Lines on Right Page */}
    <line x1="14.5" y1="9.5" x2="19.5" y2="9.5" strokeWidth="1.8" />
    <line x1="14.5" y1="12.5" x2="19.5" y2="12.5" strokeWidth="1.8" />
    <line x1="14.5" y1="15.5" x2="18" y2="15.5" strokeWidth="1.8" />

    {/* One Highlighter sweeping across the top line of the left page on hover */}
    <g className="sanctum-bible-highlighter">
      {/* Highlighter chisel tip at (4.5, 9.5) */}
      <path
        d="M4.2 9.6L5.2 7.5L6.5 8.5L4.9 9.8Z"
        fill="#FEF08A"
        stroke="#FDE047"
        strokeWidth="0.6"
      />
      {/* Highlighter barrel angled up-right */}
      <path
        d="M5.2 7.5L9.2 2.3a1.15 1.15 0 0 1 1.7 1.4L6.5 8.5Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.45"
      />
    </g>
  </svg>
);

/**
 * 10. Perpetual Adoration icon: Outline of a person kneeling in profound prayer
 */
export const KneelingAdorationIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {/* Head of kneeling adorer, bowed reverently forward in adoration */}
    <circle cx="10" cy="5.5" r="2.5" strokeWidth="1.6" />
    {/* Soft celestial halo or prayer glow over the adorer's head */}
    <path d="M7.5 4a3.5 3.5 0 0 1 5 0" strokeWidth="1.2" className="text-amber-300" />

    {/* Torso bent forward in profound worship */}
    <path d="M10 8c1.5 1 2.5 3.5 2 6.5" strokeWidth="1.6" />
    {/* Back curve bowed in prayer */}
    <path d="M8 8c-1.5 2-2 5-1.5 8" strokeWidth="1.6" />

    {/* Hands joined in prayer extended towards the Blessed Sacrament */}
    <path d="M11 10.5l4-1.5 1 2-3.5 2.5" strokeWidth="1.5" />
    {/* Clasped palms */}
    <path d="M15 9l2-.5" strokeWidth="1.8" className="text-amber-400" />

    {/* Kneeling Thighs, bent knees resting on the prayer kneeling pad / floor */}
    <path d="M6.5 16l4 2.5" strokeWidth="1.8" />
    <path d="M10.5 18.5l-6 2.5" strokeWidth="1.8" />
    {/* Prie-dieu or chapel floor line */}
    <line x1="3" y1="21.5" x2="21" y2="21.5" strokeWidth="1.5" className="text-amber-400/60" />

    {/* Monstrance / Eucharistic radiance on the right in front of the adorer */}
    <circle cx="19" cy="9" r="1.5" strokeWidth="1.3" className="text-amber-300" />
    <path d="M19 6.5v1M19 10.5v1M16.5 9h1M20.5 9h1" strokeWidth="1.0" className="text-amber-300" />
    <line x1="19" y1="11.5" x2="19" y2="15" strokeWidth="1.2" className="text-amber-400" />
    <line x1="17.5" y1="15" x2="20.5" y2="15" strokeWidth="1.4" className="text-amber-400" />
  </svg>
);

/**
 * 11. Prayer Requests icon: One person at rest.
 * When hovered on, two more persons approach from each side toward the center to join in prayer.
 */
export const ThreePersonsPrayingIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.8" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Prayer Requests — One Person Joined by Two Approaching in Prayer"
  >
    {/* Center Person (Always present at center, praying reverently) */}
    <g className="sanctum-prayer-person-center">
      <circle cx="12" cy="5.5" r="2.4" />
      <path d="M8.5 20v-4.5a3.5 3.5 0 0 1 7 0V20" />
      {/* Hands folded in prayer */}
      <path d="M10.8 13.2l1.2-1.6 1.2 1.6" strokeWidth="1.4" />
    </g>

    {/* Left Person (approaches from the left toward the center on hover) */}
    <g className="sanctum-prayer-person-left">
      <circle cx="5.5" cy="7.2" r="2.0" />
      <path d="M2.5 20v-3.6a3 3 0 0 1 3-3h.8" />
      {/* Reaching arm clasping hand with the center person */}
      <path d="M5.8 14.6c2.0 0.8 3.8 0.6 5.8-0.5" strokeWidth="1.5" />
    </g>

    {/* Right Person (approaches from the right toward the center on hover) */}
    <g className="sanctum-prayer-person-right">
      <circle cx="18.5" cy="7.2" r="2.0" />
      <path d="M17.7 13.4h.8a3 3 0 0 1 3 3V20" />
      {/* Reaching arm clasping hand with the center person */}
      <path d="M18.2 14.6c-2.0 0.8-3.8 0.6-5.8-0.5" strokeWidth="1.5" />
    </g>
  </svg>
);

/**
 * 12. Catholic Podcasts icon: Outline of headphones with audio waveforms
 * that pass across the headphones when hovered on.
 */
export const CatholicPodcastNavIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const rawId = React.useId();
  const clipId = `sanctum-podcast-wave-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.8" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`${className} overflow-visible`}
      aria-label="Catholic Podcasts Headphones with Waveforms"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="3.4" y="4.5" width="17.2" height="16.2" rx="2" />
        </clipPath>
      </defs>

      {/* Audio waveforms passing horizontally across the headphones */}
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M -11.0 13.5 L -9.0 13.5 L -7.8 11.5 L -6.5 15.5 L -5.0 8.2 L -3.4 18.8 L -1.8 9.5 L -0.2 17.5 L 1.2 11.5 L 2.5 15.2 L 3.6 13.5 L 5.0 13.5 L 6.2 11.5 L 7.5 15.5 L 9.0 8.2 L 10.6 18.8 L 12.2 9.5 L 13.8 17.5 L 15.2 11.5 L 16.5 15.2 L 17.6 13.5 L 19.0 13.5 L 20.2 11.5 L 21.5 15.5 L 23.0 8.2"
          strokeWidth="1.45"
          className="sanctum-podcast-waveform-track"
        />
      </g>

      {/* Headband arch */}
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      {/* Left and right earcups outline */}
      <path
        d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
        fill="currentColor"
        fillOpacity="0.16"
      />
    </svg>
  );
};

/**
 * 13. Eucharistic Miracles Nav Icon: Monstrance outline.
 * When hovered on, a white Host appears in the middle of the monstrance and Blood appears on it.
 */
export const EucharisticMonstranceNavIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Eucharistic Monstrance — Eucharistic Miracle"
  >
    {/* Top Cross */}
    <path d="M12 1.5v2.5M10.8 2.7h2.4" strokeWidth="1.5" />
    {/* Sunburst Rays */}
    <path d="M12 4.5v1M12 14.5v1M7 9.5H6M18 9.5h-1M8.5 6l-.8-.8M16.3 13.8l-.8-.8M15.5 6l.8-.8M7.7 13.8l.8-.8" strokeWidth="1.3" />
    {/* Outer Lunette Frame */}
    <circle cx="12" cy="9.5" r="4.2" strokeWidth="1.7" />

    {/* Resting Glass Lunette (subtle inner ring when host is not present) */}
    <circle cx="12" cy="9.5" r="2.6" strokeWidth="1.0" opacity="0.35" />

    {/* White Sacred Host appearing in the middle of the monstrance on hover */}
    <circle
      cx="12"
      cy="9.5"
      r="2.65"
      fill="#FFFFFF"
      stroke="#E5E7EB"
      strokeWidth="0.45"
      className="sanctum-miracle-host"
    />

    {/* Precious Blood appearing on the white Host on hover */}
    <g className="sanctum-miracle-blood">
      {/* Central Eucharistic Blood stain / living tissue */}
      <path
        d="M11.1 8.7c-.5.4-.6 1.1-.2 1.6.4.5 1.1.7 1.6.5.6-.2.9-.8.7-1.4-.2-.6-.7-.8-1.2-1-.3-.2-.6-.1-.9.3z"
        fill="#DC2626"
        stroke="#991B1B"
        strokeWidth="0.3"
      />
      {/* Bleeding droplet trickling down the Host */}
      <path
        d="M12.1 10.6c0 .6.4 1.1.1 1.4-.3.2-.6-.1-.6-.6 0-.4.3-.7.5-.8z"
        fill="#B91C1C"
        stroke="none"
      />
      {/* Fresh crimson droplet on the Host */}
      <circle cx="12.9" cy="9.3" r="0.42" fill="#EF4444" stroke="#991B1B" strokeWidth="0.2" />
    </g>

    {/* Stem, Knop and Pedestal Base */}
    <path d="M12 13.7v4.8" strokeWidth="1.8" />
    <circle cx="12" cy="16.2" r="1.1" fill="currentColor" />
    <path d="M8.5 21.5c1-1.8 2.2-2.7 3.5-2.7s2.5.9 3.5 2.7" strokeWidth="1.7" />
    <line x1="7.5" y1="21.5" x2="16.5" y2="21.5" strokeWidth="1.8" />
  </svg>
);

/**
 * 14. Spiritual Checklist Icon: A notebook with a ballpen
 * Depicts a neat bound notebook with ruled lines, margin, and a sleek ballpen with pen clip and nib.
 * When hovered on, the ballpen animates to write a checkmark on the notebook page.
 */
export const NotebookWithBallpenIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.7" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`${className} overflow-visible`}
    aria-label="Notebook with Ballpen"
  >
    {/* Notebook Cover and Pages */}
    <rect x="3.5" y="3" width="13" height="18" rx="2" strokeWidth="1.7" />
    {/* Spiral / Left binding seam */}
    <line x1="6.5" y1="3" x2="6.5" y2="21" strokeWidth="1.2" opacity="0.65" />
    <path d="M2.5 6.5h2M2.5 10.5h2M2.5 14.5h2M2.5 18.5h2" strokeWidth="1.4" />
    {/* Ruled lines on page */}
    <line x1="8.8" y1="6.8" x2="13.8" y2="6.8" strokeWidth="1.25" opacity="0.8" />
    <line x1="8.8" y1="9.3" x2="13.2" y2="9.3" strokeWidth="1.25" opacity="0.8" />
    <line x1="8.8" y1="18.0" x2="14.2" y2="18.0" strokeWidth="1.2" opacity="0.6" />

    {/* Checkmark drawn on the notebook by the ballpen when hovered */}
    <path
      d="M8.8 13.8L10.6 15.8L14.4 11.2"
      pathLength={9}
      strokeWidth="1.95"
      className="sanctum-checklist-mark"
    />

    {/* Ballpen resting directly at the start of the checkmark (8.8, 13.8) */}
    <g className="sanctum-checklist-pen">
      {/* Pen body and cone tip */}
      <path 
        d="M16.0 4.8a1.3 1.3 0 0 1 1.8 1.8L11.5 12.9l-2.7 0.9 0.9-2.7L16.0 4.8z" 
        strokeWidth="1.6" 
        fill="currentColor" 
        fillOpacity="0.12" 
      />
      {/* Ballpen tip ballpoint (rests directly at start point 8.8, 13.8) */}
      <circle cx="8.8" cy="13.8" r="0.45" fill="currentColor" stroke="none" />
      {/* Ballpen clip */}
      <path d="M15.0 5.8l-1.3 1.3" strokeWidth="1.3" />
    </g>
  </svg>
);

/**
 * 15. In Memoriam Icon: Holy Water
 * Depicts Holy Water inside a square container (bottle/vessel) with a Cross at the center.
 */
export const HolyWaterIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Holy Water — In Memoriam"
  >
    <g className="sanctum-holy-water-turn">
      {/* Bottle neck & cap at top of the square container */}
      <path d="M9.5 5.5V3h5v2.5" strokeWidth="1.7" />
      <line x1="8.5" y1="3" x2="15.5" y2="3" strokeWidth="1.8" />

      {/* Square container body */}
      <rect
        x="4"
        y="5.5"
        width="16"
        height="16"
        rx="1.8"
        strokeWidth="1.85"
      />

      {/* Holy Water inside the square container (subtle water surface wave + fill) */}
      <path
        d="M4.2 10.2c2.6-1.0 5.2 1.0 7.8 0 2.6-1.0 5.2 1.0 7.8 0V20a1.3 1.3 0 0 1-1.3 1.3H5.5A1.3 1.3 0 0 1 4.2 20v-9.8Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="none"
      />
      <path
        d="M4.2 10.2c2.6-1.0 5.2 1.0 7.8 0 2.6-1.0 5.2 1.0 7.8 0"
        strokeWidth="1.35"
        opacity="0.75"
      />

      {/* Sacred Cross at the center of the square container */}
      <line x1="12" y1="9.2" x2="12" y2="18.2" strokeWidth="1.9" />
      <line x1="8.5" y1="12.8" x2="15.5" y2="12.8" strokeWidth="1.9" />
    </g>
  </svg>
);

/**
 * 16. Quotations Icon: The quotation marks first face each other, then on hover
 * one quotation mark (from the right) joins the one at the left and faces the right side.
 */
export const QuotationsRightFacingIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Quotations — Quotation Marks"
  >
    {/* Left quotation mark at the left, facing right */}
    <path
      d="M8.1 16.8C5.7 16.5 4.2 14.8 4.2 11.5V8.2c0-1 .7-1.7 1.7-1.7h1.6c1 0 1.7.7 1.7 1.7v2.4c0 .9-.7 1.6-1.6 1.6H6.5c.1 1.6.8 2.5 2.2 2.8v1.8h-.6z"
      className="sanctum-quote-left-mark"
    />
    {/* Right quotation mark: starts on the right facing left (facing the left mark), then on hover joins the left mark and faces the right side */}
    <path
      d="M15.3 16.8c-2.4-.3-3.9-2.0-3.9-5.3V8.2c0-1 .7-1.7 1.7-1.7h1.6c1 0 1.7.7 1.7 1.7v2.4c0 .9-.7 1.6-1.6 1.6h-1.1c.1 1.6.8 2.5 2.2 2.8v1.8h-.6z"
      className="sanctum-quote-right-mark"
    />
  </svg>
);

/**
 * 17. Mass Readings Icon: Open Lectionary Book that flips a page when hovered on
 */
export const MassReadingsBookFlipIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Mass Readings — Open Lectionary Book"
  >
    {/* Left Open Page */}
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    {/* Right Open Base Page (remains visible beneath the flipping page leaf) */}
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />

    {/* Flipping Right Page Leaf (pivots across the spine x=12 from right to left on hover) */}
    <g className="sanctum-book-flip-page">
      <path
        d="M12 7a4 4 0 0 1 4-4h5.6v14.5H15a3 3 0 0 0-3 3V7z"
        fill="currentColor"
        fillOpacity="0.14"
        strokeWidth="1.65"
      />
      {/* Delicate Lectionary text lines on the flipping page */}
      <line x1="14.6" y1="7.5" x2="19.2" y2="7.5" strokeWidth="1.2" opacity="0.75" />
      <line x1="14.6" y1="10.8" x2="19.2" y2="10.8" strokeWidth="1.2" opacity="0.75" />
      <line x1="14.6" y1="14.1" x2="18.2" y2="14.1" strokeWidth="1.2" opacity="0.75" />
    </g>
  </svg>
);

/**
 * 18. Timeline of the Church Icon: Vertical timeline that scrolls up
 * from 30 to 49 to 64 and to 107 AD when hovered on.
 */
export const ChurchTimelineIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const rawId = React.useId();
  const clipId = `sanctum-timeline-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} overflow-visible`}
      aria-label="Timeline of the Church — 30 to 107 AD"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="-1" y="0.5" width="26" height="23" rx="2" />
        </clipPath>
      </defs>

      {/* Clipped scrolling timeline container */}
      <g clipPath={`url(#${clipId})`}>
        <g className="sanctum-timeline-scroll">
          {/* Continuous vertical timeline axis */}
          <line x1="2.8" y1="2" x2="2.8" y2="82" strokeWidth="1.4" stroke="currentColor" opacity="0.65" />

          {/* 1. Milestone 30 AD (Crucifixion, Resurrection & Pentecost) */}
          <circle cx="2.8" cy="12" r="1.5" fill="currentColor" stroke="none" />
          <text
            x="5.8"
            y="13.9"
            fontSize="5.5"
            fontWeight="900"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fill="currentColor"
            stroke="none"
          >
            30 AD
          </text>

          {/* 2. Milestone 49 AD (Council of Jerusalem) */}
          <circle cx="2.8" cy="32" r="1.5" fill="currentColor" stroke="none" />
          <text
            x="5.8"
            y="33.9"
            fontSize="5.5"
            fontWeight="900"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fill="currentColor"
            stroke="none"
          >
            49 AD
          </text>

          {/* 3. Milestone 64 AD (Nero's Persecution & Peter & Paul) */}
          <circle cx="2.8" cy="52" r="1.5" fill="currentColor" stroke="none" />
          <text
            x="5.8"
            y="53.9"
            fontSize="5.5"
            fontWeight="900"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fill="currentColor"
            stroke="none"
          >
            64 AD
          </text>

          {/* 4. Milestone 107 AD (St. Ignatius of Antioch - Katholike Ekklesia) */}
          <circle cx="2.8" cy="72" r="1.7" fill="#FEF08A" stroke="currentColor" strokeWidth="0.6" />
          <text
            x="5.8"
            y="73.9"
            fontSize="5.4"
            fontWeight="900"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
            fill="#FEF08A"
            stroke="none"
          >
            107 AD
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * 19. Visio Divina Icon: Eye that blinks slowly when hovered on
 */
export const VisioDivinaEyeBlinkIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Visio Divina — Contemplative Eye"
  >
    <g className="sanctum-eye-blink">
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </g>
  </svg>
);

/**
 * 20. Bible Flashcards Icon: Vertical rectangle with a check mark in the middle.
 * When hovered on, another flashcard from the top goes to the front.
 */
export const BibleFlashcardsIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Bible Flashcards"
  >
    {/* Base Flashcard (recedes to the back when the top flashcard comes to the front on hover) */}
    <g className="sanctum-flashcard-base">
      <rect
        x="5.5"
        y="3.5"
        width="13"
        height="17"
        rx="2"
        strokeWidth="1.8"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M9.2 12.2L11.2 14.2L15.0 10.0"
        strokeWidth="1.95"
      />
    </g>

    {/* Top Flashcard that slides down from the top to the front when hovered on */}
    <g className="sanctum-flashcard-top">
      {/* Solid dark backing so the incoming flashcard visibly covers the back card as it comes to the front */}
      <rect
        x="5.5"
        y="3.5"
        width="13"
        height="17"
        rx="2"
        fill="#1c1613"
        stroke="none"
      />
      <rect
        x="5.5"
        y="3.5"
        width="13"
        height="17"
        rx="2"
        strokeWidth="1.85"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M9.2 12.2L11.2 14.2L15.0 10.0"
        strokeWidth="2.0"
      />
    </g>
  </svg>
);

/**
 * 21. Spiritual Classics Icon: Four books on a shelf.
 * On hover, the first three books stack to the left side, and the fourth (last) book
 * slides in and tilts left to lean on the three books.
 */
export const SpiritualClassicsBooksIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Spiritual Classics — Four Books Stacking to the Left"
  >
    {/* Shelf base line */}
    <line x1="1.5" y1="21" x2="22.5" y2="21" strokeWidth="1.75" />

    {/* Book 1: Leftmost upright book */}
    <g className="sanctum-classics-book-1">
      <rect x="2.2" y="5.5" width="3.2" height="15.5" rx="0.55" strokeWidth="1.6" />
      <line x1="3.8" y1="8.2" x2="3.8" y2="13.5" strokeWidth="1.15" />
    </g>

    {/* Book 2: Second upright book (stacks to the left against Book 1 on hover) */}
    <g className="sanctum-classics-book-2">
      <rect x="5.8" y="4.2" width="3.2" height="16.8" rx="0.55" strokeWidth="1.6" />
      <line x1="7.4" y1="7.2" x2="7.4" y2="12.8" strokeWidth="1.15" />
    </g>

    {/* Book 3: Third upright book (stacks to the left against Book 2 on hover) */}
    <g className="sanctum-classics-book-3">
      <rect x="9.4" y="5.0" width="3.2" height="16.0" rx="0.55" strokeWidth="1.6" />
      <line x1="11.0" y1="8.0" x2="11.0" y2="13.2" strokeWidth="1.15" />
    </g>

    {/* Book 4: Fourth (last) book (slides left and tilts to lean on the three books on hover) */}
    <g className="sanctum-classics-book-4">
      <rect x="16.7" y="5.2" width="3.2" height="15.8" rx="0.55" strokeWidth="1.6" />
      <line x1="18.3" y1="8.2" x2="18.3" y2="13.4" strokeWidth="1.15" />
    </g>
  </svg>
);

/**
 * 22. Holy Mass Live Icon: Clean TV outline that slowly turns once when hovered on.
 */
export const HolyMassLiveTvAltarIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Holy Mass Live — TV"
  >
    <g className="sanctum-tv-turn">
      {/* TV Antenna */}
      <polyline points="17 2 12 7 7 2" />

      {/* TV Screen Frame */}
      <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
    </g>
  </svg>
);

/**
 * 23. Vatican News Icon: Outline of St. Peter's Basilica.
 * When hovered on, the basilica slowly turns once around its vertical axis.
 */
export const StPetersBasilicaIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Vatican News — St. Peter's Basilica"
  >
    <g className="sanctum-basilica-turn">
      {/* Papal Cross & Lantern atop Michelangelo's Dome */}
      <line x1="12" y1="1.3" x2="12" y2="3.8" strokeWidth="1.45" />
      <line x1="10.7" y1="2.2" x2="13.3" y2="2.2" strokeWidth="1.4" />
      <path d="M10.9 3.8h2.2v1.4h-2.2z" strokeWidth="1.25" />

      {/* Great Ribbed Dome of St. Peter's Basilica */}
      <path
        d="M6.2 10.8 C6.2 7.2, 8.6 5.2, 12 5.2 C15.4 5.2, 17.8 7.2, 17.8 10.8"
        strokeWidth="1.65"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {/* Dome structural ribs */}
      <path d="M9.2 10.8 C9.4 8.2, 10.4 6.2, 11.3 5.3" strokeWidth="1.0" opacity="0.7" />
      <path d="M14.8 10.8 C14.6 8.2, 13.6 6.2, 12.7 5.3" strokeWidth="1.0" opacity="0.7" />
      {/* Dome drum cornice */}
      <line x1="5.6" y1="10.8" x2="18.4" y2="10.8" strokeWidth="1.5" />

      {/* Flanking Minor Cupolas on left and right */}
      <path d="M3.4 13.5 C3.4 11.9, 4.0 11.1, 4.7 11.1 C5.4 11.1, 6.0 11.9, 6.0 13.5" strokeWidth="1.3" />
      <path d="M18.0 13.5 C18.0 11.9, 18.6 11.1, 19.3 11.1 C20.0 11.1, 20.6 11.9, 20.6 13.5" strokeWidth="1.3" />

      {/* Maderno Facade Entablature & Central Triangular Pediment */}
      <line x1="2.4" y1="13.5" x2="21.6" y2="13.5" strokeWidth="1.6" />
      <path
        d="M8.2 13.5 L12 11.3 L15.8 13.5"
        strokeWidth="1.45"
        fill="currentColor"
        fillOpacity="0.14"
      />

      {/* Facade Colonnade Pillars & Outer Walls */}
      <line x1="3.0" y1="13.5" x2="3.0" y2="20.8" strokeWidth="1.6" />
      <line x1="6.8" y1="13.5" x2="6.8" y2="20.8" strokeWidth="1.35" />
      <line x1="17.2" y1="13.5" x2="17.2" y2="20.8" strokeWidth="1.35" />
      <line x1="21.0" y1="13.5" x2="21.0" y2="20.8" strokeWidth="1.6" />

      {/* Central Arched Portal */}
      <path
        d="M9.8 20.8v-3.5a2.2 2.2 0 0 1 4.4 0v3.5"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.15"
      />

      {/* Piazza San Pietro Stepped Base */}
      <line x1="1.8" y1="20.8" x2="22.2" y2="20.8" strokeWidth="1.75" />
    </g>
  </svg>
);

/**
 * 24. Catholic Glossary Icon: A book with a bookmark ribbon.
 * When hovered on, a definition (a horizontal line of words) goes out from the book.
 */
export const CatholicGlossaryBookIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Catholic Glossary — Book with Emerging Definition"
  >
    {/* Bookmark ribbon at top of glossary book */}
    <path d="M8.2 2.5v6.5l2.3-2.2 2.3 2.2V2.5" />

    {/* Glossary Book Outline */}
    <path d="M3.2 19.2V4.8A2.3 2.3 0 0 1 5.5 2.5H16.2a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1H5.5a2.2 2.2 0 0 1 0-4.4H17.2" />

    {/* Definition (a line of words: "term : word word") that goes out from the book on hover */}
    <g className="sanctum-glossary-definition-line">
      {/* Subtle dark backing across the book edge so the emerging line of words cleanly passes out of the book */}
      <rect
        x="11.0"
        y="11.1"
        width="12.8"
        height="2.8"
        rx="1.2"
        fill="#1c1613"
        stroke="none"
      />
      {/* Headword / Term segment */}
      <line x1="11.6" y1="12.5" x2="14.2" y2="12.5" stroke="#FEF08A" strokeWidth="2.0" />
      {/* Definition colon separator */}
      <circle cx="15.6" cy="11.9" r="0.42" fill="#FEF08A" stroke="none" />
      <circle cx="15.6" cy="13.1" r="0.42" fill="#FEF08A" stroke="none" />
      {/* Definition word segments going out from the book */}
      <line x1="17.0" y1="12.5" x2="19.8" y2="12.5" stroke="currentColor" strokeWidth="1.85" />
      <line x1="21.1" y1="12.5" x2="23.5" y2="12.5" stroke="currentColor" strokeWidth="1.85" />
    </g>
  </svg>
);

/**
 * 25. Church Calendar Icon: Liturgical calendar with top binding rings.
 * When hovered on, the front page slowly flips back over the top to reveal the next month/page beneath.
 */
export const ChurchCalendarPageFlipIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Church Calendar — Page Flipping Back"
  >
    {/* Base plate / Back calendar page (revealed as the front page flips back) */}
    <rect x="3" y="4" width="18" height="17" rx="2" strokeWidth="1.8" />
    <line x1="3" y1="9" x2="21" y2="9" strokeWidth="1.6" />

    {/* Liturgical Feast Day Cross on revealed page */}
    <line x1="12" y1="11.8" x2="12" y2="17.8" stroke="#FEF08A" strokeWidth="1.65" />
    <line x1="9.6" y1="13.8" x2="14.4" y2="13.8" stroke="#FEF08A" strokeWidth="1.65" />

    {/* Date markers on revealed back page */}
    <circle cx="6.5" cy="13.8" r="0.8" fill="currentColor" />
    <circle cx="17.5" cy="13.8" r="0.8" fill="currentColor" />
    <circle cx="6.5" cy="17.2" r="0.8" fill="currentColor" />
    <circle cx="17.5" cy="17.2" r="0.8" fill="currentColor" />

    {/* Front Calendar Page (slowly flips back over the top binding on hover) */}
    <g className="sanctum-calendar-front-page">
      {/* Solid dark backing so front page covers the back page while resting */}
      <rect x="3.2" y="4.2" width="17.6" height="16.6" rx="1.8" fill="#1c1613" stroke="none" />
      {/* Front page outline and header */}
      <rect x="3" y="4" width="18" height="17" rx="2" strokeWidth="1.8" fill="currentColor" fillOpacity="0.14" />
      <line x1="3" y1="9" x2="21" y2="9" strokeWidth="1.6" />
      {/* Front page date grid / text lines */}
      <line x1="6.2" y1="12.8" x2="10.8" y2="12.8" strokeWidth="1.35" opacity="0.85" />
      <line x1="13.2" y1="12.8" x2="17.8" y2="12.8" strokeWidth="1.35" opacity="0.85" />
      <line x1="6.2" y1="16.2" x2="10.8" y2="16.2" strokeWidth="1.35" opacity="0.85" />
      <line x1="13.2" y1="16.2" x2="17.8" y2="16.2" strokeWidth="1.35" opacity="0.85" />
    </g>

    {/* Top Binder Rings / Posts (stay on top of both pages) */}
    <line x1="8" y1="1.8" x2="8" y2="5.8" strokeWidth="2.2" />
    <line x1="16" y1="1.8" x2="16" y2="5.8" strokeWidth="2.2" />
  </svg>
);

/**
 * 26. Sacred Art Gallery Icon:
 * Displays a framed sacred canvas at the center. When hovered on,
 * another image from the right smoothly replaces the image at the center.
 */
export const SacredArtGallerySwapIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const rawId = React.useId();
  const clipId = `sanctum-gallery-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} overflow-visible`}
      aria-label="Sacred Art Gallery — Images Swapping"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="24" height="24" rx="2.5" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Image 1: Centered canvas at rest (slides out to the left on hover) */}
        <g className="sanctum-gallery-image-center">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="2.2"
            strokeWidth="1.8"
            fill="currentColor"
            fillOpacity="0.08"
          />
          {/* Celestial Sun / Halo in Artwork 1 */}
          <circle cx="8.5" cy="8.5" r="2.2" strokeWidth="1.4" />
          {/* Sacred Vista / Mountain hills */}
          <path d="M21 16l-4.5-4.5a2 2 0 0 0-2.8 0L6 19.5" strokeWidth="1.5" />
          <path d="M3.5 17.5l3.5-3.5a1.8 1.8 0 0 1 2.5 0l2 2" strokeWidth="1.3" opacity="0.75" />
        </g>

        {/* Image 2: Incoming sacred canvas from the right (slides in to the center on hover) */}
        <g className="sanctum-gallery-image-right">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="2.2"
            strokeWidth="1.8"
            fill="currentColor"
            fillOpacity="0.14"
          />
          {/* Sacred Altar Cross with Gold Radiant Glory in Artwork 2 */}
          <circle cx="12" cy="10" r="4.2" strokeWidth="1.15" stroke="#FEF08A" opacity="0.7" />
          <line x1="12" y1="5.2" x2="12" y2="17.2" strokeWidth="1.65" />
          <line x1="8.5" y1="8.8" x2="15.5" y2="8.8" strokeWidth="1.65" />
          {/* Altar Pedestal Base Line */}
          <line x1="6.5" y1="18.8" x2="17.5" y2="18.8" strokeWidth="1.35" opacity="0.8" />
        </g>
      </g>
    </svg>
  );
};

/**
 * 27. Catholic Links Icon:
 * Classic interlocking links.
 * When hovered on, the entire link icon smoothly turns once around its center.
 */
export const CatholicLinksTurnIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Catholic Links — Interlocking Click"
  >
    {/* Left Hook Part */}
    <path d="M9 17H7A5 5 0 0 1 7 7h2" className="sanctum-links-left" />
    {/* Right Hook Part */}
    <path d="M15 7h2a5 5 0 1 1 0 10h-2" className="sanctum-links-right" />
    {/* Central Connecting Link with Locking Node */}
    <g className="sanctum-links-center">
      <line x1="8" y1="12" x2="16" y2="12" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
    </g>
  </svg>
);

export const CatholicLinksTightenIcon = CatholicLinksTurnIcon;

/**
 * 28. Divine Office (Liturgy of the Hours / Breviary) Icon:
 * Ornate Breviary book with a clock in the middle showing three o'clock (the Hour of Great Mercy / None)
 * and a continuously moving second hand.
 */
export const DivineOfficeBreviaryIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Divine Office — Liturgy of the Hours"
  >
    {/* Breviary Book Cover */}
    <path
      d="M5 2.8h12.5A2.5 2.5 0 0 1 20 5.3v13.7a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 17.5V3.8a1 1 0 0 1 1-1Z"
      fill="currentColor"
      fillOpacity="0.1"
    />
    {/* Book Spine & Bottom Page Edge */}
    <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15.5H20" strokeWidth="1.55" />

    {/* Clock Hands in the Middle of the Breviary (No Outer Circle, Showing 3:00 with Bright Moving Second Hand) */}
    {/* Minute Hand pointing to 12 o'clock */}
    <line x1="12" y1="9.4" x2="12" y2="5.0" strokeWidth="1.75" />
    {/* Hour Hand pointing to 3 o'clock */}
    <line x1="12" y1="9.4" x2="15.5" y2="9.4" strokeWidth="1.85" />
    {/* Bright Moving Second Hand */}
    <line
      x1="12"
      y1="10.6"
      x2="12"
      y2="4.8"
      stroke="#FDE047"
      strokeWidth="1.5"
      className="sanctum-divine-office-second-hand"
    />
    {/* Clock Center Pivot Pin */}
    <circle cx="12" cy="9.4" r="0.95" fill="#FDE047" stroke="none" />

    {/* Hanging Breviary Ribbon Bookmark */}
    <path d="M9.5 15.5v6.2l2-1.4 2 1.4v-6.2" strokeWidth="1.45" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

/**
 * 29. Catholic Articles (RSS Feed) Icon:
 * Classic RSS broadcast icon whose signal waves slowly radiate outward once when hovered on.
 */
export const CatholicArticlesRssIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} overflow-visible`}
    aria-label="Catholic Articles — RSS Feed"
  >
    {/* Origin Broadcast Dot */}
    <circle cx="5" cy="19" r="1.5" fill="currentColor" stroke="none" className="sanctum-rss-dot" />
    {/* Inner Signal Wave */}
    <path d="M4 11a9 9 0 0 1 9 9" className="sanctum-rss-wave-1" />
    {/* Outer Signal Wave */}
    <path d="M4 4a16 16 0 0 1 16 16" className="sanctum-rss-wave-2" />
  </svg>
);

/**
 * 30. Catholic Social Icon:
 * Depicts a sacred social media card/frame where the little cross in the middle
 * slowly and gradually extends outward up to the borders and margins of the icon.
 */
export const CatholicSocialShareIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} sanctum-social-icon overflow-visible`}
    aria-label="Catholic Social"
  >
    {/* Rounded Social Frame */}
    <rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" fillOpacity="0.08" />

    {/* Center Sacred Lens / Camera Aperture Circle */}
    <circle cx="12" cy="12" r="3.6" strokeWidth="1.8" fill="currentColor" fillOpacity="0.1" />

    {/* Interactive Center Hover Trigger */}
    <circle cx="12" cy="12" r="6" fill="transparent" stroke="none" className="sanctum-social-center-trigger pointer-events-auto cursor-pointer" />

    {/* Animated Cross: The single little cross in the middle extends smoothly in one single motion to the borders */}
    <g className="sanctum-social-extending-cross">
      {/* Flared Outer Arms that touch the borders (y=3, y=21, x=3, x=21) */}
      <path
        d="M10.5 3 C11 6.5, 11.2 8, 12 8.5 C12.8 8, 13 6.5, 13.5 3"
        strokeWidth="1.3"
        strokeOpacity="0.85"
      />
      <path
        d="M10.5 21 C11 17.5, 11.2 16, 12 15.5 C12.8 16, 13 17.5, 13.5 21"
        strokeWidth="1.3"
        strokeOpacity="0.85"
      />
      <path
        d="M3 10.5 C6.5 11, 8 11.2, 8.5 12 C8 12.8, 6.5 13, 3 13.5"
        strokeWidth="1.3"
        strokeOpacity="0.85"
      />
      <path
        d="M21 10.5 C17.5 11, 16 11.2, 15.5 12 C16 12.8, 17.5 13, 21 13.5"
        strokeWidth="1.3"
        strokeOpacity="0.85"
      />

      {/* Main Spine Beams reaching from border to border */}
      <path d="M12 3v18M3 12h18" strokeWidth="1.7" strokeLinecap="round" />

      {/* Center Golden Accent Core - moving as one single unified motion with the cross */}
      <path d="M12 10.2v3.6M10.2 12h3.6" strokeWidth="1.6" stroke="#FDE047" strokeLinecap="round" />
      <circle cx="12" cy="12" r="0.75" fill="#FDE047" stroke="none" />
    </g>

    {/* Corner Camera Flash / Sacred Radiance Dot */}
    <circle cx="17.2" cy="6.8" r="1.1" fill="#FDE047" stroke="none" />
  </svg>
);

/**
 * 31. Holy Bible Icon:
 * Depicts an ornate Catholic Sacred Scripture codex with a golden Latin cross on the cover,
 * clasped binding, and ribbon bookmark. The icon outlines glow gradually when hovered on.
 */
export const CatholicBiblesBookIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} sanctum-holy-bible-icon overflow-visible`}
    aria-label="Holy Bible — 73-Book Sacred Scripture"
  >
    {/* Base Book Spine and Cover Outline */}
    <path
      className="sanctum-holy-bible-outline"
      d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5V3.5H7A2.5 2.5 0 0 0 4.5 6v13.5Z"
      fill="currentColor"
      fillOpacity="0.12"
    />
    {/* Base Bottom Page Edges & Fore-edge Outline */}
    <path
      className="sanctum-holy-bible-outline"
      d="M4.5 19.5A2.5 2.5 0 0 0 7 22h12.5v-5H7a2.5 2.5 0 0 0-2.5 2.5Z"
    />
    {/* Base Golden Cross Embossed on the Bible Cover */}
    <path
      className="sanctum-holy-bible-outline sanctum-holy-bible-cross"
      d="M12.5 6.8v6.8M10.1 9.4h4.8"
      stroke="#FDE047"
      strokeWidth="1.8"
    />
    {/* Base Ribbon Bookmark Outline */}
    <path
      className="sanctum-holy-bible-outline sanctum-holy-bible-ribbon"
      d="M10.5 19.5v3l1.5-1 1.5 1v-3"
      stroke="#FDE047"
      strokeWidth="1.4"
    />

    {/* Gradual Luminous Golden Outline Glow Overlay (fades in smoothly from 0 to 1 on hover) */}
    <g className="sanctum-holy-bible-glow-layer" aria-hidden="true">
      <path
        d="M4.5 19.5A2.5 2.5 0 0 1 7 17h12.5V3.5H7A2.5 2.5 0 0 0 4.5 6v13.5Z"
        fill="#FDE047"
        fillOpacity="0.1"
        stroke="#FEF08A"
        strokeWidth="1.95"
      />
      <path
        d="M4.5 19.5A2.5 2.5 0 0 0 7 22h12.5v-5H7a2.5 2.5 0 0 0-2.5 2.5Z"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="1.95"
      />
      <path
        d="M12.5 6.8v6.8M10.1 9.4h4.8"
        fill="none"
        stroke="#FFFBEB"
        strokeWidth="2.1"
      />
      <path
        d="M10.5 19.5v3l1.5-1 1.5 1v-3"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="1.65"
      />
    </g>
  </svg>
);

/**
 * Fio.fm Catholic Audio Icon: Slowly moving 7-bar sacred sound waves
 * whose own waveform bars settle directly into the silhouette of a fish.
 */
export const FioAudioNavIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`${className} sanctum-fio-eq-icon overflow-visible`}
    aria-label="Fio.fm Catholic Audio — Sound Waves Forming a Fish"
  >
    <rect
      x="2.35"
      y="9"
      width="1.6"
      height="6"
      rx="0.8"
      fill="currentColor"
      className="sanctum-fio-eq-bar sanctum-fio-eq-bar-1"
    />
    <rect
      x="5.3"
      y="7.2"
      width="1.6"
      height="9.6"
      rx="0.8"
      fill="currentColor"
      className="sanctum-fio-eq-bar sanctum-fio-eq-bar-2"
    />
    <rect
      x="8.25"
      y="5.4"
      width="1.6"
      height="13.2"
      rx="0.8"
      fill="currentColor"
      className="sanctum-fio-eq-bar sanctum-fio-eq-bar-3"
    />
    <rect
      x="11.2"
      y="4"
      width="1.6"
      height="16"
      rx="0.8"
      fill="#FDE047"
      className="sanctum-fio-eq-bar sanctum-fio-eq-bar-4"
    />
    <rect
      x="14.15"
      y="5.4"
      width="1.6"
      height="13.2"
      rx="0.8"
      fill="currentColor"
      className="sanctum-fio-eq-bar sanctum-fio-eq-bar-5"
    />
    <rect
      x="17.1"
      y="7.2"
      width="1.6"
      height="9.6"
      rx="0.8"
      fill="currentColor"
      className="sanctum-fio-eq-bar sanctum-fio-eq-bar-6"
    />
    <rect
      x="20.05"
      y="9"
      width="1.6"
      height="6"
      rx="0.8"
      fill="currentColor"
      className="sanctum-fio-eq-bar sanctum-fio-eq-bar-7"
    />
  </svg>
);

/**
 * Magisterium AI Icon: Moving Obsidian-Style Knowledge Graph with Central IHS Christogram
 * connected to every surrounding node.
 */
interface ObsidianNodeSpec {
  id: string;
  cx: number;
  cy: number;
  r: number;
  vx: string;
  vy: string;
  dur: string;
  accent?: boolean;
}

const OBSIDIAN_GRAPH_NODES: ObsidianNodeSpec[] = [
  { id: 'a', cx: 4.2, cy: 4.6, r: 1.45, vx: '4.2;5.1;3.5;4.2', vy: '4.6;3.8;5.5;4.6', dur: '5.4s', accent: true },
  { id: 'g', cx: 12.0, cy: 2.1, r: 1.15, vx: '12.0;13.0;11.1;12.0', vy: '2.1;2.6;1.8;2.1', dur: '6.3s' },
  { id: 'b', cx: 19.4, cy: 4.4, r: 1.55, vx: '19.4;20.2;18.6;19.4', vy: '4.4;5.4;3.8;4.4', dur: '5.8s', accent: true },
  { id: 'c', cx: 21.4, cy: 12.2, r: 1.3, vx: '21.4;20.6;21.8;21.4', vy: '12.2;13.3;11.2;12.2', dur: '4.9s' },
  { id: 'd', cx: 18.8, cy: 19.6, r: 1.55, vx: '18.8;17.8;19.6;18.8', vy: '19.6;20.3;18.8;19.6', dur: '6.6s', accent: true },
  { id: 'e', cx: 5.2, cy: 19.6, r: 1.45, vx: '5.2;6.3;4.4;5.2', vy: '19.6;18.9;20.2;19.6', dur: '5.1s' },
  { id: 'f', cx: 2.6, cy: 12.0, r: 1.3, vx: '2.6;3.3;2.1;2.6', vy: '12.0;10.9;13.1;12.0', dur: '6.0s' },
];

const OBSIDIAN_WEB_PAIRS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 0],
];

const OBSIDIAN_SPLINES = '0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95;0.45 0.05 0.55 0.95';

export const MagisteriumKeysIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const animateGraph =
    typeof window === 'undefined' ||
    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} sanctum-magisterium-graph overflow-visible`}
      aria-label="Magisterium AI — Moving Obsidian Knowledge Graph centered on IHS"
    >
      {/* Outer Obsidian Graph Web Edges connecting surrounding nodes to one another */}
      <g className="sanctum-magisterium-web-edges" opacity="0.45">
        {OBSIDIAN_WEB_PAIRS.map(([i, j]) => {
          const n1 = OBSIDIAN_GRAPH_NODES[i];
          const n2 = OBSIDIAN_GRAPH_NODES[j];
          return (
            <line
              key={`web-${n1.id}-${n2.id}`}
              x1={n1.cx}
              y1={n1.cy}
              x2={n2.cx}
              y2={n2.cy}
              stroke="currentColor"
              strokeWidth="0.65"
            >
              {animateGraph && (
                <>
                  <animate attributeName="x1" values={n1.vx} dur={n1.dur} repeatCount="indefinite" calcMode="spline" keySplines={OBSIDIAN_SPLINES} />
                  <animate attributeName="y1" values={n1.vy} dur={n1.dur} repeatCount="indefinite" calcMode="spline" keySplines={OBSIDIAN_SPLINES} />
                  <animate attributeName="x2" values={n2.vx} dur={n2.dur} repeatCount="indefinite" calcMode="spline" keySplines={OBSIDIAN_SPLINES} />
                  <animate attributeName="y2" values={n2.vy} dur={n2.dur} repeatCount="indefinite" calcMode="spline" keySplines={OBSIDIAN_SPLINES} />
                </>
              )}
            </line>
          );
        })}
      </g>

      {/* Primary Spokes: Central IHS connected directly to every node in the graph */}
      <g className="sanctum-magisterium-spokes" opacity="0.82">
        {OBSIDIAN_GRAPH_NODES.map(node => (
          <line
            key={`spoke-${node.id}`}
            x1="12"
            y1="12"
            x2={node.cx}
            y2={node.cy}
            stroke={node.accent ? '#FDE047' : 'currentColor'}
            strokeWidth={node.accent ? '0.85' : '0.75'}
          >
            {animateGraph && (
              <>
                <animate attributeName="x2" values={node.vx} dur={node.dur} repeatCount="indefinite" calcMode="spline" keySplines={OBSIDIAN_SPLINES} />
                <animate attributeName="y2" values={node.vy} dur={node.dur} repeatCount="indefinite" calcMode="spline" keySplines={OBSIDIAN_SPLINES} />
              </>
            )}
          </line>
        ))}
      </g>

      {/* Floating Obsidian Knowledge Graph Nodes */}
      <g className="sanctum-magisterium-nodes">
        {OBSIDIAN_GRAPH_NODES.map(node => (
          <circle
            key={`node-${node.id}`}
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill={node.accent ? '#FDE047' : 'currentColor'}
            stroke="#1C120C"
            strokeWidth="0.45"
          >
            {animateGraph && (
              <>
                <animate attributeName="cx" values={node.vx} dur={node.dur} repeatCount="indefinite" calcMode="spline" keySplines={OBSIDIAN_SPLINES} />
                <animate attributeName="cy" values={node.vy} dur={node.dur} repeatCount="indefinite" calcMode="spline" keySplines={OBSIDIAN_SPLINES} />
              </>
            )}
          </circle>
        ))}
      </g>

      {/* Central IHS Hub Medallion (Christ at the center of all Church knowledge) */}
      <g className="sanctum-magisterium-ihs-hub">
        <circle
          cx="12"
          cy="12"
          r="5.35"
          fill="#1C120C"
          stroke="#FDE047"
          strokeWidth="1.05"
        />
        {/* Crisp Vector IHS Christogram with Cross rising from H */}
        {/* Letter I */}
        <path d="M8.75 10.85v3.15M8.25 10.85h1.0M8.25 14.0h1.0" stroke="#FDE047" strokeWidth="0.9" />
        {/* Letter H + Central Sacred Cross above the H crossbar */}
        <path
          d="M10.85 10.85v3.15M13.15 10.85v3.15M10.85 12.4h2.3M12.0 12.4V8.55M11.1 9.55h1.8"
          stroke="#FDE047"
          strokeWidth="0.9"
        />
        {/* Letter S */}
        <path
          d="M15.8 11.25c-.18-.3-.55-.42-.92-.42-.42 0-.74.22-.74.58 0 .42.36.58.85.72.48.14.86.34.86.82 0 .46-.4.88-.96.88-.44 0-.8-.16-.96-.46"
          stroke="#FDE047"
          strokeWidth="0.9"
        />
      </g>
    </svg>
  );
};

export const MagisteriumGraphIcon = MagisteriumKeysIcon;

/**
 * Papal Miter Icon: Traditional Roman Pontiff's liturgical miter with front cross,
 * circulus brow band, and twin hanging lappets (infulae).
 */
export const PapalMiterIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-label="Papal Miter"
  >
    {/* Tall pointed miter peak with gently curved sides */}
    <path
      d="M12 2.2C15.8 5.2 18.4 8.8 17.8 15H6.2C5.6 8.8 8.2 5.2 12 2.2Z"
      fill="currentColor"
      fillOpacity="0.12"
    />
    {/* Central liturgical cross on the miter front */}
    <path d="M12 6.2v6.8" strokeWidth="1.65" />
    <path d="M9.5 9.2h5" strokeWidth="1.65" />
    {/* Circulus (horizontal ornamental brow band) */}
    <rect x="5.8" y="15" width="12.4" height="2.6" rx="0.8" fill="currentColor" fillOpacity="0.18" />
    {/* Twin hanging lappets (infulae) */}
    <path d="M8.5 17.6L7.3 21.7l2.5-.9.5-3.2" strokeWidth="1.55" />
    <path d="M15.5 17.6l1.2 4.1-2.5-.9-.5-3.2" strokeWidth="1.55" />
  </svg>
);

/**
 * Catholic Prophecy Icon: The New Jerusalem descending out of heaven (Revelation 21:2)
 * — ornate tiered Holy City with central golden dome & cross, twin spires, battlements,
 * three arched pearly gates, and radiant heavenly light descending toward earth on hover.
 */
export const CatholicProphecyScrollIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const rawId = React.useId();
  const glowId = `sanctum-new-jerusalem-glow-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} sanctum-new-jerusalem-icon overflow-visible`}
      aria-label="Catholic Prophecy — The New Jerusalem Descending"
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#FDE047" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Five Heavenly Light Rays Fanning Down from Above */}
      <g className="sanctum-new-jerusalem-rays" stroke="#FDE047" strokeWidth="0.95">
        <line x1="12" y1="0.8" x2="12" y2="3.1" />
        <line x1="8.2" y1="1.3" x2="9.3" y2="3.7" />
        <line x1="15.8" y1="1.3" x2="14.7" y2="3.7" />
        <line x1="4.9" y1="2.6" x2="6.4" y2="4.7" opacity="0.7" />
        <line x1="19.1" y1="2.6" x2="17.6" y2="4.7" opacity="0.7" />
      </g>

      {/* Descending Holy City: The New Jerusalem */}
      <g className="sanctum-new-jerusalem-city">
        {/* Radiant Divine Glory Mandorla Behind the Holy City (Rev 21:23) */}
        <circle
          cx="12"
          cy="11.6"
          r="7.6"
          fill={`url(#${glowId})`}
          stroke="none"
          className="sanctum-new-jerusalem-aura"
        />

        {/* Luminous Golden Cross Crowning the Central Dome */}
        <g className="sanctum-new-jerusalem-cross" stroke="#FDE047" strokeWidth="1.4">
          <line x1="12" y1="3.8" x2="12" y2="6.9" />
          <line x1="10.7" y1="5.0" x2="13.3" y2="5.0" />
        </g>

        {/* Central Temple Dome & Golden Drum */}
        <path
          d="M8.8 11.4 C8.8 8.3 10.2 6.9 12 6.9 C13.8 6.9 15.2 8.3 15.2 11.4 Z"
          fill="#FDE047"
          fillOpacity="0.18"
          stroke="#FDE047"
          strokeWidth="1.2"
          className="sanctum-new-jerusalem-dome"
        />
        {/* Subtle Sacred Dome Ribs */}
        <path
          d="M12 6.9 V11.4 M10.3 7.5 Q10.6 9.4 10.5 11.4 M13.7 7.5 Q13.4 9.4 13.5 11.4"
          stroke="#FDE047"
          strokeWidth="0.75"
          opacity="0.58"
        />

        {/* Twin Flanking Towers with Pointed Spires */}
        <path
          d="M5.1 13.6 V10.5 L6.35 8.5 L7.6 10.5 V13.6"
          fill="currentColor"
          fillOpacity="0.14"
          strokeWidth="1.15"
        />
        <path
          d="M16.4 13.6 V10.5 L17.65 8.5 L18.9 10.5 V13.6"
          fill="currentColor"
          fillOpacity="0.14"
          strokeWidth="1.15"
        />
        {/* Tiny Glowing Spire Finials & Lancet Windows */}
        <circle cx="6.35" cy="8.1" r="0.45" fill="#FDE047" stroke="none" />
        <circle cx="17.65" cy="8.1" r="0.45" fill="#FDE047" stroke="none" />
        <line x1="6.35" y1="11.2" x2="6.35" y2="12.4" stroke="#FDE047" strokeWidth="0.85" opacity="0.85" />
        <line x1="17.65" y1="11.2" x2="17.65" y2="12.4" stroke="#FDE047" strokeWidth="0.85" opacity="0.85" />

        {/* Inner Clerestory Gallery Joining Towers & Central Dome */}
        <path
          d="M7.6 13.6 V11.4 H16.4 V13.6"
          fill="currentColor"
          fillOpacity="0.12"
          strokeWidth="1.1"
        />

        {/* Great High Rampart Wall with Battlements (Rev 21:12) */}
        <path
          d="M4.2 17.8 V13.5 H5.5 V14.2 H7.1 V13.5 H8.7 V14.2 H10.2 V13.5 H13.8 V14.2 H15.3 V13.5 H16.9 V14.2 H18.5 V13.5 H19.8 V17.8 Z"
          fill="currentColor"
          fillOpacity="0.18"
          strokeWidth="1.2"
          className="sanctum-new-jerusalem-walls"
        />

        {/* Jewel Foundation Trim Line (Rev 21:19) */}
        <line
          x1="4.4"
          y1="17.8"
          x2="19.6"
          y2="17.8"
          stroke="#FDE047"
          strokeWidth="1.15"
          opacity="0.8"
        />

        {/* Three Arched Pearly Gates (Rev 21:13) */}
        <path
          d="M10.75 17.8 V15.35 A1.25 1.25 0 0 1 13.25 15.35 V17.8"
          stroke="#FDE047"
          strokeWidth="1.2"
          fill="#FDE047"
          fillOpacity="0.28"
          className="sanctum-new-jerusalem-gate"
        />
        <path
          d="M6.35 17.8 V15.95 A0.65 0.65 0 0 1 7.65 15.95 V17.8"
          stroke="#FDE047"
          strokeWidth="0.95"
          fill="#FDE047"
          fillOpacity="0.18"
          opacity="0.85"
        />
        <path
          d="M16.35 17.8 V15.95 A0.65 0.65 0 0 1 17.65 15.95 V17.8"
          stroke="#FDE047"
          strokeWidth="0.95"
          fill="#FDE047"
          fillOpacity="0.18"
          opacity="0.85"
        />

        {/* Celestial Cloud Wisps & Golden Glory Cradling the Descending City */}
        <ellipse
          cx="12"
          cy="18.35"
          rx="6.6"
          ry="1.05"
          fill="#FDE047"
          fillOpacity="0.22"
          stroke="none"
          className="sanctum-new-jerusalem-glory"
        />
        <path
          d="M3.1 18.2 Q4.6 17.1 6.4 18.1 M17.6 18.1 Q19.4 17.1 20.9 18.2"
          stroke="currentColor"
          strokeWidth="0.95"
          opacity="0.55"
        />
      </g>

      {/* Waiting Earth Horizon Arc Below */}
      <path
        d="M2.0 21.8 Q12 19.1 22.0 21.8"
        strokeWidth="1.35"
        opacity="0.62"
        className="sanctum-new-jerusalem-horizon"
      />
    </svg>
  );
};

/**
 * Church Finder Icon: Map pin drops onto the golden location spot,
 * and the gold rises upward inside the pin to form a luminous cross.
 */
export const ParishFinderPinIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const rawId = React.useId();
  const clipId = `sanctum-parish-pin-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} sanctum-parish-finder-icon overflow-visible`}
      aria-label="Church Finder — Map Pin Dropping onto Golden Location Forming a Cross"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M12 20.1c-3.9-3.7-6.5-6.8-6.5-10.1a6.5 6.5 0 1 1 13 0c0 3.3-2.6 6.4-6.5 10.1Z" />
        </clipPath>
      </defs>

      {/* Map Ground Location Ring */}
      <ellipse
        cx="12"
        cy="20.4"
        rx="5.4"
        ry="1.6"
        strokeWidth="1.05"
        opacity="0.45"
      />

      {/* Outward Golden Touchdown Ripple */}
      <ellipse
        cx="12"
        cy="20.4"
        rx="5.4"
        ry="1.6"
        stroke="#FDE047"
        strokeWidth="1.2"
        className="sanctum-parish-gold-ripple"
      />

      {/* Glowing Gold of the Location Spot (drawn upward into the pin) */}
      <ellipse
        cx="12"
        cy="20.4"
        rx="2.35"
        ry="0.95"
        fill="#FDE047"
        stroke="none"
        className="sanctum-parish-gold-spot"
      />

      {/* Dropping Teardrop Map Pin */}
      <g className="sanctum-parish-pin-drop">
        <path
          d="M12 20.1c-3.9-3.7-6.5-6.8-6.5-10.1a6.5 6.5 0 1 1 13 0c0 3.3-2.6 6.4-6.5 10.1Z"
          fill="currentColor"
          fillOpacity="0.12"
          strokeWidth="1.65"
        />

        {/* Gold Rising from the Location Tip to Form the Cross Inside the Pin */}
        <g clipPath={`url(#${clipId})`}>
          <circle
            cx="12"
            cy="9.2"
            r="3.2"
            fill="#FDE047"
            fillOpacity="0.22"
            stroke="none"
            className="sanctum-parish-cross-halo"
          />
          <line
            x1="12"
            y1="6.4"
            x2="12"
            y2="13.4"
            stroke="#FDE047"
            strokeWidth="1.9"
            className="sanctum-parish-gold-stem"
          />
          <line
            x1="9.2"
            y1="9.1"
            x2="14.8"
            y2="9.1"
            stroke="#FDE047"
            strokeWidth="1.9"
            className="sanctum-parish-gold-crossbar"
          />
        </g>
      </g>
    </svg>
  );
};

/**
 * Virtual Pilgrimages Icon: Tri-fold map where a golden line threads its way across,
 * making short pauses at pilgrimage waypoints before proceeding to the destination.
 */
export const VirtualPilgrimageShellIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.55"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} sanctum-pilgrimage-map-icon overflow-visible`}
    aria-label="Virtual Pilgrimages — Golden Pilgrimage Route Across Map"
  >
    {/* Tri-Fold Map Outer Silhouette */}
    <path
      d="M2.4 5.6 L8.8 3.6 L15.2 5.6 L21.6 3.6 V18.4 L15.2 20.4 L8.8 18.4 L2.4 20.4 Z"
      fill="currentColor"
      fillOpacity="0.1"
      strokeWidth="1.5"
    />

    {/* Subtle Center Panel Fold Shade */}
    <path
      d="M8.8 3.6 L15.2 5.6 V20.4 L8.8 18.4 Z"
      fill="currentColor"
      fillOpacity="0.06"
      stroke="none"
    />

    {/* Tri-Fold Vertical Map Creases */}
    <line x1="8.8" y1="3.6" x2="8.8" y2="18.4" strokeWidth="1.05" opacity="0.48" />
    <line x1="15.2" y1="5.6" x2="15.2" y2="20.4" strokeWidth="1.05" opacity="0.48" />

    {/* Subtle Dashed Guide Trail Visible at Rest */}
    <path
      d="M5.0 16.4 Q6.2 11.4 9.6 9.6 Q12.2 10.0 14.4 15.2 Q17.6 14.4 19.0 7.8"
      strokeWidth="0.95"
      strokeDasharray="1.4 1.7"
      opacity="0.34"
    />

    {/* Muted Resting Waypoint Markers */}
    <circle cx="9.6" cy="9.6" r="0.8" fill="currentColor" stroke="none" opacity="0.38" />
    <circle cx="14.4" cy="15.2" r="0.8" fill="currentColor" stroke="none" opacity="0.38" />
    <circle cx="19.0" cy="7.8" r="0.85" fill="currentColor" stroke="none" opacity="0.42" />

    {/* Threading Golden Route — Segment 1 (Start to Stop 1) */}
    <path
      d="M5.0 16.4 Q6.2 11.4 9.6 9.6"
      pathLength={100}
      stroke="#FDE047"
      strokeWidth="1.75"
      className="sanctum-pilgrimage-seg sanctum-pilgrimage-seg-1"
    />

    {/* Threading Golden Route — Segment 2 (Stop 1 to Stop 2) */}
    <path
      d="M9.6 9.6 Q12.2 10.0 14.4 15.2"
      pathLength={100}
      stroke="#FDE047"
      strokeWidth="1.75"
      className="sanctum-pilgrimage-seg sanctum-pilgrimage-seg-2"
    />

    {/* Threading Golden Route — Segment 3 (Stop 2 to Final Shrine) */}
    <path
      d="M14.4 15.2 Q17.6 14.4 19.0 7.8"
      pathLength={100}
      stroke="#FDE047"
      strokeWidth="1.75"
      className="sanctum-pilgrimage-seg sanctum-pilgrimage-seg-3"
    />

    {/* Origin Dot (Glowing Gold at Start) */}
    <circle
      cx="5.0"
      cy="16.4"
      r="1.15"
      fill="#FDE047"
      stroke="none"
      className="sanctum-pilgrimage-start"
    />

    {/* Short Stop 1 Pulse & Waypoint */}
    <circle
      cx="9.6"
      cy="9.6"
      r="2.2"
      stroke="#FDE047"
      strokeWidth="0.95"
      className="sanctum-pilgrimage-pulse sanctum-pilgrimage-pulse-1"
    />
    <circle
      cx="9.6"
      cy="9.6"
      r="1.2"
      fill="#FDE047"
      stroke="none"
      className="sanctum-pilgrimage-stop sanctum-pilgrimage-stop-1"
    />

    {/* Short Stop 2 Pulse & Waypoint */}
    <circle
      cx="14.4"
      cy="15.2"
      r="2.2"
      stroke="#FDE047"
      strokeWidth="0.95"
      className="sanctum-pilgrimage-pulse sanctum-pilgrimage-pulse-2"
    />
    <circle
      cx="14.4"
      cy="15.2"
      r="1.2"
      fill="#FDE047"
      stroke="none"
      className="sanctum-pilgrimage-stop sanctum-pilgrimage-stop-2"
    />

    {/* Destination Shrine Arrival Pulse & Beacon */}
    <circle
      cx="19.0"
      cy="7.8"
      r="2.5"
      stroke="#FDE047"
      strokeWidth="1"
      className="sanctum-pilgrimage-pulse sanctum-pilgrimage-pulse-3"
    />
    <circle
      cx="19.0"
      cy="7.8"
      r="1.35"
      fill="#FDE047"
      stroke="none"
      className="sanctum-pilgrimage-stop sanctum-pilgrimage-stop-3"
    />
  </svg>
);

/**
 * Global Catholic Radio Icon: Modern radio whose telescopic antenna slowly rises upwards,
 * then bends small articulated arms horizontally to form a luminous golden cross.
 */
export const CatholicRadioNavIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  const rawId = React.useId();
  const clipId = `sanctum-radio-antenna-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} sanctum-catholic-radio-icon overflow-visible`}
      aria-label="Catholic Radio — Radio with rising antenna forming a cross"
    >
      <defs>
        {/* Clips the telescopic antenna neatly at the top edge of the radio body (y = 11.5) */}
        <clipPath id={clipId}>
          <rect x="0" y="0" width="24" height="11.6" />
        </clipPath>
      </defs>

      {/* Rising Telescopic Antenna & Articulated Bending Crossbar */}
      <g clipPath={`url(#${clipId})`}>
        <g className="sanctum-radio-antenna-rise">
          {/* Main vertical telescopic antenna mast */}
          <line
            x1="12"
            y1="2.1"
            x2="12"
            y2="11.6"
            strokeWidth="1.65"
            className="sanctum-radio-antenna-mast"
          />

          {/* Small upper antenna segment bending left (-90deg) to form left cross arm */}
          <line
            x1="12"
            y1="5.2"
            x2="12"
            y2="2.1"
            strokeWidth="1.6"
            className="sanctum-radio-antenna-arm-left"
          />

          {/* Small upper antenna segment bending right (+90deg) to form right cross arm */}
          <line
            x1="12"
            y1="5.2"
            x2="12"
            y2="2.1"
            strokeWidth="1.6"
            className="sanctum-radio-antenna-arm-right"
          />

          {/* Tiny antenna tip finial */}
          <circle
            cx="12"
            cy="2.1"
            r="0.7"
            fill="currentColor"
            stroke="none"
            className="sanctum-radio-antenna-tip"
          />
        </g>
      </g>

      {/* Antenna mount collar on top of radio */}
      <path d="M10.8 11.5h2.4" strokeWidth="1.8" />

      {/* Modern Tabletop Radio Body */}
      <rect
        x="3"
        y="11.5"
        width="18"
        height="10"
        rx="2.2"
        fill="currentColor"
        fillOpacity="0.1"
        strokeWidth="1.7"
      />

      {/* Left Acoustic Speaker Grille Lines */}
      <line x1="5.8" y1="14.5" x2="10.4" y2="14.5" strokeWidth="1.35" opacity="0.82" />
      <line x1="5.8" y1="16.5" x2="10.4" y2="16.5" strokeWidth="1.35" opacity="0.82" />
      <line x1="5.8" y1="18.5" x2="10.4" y2="18.5" strokeWidth="1.35" opacity="0.82" />

      {/* Right Digital Display Screen */}
      <rect
        x="12.9"
        y="13.7"
        width="5.4"
        height="2.3"
        rx="0.55"
        strokeWidth="1.25"
        fill="currentColor"
        fillOpacity="0.12"
      />

      {/* Rotary Tuning Dial */}
      <circle cx="15.6" cy="18.6" r="1.3" strokeWidth="1.35" />
    </svg>
  );
};

/**
 * Catholic Cinema Icon: Classic Cinema Countdown Leader (3, 2, 1)
 * where the final "1" illuminates in the form of a luminous golden Cross.
 */
export const CatholicCinemaNavIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} sanctum-catholic-cinema-icon overflow-visible`}
    aria-label="Catholic Cinema — 3, 2, 1 Countdown with Cross"
  >
    {/* Outer Film Leader Frame Circle */}
    <circle
      cx="12"
      cy="12"
      r="9.7"
      fill="currentColor"
      fillOpacity="0.08"
      strokeWidth="1.55"
    />

    {/* Inner Countdown Target Ring */}
    <circle
      cx="12"
      cy="12"
      r="7.1"
      strokeWidth="0.9"
      opacity="0.45"
      className="sanctum-cinema-inner-ring"
    />

    {/* Classic Film-Leader Crosshair Ticks (12, 3, 6, 9 o'clock) */}
    <g strokeWidth="1" opacity="0.48">
      <line x1="12" y1="2.3" x2="12" y2="4.7" />
      <line x1="12" y1="19.3" x2="12" y2="21.7" />
      <line x1="2.3" y1="12" x2="4.7" y2="12" />
      <line x1="19.3" y1="12" x2="21.7" y2="12" />
    </g>

    {/* Rotating Cinema Countdown Sweep Arm */}
    <g className="sanctum-cinema-sweep">
      <path
        d="M12 12 L12 2.6 A9.4 9.4 0 0 0 6.2 4.6 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="none"
      />
      <line x1="12" y1="12" x2="12" y2="2.6" strokeWidth="1.15" />
    </g>

    {/* Countdown Digit: 3 (visible at rest and during Beat 1) */}
    <g className="sanctum-cinema-digit-3">
      <path
        d="M9.6 8.6 C10.4 7.7 14.0 7.6 14.4 9.6 C14.7 11.0 13.3 11.9 11.4 12.0 C13.6 12.1 14.9 13.1 14.5 14.7 C14.0 16.4 10.4 16.4 9.5 15.5"
        strokeWidth="1.9"
      />
    </g>

    {/* Countdown Digit: 2 (visible during Beat 2) */}
    <g className="sanctum-cinema-digit-2">
      <path
        d="M9.7 9.7 C9.8 7.45 14.3 7.45 14.4 9.8 C14.5 11.3 12.5 12.7 9.5 16.0 L14.7 16.0"
        strokeWidth="1.9"
      />
    </g>

    {/* Countdown Finale: "1" in the form of a Golden Cross (same height as 3 and 2) */}
    <g className="sanctum-cinema-cross-1">
      <circle
        cx="12"
        cy="10.6"
        r="2.9"
        fill="#FDE047"
        fillOpacity="0.2"
        stroke="none"
      />
      <line x1="12" y1="8.0" x2="12" y2="16.0" stroke="#FDE047" strokeWidth="1.9" />
      <line x1="9.2" y1="10.6" x2="14.8" y2="10.6" stroke="#FDE047" strokeWidth="1.9" />
    </g>
  </svg>
);

/**
 * Catholic Warfare Icon: An unarmored man stands firm, then the pieces of the
 * Armor of God (greaves, belt, breastplate & pauldrons, helmet, shield, sword)
 * slowly glide in and snap onto him on hover.
 */
export const CatholicWarfareSwordShieldIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} sanctum-warfare-armor-icon overflow-visible`}
    aria-label="Spiritual Warfare — Putting on the Armor of God"
  >
    {/* Subtle Golden Aura once fully armored */}
    <ellipse
      className="sanctum-warfare-aura"
      cx="12"
      cy="12.2"
      rx="8.4"
      ry="9.6"
      fill="#FDE047"
      fillOpacity="0.16"
      stroke="none"
    />

    {/* Base Unarmored Man Standing Firm */}
    <g className="sanctum-warfare-figure">
      {/* Ground line */}
      <line x1="7.2" y1="21.7" x2="16.8" y2="21.7" strokeWidth="1.2" strokeOpacity="0.42" />
      {/* Head */}
      <circle cx="12" cy="5.7" r="2.05" fill="currentColor" fillOpacity="0.1" strokeWidth="1.55" />
      {/* Torso */}
      <path
        d="M9.5 8.8 C9.5 8.15 10.6 7.95 12 7.95 C13.4 7.95 14.5 8.15 14.5 8.8 L14.0 14.6 H10.0 Z"
        fill="currentColor"
        fillOpacity="0.09"
        strokeWidth="1.55"
      />
      {/* Arms at sides */}
      <path d="M9.4 9.0 L7.4 14.0" strokeWidth="1.5" />
      <path d="M14.6 9.0 L16.6 14.0" strokeWidth="1.5" />
      {/* Legs standing firm */}
      <path d="M10.5 14.6 L9.7 21.1" strokeWidth="1.55" />
      <path d="M13.5 14.6 L14.3 21.1" strokeWidth="1.55" />
    </g>

    {/* 1. Greaves / Shoes of Peace */}
    <g className="sanctum-warfare-piece sanctum-warfare-greaves">
      <path
        d="M9.2 18.0 H10.7 L10.5 21.3 H8.7 Z"
        stroke="#FDE047"
        fill="#FDE047"
        fillOpacity="0.28"
        strokeWidth="1.2"
      />
      <path
        d="M13.3 18.0 H14.8 L15.3 21.3 H13.5 Z"
        stroke="#FDE047"
        fill="#FDE047"
        fillOpacity="0.28"
        strokeWidth="1.2"
      />
    </g>

    {/* 2. Belt of Truth */}
    <g className="sanctum-warfare-piece sanctum-warfare-belt">
      <path
        d="M9.4 13.7 H14.6 V15.0 H9.4 Z"
        stroke="#FDE047"
        fill="#FDE047"
        fillOpacity="0.26"
        strokeWidth="1.2"
      />
      <rect
        x="11.25"
        y="13.45"
        width="1.5"
        height="1.75"
        rx="0.25"
        stroke="#FDE047"
        fill="#FDE047"
        fillOpacity="0.55"
        strokeWidth="1.05"
      />
    </g>

    {/* 3. Breastplate of Righteousness & Shoulder Pauldrons */}
    <g className="sanctum-warfare-piece sanctum-warfare-breastplate">
      <path
        d="M9.1 8.3 H14.9 L14.4 13.3 L12 14.1 L9.6 13.3 Z"
        stroke="#FDE047"
        fill="#FDE047"
        fillOpacity="0.26"
        strokeWidth="1.35"
      />
      {/* Engraved Cross on Breastplate */}
      <line x1="12" y1="9.4" x2="12" y2="12.7" stroke="#FDE047" strokeWidth="1.05" />
      <line x1="10.75" y1="10.7" x2="13.25" y2="10.7" stroke="#FDE047" strokeWidth="1.05" />
      {/* Left & Right Pauldrons */}
      <path d="M7.9 9.8 C8.1 8.4 8.9 7.9 9.8 8.3" stroke="#FDE047" strokeWidth="1.7" />
      <path d="M16.1 9.8 C15.9 8.4 15.1 7.9 14.2 8.3" stroke="#FDE047" strokeWidth="1.7" />
    </g>

    {/* 4. Helmet of Salvation */}
    <g className="sanctum-warfare-piece sanctum-warfare-helmet">
      <path
        d="M9.5 6.4 C9.5 3.9 10.6 2.9 12 2.9 C13.4 2.9 14.5 3.9 14.5 6.4 L13.8 7.5 H10.2 Z"
        stroke="#FDE047"
        fill="#FDE047"
        fillOpacity="0.28"
        strokeWidth="1.35"
      />
      <line x1="12" y1="1.3" x2="12" y2="2.9" stroke="#FDE047" strokeWidth="1.65" />
      <line x1="10.4" y1="5.5" x2="13.6" y2="5.5" stroke="#FDE047" strokeWidth="0.95" strokeOpacity="0.9" />
      <line x1="12" y1="5.5" x2="12" y2="7.3" stroke="#FDE047" strokeWidth="0.95" strokeOpacity="0.9" />
    </g>

    {/* 5. Shield of Faith */}
    <g className="sanctum-warfare-piece sanctum-warfare-shield">
      <path
        d="M5.6 10.3 L8.0 11.2 V14.4 C8.0 16.3 6.9 17.5 5.6 18.2 C4.3 17.5 3.2 16.3 3.2 14.4 V11.2 Z"
        stroke="#FDE047"
        fill="#FDE047"
        fillOpacity="0.26"
        strokeWidth="1.35"
      />
      <line x1="5.6" y1="12.1" x2="5.6" y2="16.1" stroke="#FDE047" strokeWidth="1.05" />
      <line x1="4.4" y1="13.6" x2="6.8" y2="13.6" stroke="#FDE047" strokeWidth="1.05" />
    </g>

    {/* 6. Sword of the Spirit */}
    <g className="sanctum-warfare-piece sanctum-warfare-sword">
      <line x1="18.2" y1="13.2" x2="18.2" y2="6.1" stroke="#FDE047" strokeWidth="1.6" />
      <line x1="16.4" y1="13.4" x2="20.0" y2="13.4" stroke="#FDE047" strokeWidth="1.5" />
      <line x1="18.2" y1="13.4" x2="18.2" y2="15.9" stroke="#FDE047" strokeWidth="1.5" />
    </g>
  </svg>
);

// 39. Catholic Apologetics — Shield of Faith with Slowly Glowing Outline & Radiant Cross
// On hover: the shield outline slowly glows in warm gold while the central cross shines brightly and slowly with radiating light.
export const CatholicApologeticsIcon: React.FC<IconProps> = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} sanctum-apologetics-icon overflow-visible`}
    aria-hidden="true"
  >
    {/* Soft radiant halo behind the central Cross */}
    <circle
      className="sanctum-apologetics-cross-halo"
      cx="12"
      cy="10.7"
      r="4.4"
      fill="#FEF08A"
      fillOpacity="0.34"
      stroke="none"
    />

    {/* Subtle golden glow layer tracing the shield outline */}
    <path
      className="sanctum-apologetics-shield-glow"
      d="M12 2.4 L19.6 5.4 V11.4 C19.6 16.4 16.2 20.1 12 21.8 C7.8 20.1 4.4 16.4 4.4 11.4 V5.4 Z"
      stroke="#FDE047"
      strokeWidth="2.2"
      fill="none"
    />

    {/* Primary crisp shield outline */}
    <path
      className="sanctum-apologetics-shield-outline"
      d="M12 2.4 L19.6 5.4 V11.4 C19.6 16.4 16.2 20.1 12 21.8 C7.8 20.1 4.4 16.4 4.4 11.4 V5.4 Z"
      fill="currentColor"
      fillOpacity="0.06"
    />

    {/* Delicate shining diagonal rays from the center of the Cross */}
    <g className="sanctum-apologetics-cross-rays" stroke="#FEF9C3" strokeWidth="1.05">
      <line x1="9.7" y1="8.4" x2="8.5" y2="7.2" />
      <line x1="14.3" y1="8.4" x2="15.5" y2="7.2" />
      <line x1="9.7" y1="13.0" x2="8.5" y2="14.2" />
      <line x1="14.3" y1="13.0" x2="15.5" y2="14.2" />
    </g>

    {/* Central Cross shining brightly but slowly */}
    <g className="sanctum-apologetics-cross">
      <line x1="12" y1="6.6" x2="12" y2="17.2" strokeWidth="1.9" />
      <line x1="8.1" y1="10.7" x2="15.9" y2="10.7" strokeWidth="1.9" />
    </g>
  </svg>
);

// 40. Catholic Confraternities — The Miraculous Medal Radiating Graces
// Default: crisp oval Miraculous Medal with bail loop, Marian "M" & Cross, and the Two Hearts.
// On hover: the medal turns gracefully once into warm gold as rays of grace stream outward.
export const CatholicConfraternitiesIcon: React.FC<IconProps> = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} sanctum-confraternities-icon overflow-visible`}
    aria-hidden="true"
  >
    {/* Soft radiant golden aura behind the medal */}
    <ellipse
      className="sanctum-medal-aura"
      cx="12"
      cy="13.1"
      rx="8.2"
      ry="9.6"
      fill="#FDE047"
      fillOpacity="0.18"
      stroke="none"
    />

    {/* Rays of Grace streaming outward from the Miraculous Medal */}
    <g className="sanctum-medal-rays" stroke="#FEF08A" strokeWidth="1.15">
      {/* Left rays */}
      <line x1="4.7" y1="10.2" x2="2.2" y2="9.1" />
      <line x1="4.4" y1="13.5" x2="1.7" y2="14.0" />
      <line x1="5.2" y1="16.9" x2="2.6" y2="18.6" />
      {/* Right rays */}
      <line x1="19.3" y1="10.2" x2="21.8" y2="9.1" />
      <line x1="19.6" y1="13.5" x2="22.3" y2="14.0" />
      <line x1="18.8" y1="16.9" x2="21.4" y2="18.6" />
    </g>

    {/* Turning Miraculous Medal Body */}
    <g className="sanctum-medal-body">
      {/* Top suspension bail ring */}
      <circle
        className="sanctum-medal-rim"
        cx="12"
        cy="2.7"
        r="1.15"
        strokeWidth="1.35"
      />

      {/* Outer oval Miraculous Medal silhouette */}
      <ellipse
        className="sanctum-medal-oval"
        cx="12"
        cy="13.2"
        rx="6.5"
        ry="8.9"
        fill="currentColor"
        fillOpacity="0.08"
        strokeWidth="1.6"
      />

      {/* Fine inner engraved oval ring */}
      <ellipse
        className="sanctum-medal-inner"
        cx="12"
        cy="13.2"
        rx="4.9"
        ry="7.2"
        strokeWidth="0.75"
        strokeOpacity="0.6"
      />

      {/* Iconic Marian Cross rising above the bar */}
      <g className="sanctum-medal-emblem">
        <line x1="12" y1="7.1" x2="12" y2="11.5" strokeWidth="1.35" />
        <line x1="10.3" y1="8.7" x2="13.7" y2="8.7" strokeWidth="1.35" />
        <line x1="9.3" y1="11.5" x2="14.7" y2="11.5" strokeWidth="1.15" />

        {/* Graceful Marian "M" */}
        <path d="M9.1 16.4 V12.8 L12 15.1 L14.9 12.8 V16.4" strokeWidth="1.35" />

        {/* Two Sacred Hearts (Jesus & Mary) subtly beneath the M */}
        <circle cx="10.5" cy="18.2" r="0.65" fill="currentColor" stroke="none" />
        <circle cx="13.5" cy="18.2" r="0.65" fill="currentColor" stroke="none" />
      </g>
    </g>
  </svg>
);

// 41. Doctors of the Church — Illuminated Theological Tome, Scholar's Quill & Star of Wisdom
// Default: open doctoral codex crowned by a fine cross-star of wisdom and a poised quill.
// On hover: the wisdom sunburst shines warmly once as the quill glides gently across the page.
export const CatholicDoctorsIcon: React.FC<IconProps> = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`${className} sanctum-doctors-icon overflow-visible`}
    aria-hidden="true"
  >
    {/* Radiant halo & wisdom rays above the open tome */}
    <circle
      className="sanctum-doctors-halo"
      cx="11.5"
      cy="5.2"
      r="4.2"
      fill="#FDE047"
      fillOpacity="0.2"
      stroke="none"
    />
    <g className="sanctum-doctors-star">
      <line x1="11.5" y1="2.1" x2="11.5" y2="7.5" strokeWidth="1.35" />
      <line x1="8.9" y1="4.8" x2="14.1" y2="4.8" strokeWidth="1.35" />
      <line x1="9.7" y1="3.1" x2="10.4" y2="3.8" strokeWidth="1.0" />
      <line x1="13.3" y1="3.1" x2="12.6" y2="3.8" strokeWidth="1.0" />
      <line x1="9.7" y1="6.5" x2="10.4" y2="5.8" strokeWidth="1.0" />
      <line x1="13.3" y1="6.5" x2="12.6" y2="5.8" strokeWidth="1.0" />
    </g>

    {/* Open Illuminated Codex */}
    <g className="sanctum-doctors-tome">
      <path
        d="M2.6 10.6 C5.4 9.7 8.8 10.0 11.5 11.7 C14.2 10.0 17.6 9.7 20.4 10.6 V19.6 C17.6 18.7 14.2 19.0 11.5 20.6 C8.8 19.0 5.4 18.7 2.6 19.6 Z"
        fill="currentColor"
        fillOpacity="0.08"
        strokeWidth="1.55"
      />
      <line x1="11.5" y1="11.7" x2="11.5" y2="20.6" strokeWidth="1.35" />
      {/* Manuscript lines on left page */}
      <line x1="5.0" y1="13.3" x2="9.1" y2="13.9" strokeWidth="1.05" strokeOpacity="0.8" />
      <line x1="5.0" y1="15.8" x2="9.1" y2="16.4" strokeWidth="1.05" strokeOpacity="0.8" />
      {/* Manuscript line on right page */}
      <line x1="13.9" y1="16.4" x2="17.8" y2="15.8" strokeWidth="1.05" strokeOpacity="0.75" />
    </g>

    {/* Scholar's Quill Pen poised over the right folio */}
    <g className="sanctum-doctors-quill">
      <path
        d="M14.2 14.4 L17.3 9.2 C18.8 7.0 20.8 6.1 21.8 6.3 C21.5 8.1 20.4 10.4 18.6 12.1 L15.5 14.1 Z"
        fill="currentColor"
        fillOpacity="0.16"
        strokeWidth="1.35"
      />
      <line x1="13.7" y1="15.0" x2="14.5" y2="14.1" strokeWidth="1.35" />
    </g>
  </svg>
);

// 42. Papal & Episcopal Mitre — Pointed Roman Mitre with Cross Band & Infulae Lappets
export const PapalMitreIcon: React.FC<IconProps> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Two traditional infulae (lappets) hanging from the back of the mitre */}
    <path d="M8.4 17.6 L6.6 21.4" strokeWidth="1.5" />
    <path d="M15.6 17.6 L17.4 21.4" strokeWidth="1.5" />
    {/* Pointed Roman mitre body */}
    <path
      d="M12 2.4 C15.4 4.8 17.6 8.4 17.8 13.6 L17.8 17.6 H6.2 L6.2 13.6 C6.4 8.4 8.6 4.8 12 2.4 Z"
      fill="currentColor"
      fillOpacity="0.12"
    />
    {/* Horizontal circulus (lower ornamental band) */}
    <line x1="6.2" y1="14.4" x2="17.8" y2="14.4" strokeWidth="1.4" />
    {/* Vertical titulus & cross on the face of the mitre */}
    <line x1="12" y1="5.8" x2="12" y2="14.4" strokeWidth="1.4" />
    <line x1="9.6" y1="9.6" x2="14.4" y2="9.6" strokeWidth="1.4" />
  </svg>
);

// 43. Faithflix — Vertical Reel Frame with Play Emblem & Sacred Sprocket Accents
export const FaithflixNavIcon: React.FC<IconProps> = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Vertical 9:16 cinema reel screen frame */}
    <rect x="4.2" y="2.6" width="15.6" height="18.8" rx="2.4" fill="currentColor" fillOpacity="0.09" />
    {/* Subtle vertical side film rails */}
    <line x1="7.4" y1="2.8" x2="7.4" y2="21.2" strokeWidth="1.15" strokeOpacity="0.55" />
    <line x1="16.6" y1="2.8" x2="16.6" y2="21.2" strokeWidth="1.15" strokeOpacity="0.55" />
    {/* Film sprocket ticks */}
    <line x1="4.4" y1="7.5" x2="7.2" y2="7.5" strokeWidth="1.15" strokeOpacity="0.6" />
    <line x1="4.4" y1="12" x2="7.2" y2="12" strokeWidth="1.15" strokeOpacity="0.6" />
    <line x1="4.4" y1="16.5" x2="7.2" y2="16.5" strokeWidth="1.15" strokeOpacity="0.6" />
    <line x1="16.8" y1="7.5" x2="19.6" y2="7.5" strokeWidth="1.15" strokeOpacity="0.6" />
    <line x1="16.8" y1="12" x2="19.6" y2="12" strokeWidth="1.15" strokeOpacity="0.6" />
    <line x1="16.8" y1="16.5" x2="19.6" y2="16.5" strokeWidth="1.15" strokeOpacity="0.6" />
    {/* Play triangle inside screen */}
    <polygon points="10.4,8.9 14.9,12 10.4,15.1" fill="currentColor" fillOpacity="0.88" strokeWidth="1.3" />
  </svg>
);







