export default function DetailList({ label, title, items }) {
  return (
    <section className="section-wrap details-layout">
      <div><p className="section-label">{label}</p><h2 className="section-title">{title}</h2></div>
      <dl className="detail-list">{items.map(([name, detail]) => (
        <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
      ))}</dl>
    </section>
  );
}
