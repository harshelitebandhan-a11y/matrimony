export default function Spinner({ fullPage }) {
  return (
    <div className="spinner-wrap" style={fullPage ? { minHeight: '60vh' } : {}}>
      <div className="spinner" />
    </div>
  );
}
