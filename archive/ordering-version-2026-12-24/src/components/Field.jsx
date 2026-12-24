/** Ploughed furrows running to the horizon, drawn from the Raithu Bazar emblem. */
const VX = 1010;
const VY = 34;
const COLORS = ['#195427', '#80592F', '#649132', '#195427', '#E6A329', '#80592F', '#195427', '#649132', '#80592F', '#195427', '#E6A329', '#195427', '#80592F', '#649132'];

export default function Field() {
  const step = 230;
  const start = -1000;
  return (
    <svg className="field" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <clipPath id="hill"><path d="M0 92 Q520 16 1010 34 T1440 62 V300 H0 Z" /></clipPath>
      </defs>
      <g clipPath="url(#hill)">
        <rect width="1440" height="300" fill="#FFFAF5" />
        {COLORS.map((fill, i) => {
          const x1 = start + i * step;
          const x2 = x1 + step - 34;
          const bend = (x) => `Q${VX + (x - VX) * 0.34} ${VY + 74} ${x} 300`;
          const back = `Q${VX + (x2 - VX) * 0.34} ${VY + 74} ${VX + (x2 - VX) * 0.012} ${VY - 6}`;
          return <path key={x1} fill={fill} d={`M${VX + (x1 - VX) * 0.012} ${VY - 6} ${bend(x1)} L${x2} 300 ${back} Z`} />;
        })}
      </g>
    </svg>
  );
}
