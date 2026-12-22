import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>NUTRIÇÃO PARA A VIDA REAL</span><LeafIcon />
      <span>DIETA ACESSÍVEL</span><LeafIcon />
      <span>QUALIDADE DE VIDA</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
