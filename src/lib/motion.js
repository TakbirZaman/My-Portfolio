// iOS-style springs: critically-damped-ish (damping ratio ~0.85-0.9) so
// motion settles smoothly with a whisper of spring, never cartoon bounces.
// stiffness 300 / damping 30 / mass 1 ≈ UIKit spring(response: 0.35, dampingFraction: 0.85).
export const springIOS = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  mass: 1,
  restDelta: 0.001,
};

// Faster settle for press/release feedback (buttons, chips, icon buttons).
export const springPress = {
  type: "spring",
  stiffness: 500,
  damping: 38,
  mass: 1,
  restDelta: 0.001,
};

// Gentler settle for large surfaces entering the screen.
export const springSoft = {
  type: "spring",
  stiffness: 220,
  damping: 28,
  mass: 1,
  restDelta: 0.001,
};

export const springSnappy = springPress;

// Shared iOS entrance: rise a few px, scale from 0.98, fade — like a card
// being presented. MotionConfig reducedMotion="user" strips the transforms
// for reduced-motion users automatically, leaving the fade.
export const iosItem = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: springIOS },
};

export const iosStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

// Press feedback for interactive elements: subtle lift on hover, tactile
// shrink on tap — the iOS button/card response.
export const pressable = {
  whileHover: { y: -3, scale: 1.01 },
  whileTap: { scale: 0.97 },
  transition: springPress,
};
