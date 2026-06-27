export const EASING = {
  smooth:    "power2.out",
  snappy:    "power3.out",
  elastic:   "back.out(1.2)",
  editorial: "expo.out",
} as const;

export const DURATION = {
  fast:    0.25,
  normal:  0.45,
  slow:    0.7,
  reveal:  0.9,
} as const;

export const STAGGER = {
  tight:  0.05,
  normal: 0.08,
  loose:  0.14,
} as const;
