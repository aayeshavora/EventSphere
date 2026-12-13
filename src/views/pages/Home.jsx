
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import EventCard from '../components/EventCard';
function Home() {

  const services = [
    {
      icon: '💍',
      title: 'Wedding Planning',
      description: 'Beautiful weddings planned with love and perfection.'
    },
    {
      icon: '🎂',
      title: 'Birthday Parties',
      description: 'Creative and memorable birthday celebrations.'
    },
    {
      icon: '🎉',
      title: 'Party Organizing',
      description: 'New Year parties, anniversaries and special occasions.'
    },
    {
      icon: '🏢',
      title: 'Corporate Events',
      description: 'Professional conferences, launches and award nights.'
    },
    {
      icon: '🌸',
      title: 'Family Functions',
      description: 'Baby showers, engagements and family gatherings.'
    },
    {
      icon: '🎊',
      title: 'Special Celebrations',
      description: 'Festivals, reunions and unforgettable moments.'
    }
  ];

  const events = [
    {
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600',
      title: 'Wedding Events',
      description: 'Elegant and unforgettable weddings.'
    },
    {
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600',
      title: 'Birthday Parties',
      description: 'Fun-filled celebrations for every age.'
    },
    {
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600',
      title: 'New Year Parties',
      description: 'Celebrate new beginnings in style.'
    },
    {
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600',
      title: 'Corporate Events',
      description: 'Professional and stylish gatherings.'
    }
  ];

  return (
    <>
      {/* HERO SECTION */}

      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 hero-content">

              <p className="subtitle">
                LET'S CELEBRATE EVERY MOMENT
              </p>

              <h1>
                Every Occasion
                <br />
                <span>One Perfect Celebration</span>
              </h1>

              <p>
                From dream weddings to birthday parties,
                corporate events and grand celebrations,
                we turn your special moments into beautiful memories.
              </p>

              <Link to="/contact" className="btn primary-btn">
                Plan Your Event →
              </Link>

              <Link to="/events" className="btn secondary-btn">
                Explore Events
              </Link>

              <div className="row mt-5">

                <div className="col-4">
                  <h4>500+</h4>
                  <small>Events Organized</small>
                </div>

                <div className="col-4">
                  <h4>10+</h4>
                  <small>Years Experience</small>
                </div>

                <div className="col-4">
                  <h4>100%</h4>
                  <small>Happy Clients</small>
                </div>

              </div>
            </div>

            <div className="col-lg-6">
              <img
                className="hero-image"
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000"
                alt="Beautiful event celebration"
              />
            </div>

          </div>
        </div>
      </section>


      {/* SERVICES SECTION */}

      <section className="section-padding text-center">
        <div className="container">

          <p className="subtitle">WHAT WE DO</p>

          <h2>Our Event Management Services</h2>

          <p>
            From intimate gatherings to grand celebrations,
            we plan every detail with perfection.
          </p>

          <div className="row g-4 mt-4">

            {services.map((service, index) => (
              <ServiceCard
                key={index}
                {...service}
              />
            ))}

          </div>

          <Link to="/services" className="btn primary-btn mt-4">
            Explore Our Services →
          </Link>

        </div>
      </section>


      {/* ABOUT SECTION */}

      <section className="about-section section-padding">
        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <img
                src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900"
                className="about-image"
                alt="Beautifully decorated event venue"
              />

            </div>

            <div className="col-lg-6">

              <p className="subtitle">ABOUT ETERNA</p>

              <h2>
                More Than Organizers,
                We're Your Celebration Partners
              </h2>

              <p>
                At Eterna Events, we believe every occasion
                deserves to be special. Our team brings creativity,
                planning and passion together to create
                unforgettable experiences.
              </p>

              <p>
                Whether it's a wedding, birthday, corporate
                gathering or family celebration, we make
                your vision come alive.
              </p>

              <Link to="/about" className="btn primary-btn">
                Discover Our Story →
              </Link>

            </div>

          </div>

        </div>
      </section>


      {/* EVENT CATEGORIES */}

      <section className="section-padding text-center">

        <div className="container">

          <p className="subtitle">EXPLORE OUR EVENTS</p>

          <h2>Every Event. Every Celebration.</h2>

          <p>
            Discover the perfect event experience for your special occasion.
          </p>

          <div className="row g-4 mt-4">

            {events.map((event, index) => (
              <EventCard
                key={index}
                {...event}
              />
            ))}

          </div>

          <Link to="/events" className="btn primary-btn mt-4">
            View All Events →
          </Link>

        </div>

      </section>


      {/* TESTIMONIAL SECTION */}

      <section className="testimonial-section section-padding text-center">

        <div className="container">

          <p className="subtitle">CLIENT EXPERIENCES</p>

          <h2>Happy Moments, Happy Memories</h2>

          <p className="testimonial-text">
            "Eterna Events made our celebration truly special!
            Everything was perfectly organized, from the decorations
            to the smallest details. We had an unforgettable experience!"
          </p>

          <h6>— Riya & Aarav</h6>

        </div>

      </section>


      {/* CALL TO ACTION */}

      <section className="cta-section text-center">

        <div className="container">

          <h2>Your Celebration Starts Here</h2>

          <p>
            Have an occasion coming up? Let's make it extraordinary.
          </p>

          <Link to="/contact" className="btn cta-btn">
            Plan Your Celebration →
          </Link>

        </div>

      </section>

    </>
  );
}

export default Home;
