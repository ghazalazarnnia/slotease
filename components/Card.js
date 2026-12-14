export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-card border border-line bg-card p-4 md:p-6 ${className}`}
    >
      {children}
    </div>
  );
}
