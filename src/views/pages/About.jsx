
import { Link } from 'react-router-dom';

function About() {
  const features = [
    {
      icon: '🎯',
      title: 'Personalized Planning',
      description: 'Every event is planned according to your needs and preferences.'
    },
    {
      icon: '✨',
      title: 'Creative Ideas',
      description: 'Unique concepts and beautiful arrangements for every occasion.'
    },
    {
      icon: '🤝',
      title: 'Trusted Vendors',
      description: 'We coordinate with reliable event professionals.'
    },
    {
      icon: '💚',
      title: 'Customer Satisfaction',
      description: 'Your happiness and memorable experiences are our priority.'
    }
  ];

  return (
    <>
      <section className="page-banner text-center">
        <div className="container">
          <p className="subtitle">GET TO KNOW US</p>
          <h1>About Our Company</h1>
          <p>Creating beautiful experiences, one celebration at a time.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900"
                alt="Event celebration"
                className="about-image"
              />
            </div>

            <div className="col-lg-6">
              <p className="subtitle">OUR STORY</p>
              <h2>We Turn Your Ideas Into Unforgettable Events</h2>

              <p>
                We are an event management team dedicated to
                planning and organizing celebrations of every kind.
                From weddings and birthdays to corporate events,
                parties and family functions, we take care of
                every detail.
              </p>

              <p>
                Our goal is to make event planning simple,
                creative and enjoyable while creating memories
                that last forever.
              </p>

              <Link to="/contact" className="btn primary-btn">
                Plan Your Event →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section section-padding text-center">
        <div className="container">
          <p className="subtitle">WHY CHOOSE US</p>
          <h2>What Makes Us Different?</h2>

          <div className="row g-4 mt-4">
            {features.map((feature, index) => (
              <div className="col-md-6 col-lg-3" key={index}>
                <div className="service-card h-100">
                  <div className="service-icon">{feature.icon}</div>
                  <h5>{feature.title}</h5>
                  <p>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding text-center">
        <div className="container">
          <p className="subtitle">OUR COMMITMENT</p>
          <h2>Your Vision. Our Planning. Perfect Memories.</h2>
          <p>
            We believe every celebration deserves thoughtful planning
            and attention to detail.
          </p>

          <Link to="/services" className="btn primary-btn mt-3">
            Explore Our Services →
          </Link>
        </div>
      </section>
    </>
  );
}

export default About;
