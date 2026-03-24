export function Card({ children }) {
  return (
    <div className="bg-white shadow-md rounded p-4 hover:shadow-lg transition">
      {children}
    </div>
  );
}

export function CardContent({ children }) {
  return <div className="p-2">{children}</div>;
}