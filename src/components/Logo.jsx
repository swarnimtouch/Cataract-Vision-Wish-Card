import { LOGO, LOGO_COLORS } from '../logo';

export default function Logo({ size = 22, colors = LOGO_COLORS }) {
  const { optic, glint } = LOGO;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={LOGO.eye} stroke={colors.line} strokeWidth="1.7" />
      {LOGO.haptics.map((d) => (
        <path key={d} d={d} stroke={colors.lens} strokeWidth="1.25" />
      ))}
      <circle cx={optic.cx} cy={optic.cy} r={optic.r} fill={colors.lens} />
      <circle cx={glint.cx} cy={glint.cy} r={glint.r} fill={colors.glint} />
    </svg>
  );
}
