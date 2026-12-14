
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import {
  FiHeart,
  FiGift,
  FiMusic,
  FiBriefcase,
  FiUsers,
  FiStar
} from 'react-icons/fi';

function Services() {
  const services = [
  {
    icon: <FiHeart />,
    title: 'Wedding Management',
    description: 'Wedding ceremonies and engagements.'
  },
  {
    icon: <FiGift />,
    title: 'Birthday Planning',
    description: 'Kids birthdays and adult parties.'
  },
  {
    icon: <FiMusic />,
    title: 'Party Organization',
    description: 'New Year parties and celebrations.'
  },
  {
    icon: <FiBriefcase />,
    title: 'Corporate Events',
    description: 'Business meetings and conferences.'
  },
  {
    icon: <FiUsers />,
    title: 'Family Functions',
    description: 'Family gatherings and celebrations.'
  },
  {
    icon: <FiStar />,
    title: 'Special Celebrations',
    description: 'Festivals and special occasions.'
  }
  ];

  return (
    <>
      <section className="page-banner text-center">
        <div className="container">
          <p className="subtitle">WHAT WE OFFER</p>
          <h1>Our Event Services</h1>
          <p>Complete planning and management for every occasion.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container text-center">

          <p className="subtitle">OUR EXPERTISE</p>
          <h2>Services Designed For Every Celebration</h2>

          <p>
            From the first idea to the final celebration,
            we help organize every detail.
          </p>

          <div className="row g-4 mt-4">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                {...service}
              />
            ))}
          </div>

        </div>
      </section>

      <section className="cta-section text-center">
        <div className="container">
          <h2>Have an Event Coming Up?</h2>
          <p>Tell us your ideas and let's plan something special.</p>

          <Link to="/contact" className="btn cta-btn">
            Contact Our Team →
          </Link>
        </div>
      </section>
    </>
  );
}

export default Services;
