import './EditorialMarquee.css';

const disciplineItems = [
  'Artificial Intelligence & Machine Learning',
  'React & TypeScript',
  'Editorial UI / UX Design',
  'Software Engineering Foundations',
  'Python & Data Exploration',
  'Accessible Web Interfaces',
];

/**
 * Restrained architectural ticker strip displaying core study & craft disciplines.
 * Pauses smoothly on hover/focus and switches to a static layout for reduced-motion users.
 */
export function EditorialMarquee() {
  return (
    <div className="editorial-marquee" aria-label="Areas of focus">
      <div className="editorial-marquee__fade editorial-marquee__fade--left" aria-hidden="true" />
      <div className="editorial-marquee__fade editorial-marquee__fade--right" aria-hidden="true" />

      <div className="editorial-marquee__track">
        {[0, 1].map((dupIndex) => (
          <ul
            key={dupIndex}
            className="editorial-marquee__group"
            aria-hidden={dupIndex === 1}
          >
            {disciplineItems.map((item) => (
              <li key={`${dupIndex}-${item}`} className="editorial-marquee__item">
                <span className="editorial-marquee__dot" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
