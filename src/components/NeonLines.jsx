import "./NeonLines.css";

export default function NeonLines() {
  return (
    <div className="neon-lines">
      {[...Array(14)].map((_, i) => (
        <span key={i} className="line"></span>
      ))}
    </div>
  );
}
