export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 30,
  mass: 0.7,
};

export const SPRING_TILT = {
  stiffness: 210,
  damping: 24,
  mass: 0.65,
};

export const VIEWPORT_SECTION = {
  once: true,
  amount: 0.14,
} as const;

export const VIEWPORT_ITEM = {
  once: true,
  amount: 0.2,
} as const;
