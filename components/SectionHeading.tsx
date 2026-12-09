export default function SectionHeading({ eyebrow, title, description, id }: { eyebrow?: string; title: string; description?: string; id?: string }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
