import Current from "./Current";
import "./StudentInspired.css";

/**
 * A visual-only redesign of the extracted Current admin screen.
 * Current supplies the real layout, fictional fixture records, and local demo
 * interactions; this wrapper intentionally adds no API or auth behavior.
 */
export default function StudentInspired() {
  return (
    <div className="student-inspired-preview" data-testid="student-inspired-preview">
      <Current />
    </div>
  );
}
