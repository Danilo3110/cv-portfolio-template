// Project illustrations as inline SVG: nothing extra to load, and the colors follow the theme
// and accent (art-* classes in _projects.scss). For a real client, use screenshots instead.

function Dashboard() {
  return (
    <>
      <rect className="art-card" x="28" y="22" width="264" height="156" rx="10" />
      <rect className="art-soft" x="28" y="22" width="58" height="156" rx="10" />
      <rect className="art-accent" x="40" y="36" width="34" height="8" rx="4" />
      {[58, 74, 90, 106].map((y) => (
        <rect key={y} className="art-muted" x="40" y={y} width="30" height="6" rx="3" />
      ))}
      {[100, 162, 224].map((x) => (
        <g key={x}>
          <rect className="art-line" x={x} y="36" width="54" height="30" rx="6" />
          <rect className="art-muted" x={x + 8} y="44" width="22" height="5" rx="2.5" />
          <rect className="art-accent" x={x + 8} y="54" width="32" height="6" rx="3" />
        </g>
      ))}
      {[58, 42, 66, 50, 78, 62, 88].map((height, index) => (
        <rect
          key={index}
          className={index === 6 ? 'art-accent' : 'art-accent-soft'}
          x={104 + index * 26}
          y={166 - height}
          width="16"
          height={height}
          rx="4"
        />
      ))}
    </>
  );
}

function Landing() {
  return (
    <>
      <rect className="art-card" x="28" y="22" width="264" height="156" rx="10" />
      <rect className="art-muted" x="42" y="34" width="40" height="7" rx="3.5" />
      {[196, 222, 248].map((x) => (
        <rect key={x} className="art-muted" x={x} y="35" width="20" height="5" rx="2.5" />
      ))}
      <rect className="art-ink" x="42" y="62" width="110" height="12" rx="4" />
      <rect className="art-ink" x="42" y="80" width="86" height="12" rx="4" />
      <rect className="art-muted" x="42" y="102" width="104" height="5" rx="2.5" />
      <rect className="art-muted" x="42" y="112" width="90" height="5" rx="2.5" />
      <rect className="art-accent" x="42" y="130" width="52" height="16" rx="8" />
      <rect className="art-line" x="100" y="130" width="46" height="16" rx="8" />
      <rect className="art-soft" x="168" y="58" width="110" height="96" rx="8" />
      <path className="art-accent-soft" d="M168 140 l30 -34 22 22 18 -16 40 40 v-4 H168z" />
      <circle className="art-accent" cx="250" cy="82" r="9" />
    </>
  );
}

function Mobile() {
  return (
    <>
      <rect className="art-card" x="118" y="14" width="84" height="172" rx="14" />
      <rect className="art-muted" x="146" y="22" width="28" height="4" rx="2" />
      <circle className="art-line-stroke" cx="160" cy="66" r="24" />
      <path className="art-accent-stroke" d="M160 42 a24 24 0 1 1 -22.8 31.4" />
      <rect className="art-ink" x="150" y="62" width="20" height="8" rx="3" />
      {[104, 126, 148].map((y, index) => (
        <g key={y}>
          <rect className="art-soft" x="128" y={y} width="64" height="16" rx="5" />
          <circle className={index < 2 ? 'art-accent' : 'art-muted'} cx="138" cy={y + 8} r="4" />
          <rect className="art-muted" x="148" y={y + 6} width="34" height="4" rx="2" />
        </g>
      ))}
      <rect className="art-accent-soft" x="40" y="70" width="58" height="60" rx="10" />
      <rect className="art-accent" x="50" y="82" width="24" height="6" rx="3" />
      <rect className="art-muted" x="50" y="96" width="38" height="4" rx="2" />
      <rect className="art-muted" x="50" y="106" width="30" height="4" rx="2" />
      <rect className="art-card" x="222" y="58" width="60" height="44" rx="10" />
      <rect className="art-accent-soft" x="232" y="68" width="14" height="24" rx="3" />
      <rect className="art-accent" x="252" y="74" width="14" height="18" rx="3" />
    </>
  );
}

function Components() {
  return (
    <>
      <rect className="art-card" x="28" y="22" width="264" height="156" rx="10" />
      <rect className="art-accent" x="44" y="40" width="70" height="22" rx="8" />
      <rect className="art-line" x="122" y="40" width="70" height="22" rx="8" />
      <rect className="art-soft" x="200" y="40" width="76" height="22" rx="8" />
      <rect className="art-line" x="44" y="76" width="148" height="24" rx="8" />
      <rect className="art-muted" x="54" y="86" width="60" height="5" rx="2.5" />
      <rect className="art-accent" x="208" y="80" width="36" height="18" rx="9" />
      <circle className="art-card" cx="235" cy="89" r="6" />
      <rect className="art-line" x="252" y="80" width="24" height="18" rx="9" />
      {[44, 92, 140].map((x, index) => (
        <rect
          key={x}
          className={index === 0 ? 'art-accent-soft' : 'art-soft'}
          x={x}
          y="116"
          width="40"
          height="14"
          rx="7"
        />
      ))}
      <rect className="art-soft" x="44" y="142" width="232" height="22" rx="8" />
      <circle className="art-accent" cx="58" cy="153" r="5" />
      <rect className="art-muted" x="70" y="150" width="90" height="6" rx="3" />
    </>
  );
}

const ARTS = { dashboard: Dashboard, landing: Landing, mobile: Mobile, components: Components };

export default function ProjectArt({ type }) {
  const Art = ARTS[type] ?? Dashboard;
  return (
    <svg className="project__art" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect className="art-bg" width="320" height="200" />
      <Art />
    </svg>
  );
}
