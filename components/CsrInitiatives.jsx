import Band from '@/components/Band';
import Eyebrow from '@/components/Eyebrow';
import CsrHero from '@/components/CsrHero';

const INITIATIVES = [
  {
    title: 'Providing Education to Unprivileged Children',
    description: 'Providing quality education through our After School Program UDAAN for all students. Our mission is to empower and uplift young minds.',
    image: '/csr-img/01 1.jpg',
  },
  {
    title: 'Skill based Learning for Uneducated Youth',
    description: 'Providing skill-based learning opportunities for uneducated youth to equip them with the necessary tools and knowledge for a brighter future.',
    image: '/csr-img/03 3 (1).jpg',                             
  },
  // {
  //   title: 'Helping Senior Citizens',
  //   description: 'Empowering and assisting senior citizens for an improved quality of life, advocating for their rights and well-being.',
  //   image: 'https://binaryfoundation.org/wp-content/uploads/2024/04/Nurturing-the-Environment.jpg',
  // },
  {
    title: 'Nurturing the Environment',
    description: 'Engaging in environmental Corporate Social Responsibility (CSR) activities to promote sustainability and protect our planet.',
    image: '/csr-img/04.jpg',
  },
];

export default function CsrInitiatives({ home = false, featured = false, sectionBackground = '' }) {
  const className = [home && 'csr-home', featured && 'csr-page-focus'].filter(Boolean).join(' ');
  const imageCards = home || featured;
  const backgroundStyle = sectionBackground ? {
    '--csr-section-image': `url("${sectionBackground}")`,
  } : undefined;

  return (
    <div
      className={home ? 'csr-home-composition' : undefined}
      style={home ? backgroundStyle : undefined}
    >
      {home && <CsrHero />}
      <Band
        tone="white"
        className={className}
        id={featured || home ? 'csr-focus' : undefined}
        style={featured ? backgroundStyle : undefined}
      >
        {!home && (
          <div className="csr-section-heading">
            <Eyebrow>Our focus</Eyebrow>
            <h2>Giving back through meaningful initiatives</h2>
          </div>
        )}
        <div className="g4 csr-initiatives">
          {INITIATIVES.map((initiative) => (
            <article className="card csr-card" key={initiative.title}>
              {imageCards && (
                <div
                  className="csr-card-media"
                  style={{ '--csr-card-image': `url("${initiative.image}")` }}
                  aria-hidden="true"
                />
              )}
              <div className={imageCards ? 'csr-card-content' : undefined}>
                <h3>{initiative.title}</h3>
                <p>{initiative.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Band>
    </div>
  );
}
