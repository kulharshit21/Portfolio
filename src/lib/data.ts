/**
 * Portfolio content — text copied verbatim from existing site.
 * Hero pulls from heroContent only.
 */
export const heroContent = {
  nameLines: [
    {
      parts: [
        { text: "Hi, I'm ", emphasized: false },
        { text: 'Harshit', emphasized: true },
      ],
    },
    {
      parts: [{ text: 'Kulkarni', emphasized: true }],
    },
  ] as const,
  eyebrow: 'AI systems · data platforms · applied research',
  headline: 'I build AI systems that hold up beyond the demo.',
  role:
    'Final-year Computer Science student turning ambitious ideas into measurable, production-minded systems—from streaming fraud detection to medical AI research.',
  primaryCtaLabel: 'Explore selected work',
  secondaryCtaLabel: 'View GitHub',
  portraitAlt:
    'Professional headshot of Harshit Kulkarni, a Computer Science student and ML researcher, wearing a white shirt and smiling confidently',
} as const;

/** Slim strip above footer: what you are focused on learning / shipping. */
export const siteStrip = {
  eyebrow: 'Currently building',
  body:
    'A 750GB Aditya-L1 solar-flare forecasting pipeline with distributed training, causal features, and GOES/XRS cross-validation.',
} as const;
