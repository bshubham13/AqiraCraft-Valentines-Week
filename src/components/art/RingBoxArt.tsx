import RingArt from "./RingArt";

interface RingBoxArtProps {
  className?: string;
  mark?: string;
  showRing?: boolean;
}

export default function RingBoxArt({
  className = "",
  mark = "A",
  showRing = true,
}: RingBoxArtProps) {
  return (
    <div className={`ringbox-art ${className}`} aria-hidden="true">
      <span className="ringbox-aura" />
      <span className="ringbox-beam" />
      <span className="ringbox-flare" />

      <div className="ringbox-rig">
        <span className="ringbox-shadow" />

        <div className="ringbox-well">
          <span className="ringbox-well-line" />
          <span className="ringbox-cushion" />
          {showRing ? (
            <div className="ringbox-ring">
              <RingArt />
            </div>
          ) : null}
          <span className="ringbox-well-glow" />
        </div>

        <div className="ringbox-front">
          <span className="ringbox-front-rim" />
          <span className="ringbox-front-sheen" />
          <span className="ringbox-front-mark" />
        </div>

        <div className="ringbox-lid">
          <span className="ringbox-lid-face">
            <span className="ringbox-lid-rim" />
            <span className="ringbox-lid-sheen" />
            <span className="ringbox-lid-mark">{mark}</span>
          </span>
          <span className="ringbox-lid-inner">
            <span className="ringbox-lid-lining" />
            <span className="ringbox-lid-glint" />
          </span>
        </div>
      </div>
    </div>
  );
}
