
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';

function Services() {
  const services = [
    {
      icon: '💍',
      title: 'Wedding Management',
      description: 'Wedding ceremonies, engagements, receptions and destination weddings.'
    },
    {
      icon: '🎂',
      title: 'Birthday Planning',
      description: 'Kids birthdays, adult parties, surprise celebrations and themed parties.'
    },
    {
      icon: '🎉',
      title: 'Party Organization',
      description: 'New Year parties, anniversary celebrations and private gatherings.'
    },
    {
      icon: '🏢',
      title: 'Corporate Events',
      description: 'Business meetings, conferences, product launches and award ceremonies.'
    },
    {
      icon: '🌸',
      title: 'Family Functions',
      description: 'Baby showers, naming ceremonies, reunions and family gatherings.'
    },
    {
      icon: '🎊',
      title: 'Festival Celebrations',
      description: 'Festival decorations, cultural functions and seasonal celebrations.'
    },
    {
      icon: '📸',
      title: 'Photography & Videography',
      description: 'Capture special moments through professional photography and videos.'
    },
    {
      icon: '🍽️',
      title: 'Catering & Decoration',
      description: 'Food arrangements, venue decoration and customized event setups.'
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
