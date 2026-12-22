import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>NUTRIÇÃO ESPORTIVA</span><LeafIcon />
      <span>NUTRIÇÃO CLÍNICA</span><LeafIcon />
      <span>NUTRIÇÃO COMPORTAMENTAL</span><LeafIcon />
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
