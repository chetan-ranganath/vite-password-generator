/**
 * Toggle Switch Component
 */
export interface ToggleProps {
  label: string;
  isActive: boolean;
  onToggle: () => void;
  id: string;
}

export function Toggle({ label, isActive, onToggle, id }: ToggleProps) {
  return (
    <div className="option">
      <label htmlFor={id}>{label}</label>
      <button
        id={id}
        className={`toggle-btn ${isActive ? "active" : ""}`}
        onClick={onToggle}
        role="switch"
        aria-checked={isActive}
      >
        <span className="toggle-slider"></span>
      </button>
    </div>
  );
}
