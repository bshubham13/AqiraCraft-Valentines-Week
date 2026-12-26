import { TruffleSvg } from "./ChocolateArt";

interface ClocheArtProps {
  className?: string;
  mark?: string;
}

export default function ClocheArt({ className = "", mark = "A" }: ClocheArtProps) {
  return (
    <div className={`cloche-art ${className}`} aria-hidden="true">
      <span className="cloche-aura" />
      <span className="cloche-beam" />

      <div className="cloche-steam">
        <span />
        <span />
        <span />
      </div>

      <div className="cloche-dome">
        <span className="cloche-glass" />
        <span className="cloche-shine" />
        <span className="cloche-etch">{mark}</span>
        <span className="cloche-knob" />
        <span className="cloche-rim" />
      </div>

      <div className="cloche-tray">
        <span className="cloche-tray-top" />
        <span className="cloche-tray-edge" />
        <span className="cloche-bonbon">
          <TruffleSvg variant="gold" mark={mark} />
        </span>
        <span className="cloche-tag">{mark}</span>
      </div>
    </div>
  );
}
