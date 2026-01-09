export default function AutoModal({ onClose }) {
  return (
    <div className="about-backdrop">
      <div className="about-card">
        <h2>Advantage Gen</h2>
        <p>
          Advantage Gen is an AI-powered creative studio that transforms short
          ideas into high-impact marketing visuals using generative models.
        </p>
        <p>
          It enhances prompts, generates platform-optimized content, and gives
          creators full control over final output.
        </p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
