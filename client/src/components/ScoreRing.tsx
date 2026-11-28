// A circular progress ring drawn with SVG. The stroke is "dashed" so that only
// `score`% of the circle's circumference is filled, and the colour shifts from
// red → amber → green as the score rises.

interface Props {
  score: number;
}

export function ScoreRing({ score }: Props) {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const filled = (clamped / 100) * circumference;

  const color = clamped >= 75 ? "#22c55e" : clamped >= 50 ? "#f59e0b" : "#ef4444";

  return (
    <svg className="ring" viewBox="0 0 128 128" width="128" height="128">
      {/* track */}
      <circle cx="64" cy="64" r={radius} className="ring__track" />
      {/* progress */}
      <circle
        cx="64"
        cy="64"
        r={radius}
        className="ring__progress"
        stroke={color}
        strokeDasharray={`${filled} ${circumference}`}
        transform="rotate(-90 64 64)"
      />
      <text x="64" y="60" className="ring__value" fill={color}>
        {Math.round(clamped)}
      </text>
      <text x="64" y="82" className="ring__label">
        match
      </text>
    </svg>
  );
}
