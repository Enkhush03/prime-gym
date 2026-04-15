export default function SectionTitle({ children, action }) {
  return (
    <div className="section-title-row">
      <h2 className="section-title">{children}</h2>
      {action ? <button className="ghost-chip">{action}</button> : null}
    </div>
  );
}
