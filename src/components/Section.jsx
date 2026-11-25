export default function Section({ id, title, icon: Icon, className = '', children }) {
  return (
    <section className={`section ${className}`} id={id} aria-labelledby={`${id}-title`}>
      <h2 className="section__title" id={`${id}-title`}>
        {Icon && <Icon size={20} aria-hidden="true" />}
        {title}
      </h2>
      {children}
    </section>
  );
}
