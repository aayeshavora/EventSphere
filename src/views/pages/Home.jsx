
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import EventCard from '../components/EventCard';
import { useNavigate } from 'react-router-dom';
import {
  Gem,
  CakeSlice,
  PartyPopper,
  Building2,
  Flower2,
  Sparkles
} from 'lucide-react';

import weddingImage from '../../assets/images/images/wedding.jpg';
import birthdayImage from '../../assets/images/images/birthday.jpg';
import partyImage from '../../assets/images/images/NYP.jpg';
import corporateImage from '../../assets/images/images/corporate.jpg';
import brideImage from '../../assets/images/images/bride.webp';

function Home() {
    const navigate = useNavigate();
  const services = [
  {
    icon: Gem,
    title: 'Wedding Planning',
    description: 'Beautiful weddings planned with love and perfection.'
  },
  {
    icon: CakeSlice,
    title: 'Birthday Parties',
    description: 'Creative and memorable birthday celebrations.'
  },
  {
    icon: PartyPopper,
    title: 'Party Organizing',
    description: 'New Year parties, anniversaries and special occasions.'
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    description: 'Professional conferences, launches and award nights.'
  },
  {
    icon: Flower2,
    title: 'Family Functions',
    description: 'Baby showers, engagements and family gatherings.'
  },
  {
    icon: Sparkles,
    title: 'Special Celebrations',
    description: 'Festivals, reunions and unforgettable moments.'
  }
  ];

  
const events = [
  {
    image: weddingImage,
    title: 'Wedding Events',
    description: 'Elegant and unforgettable weddings.'
  },
  {
    image: birthdayImage,
    title: 'Birthday Parties',
    description: 'Fun-filled celebrations for every age.'
  },
  {
    image: partyImage,
    title: 'New Year Parties',
    description: 'Celebrate new beginnings in style.'
  },
  {
    image: corporateImage,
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

              <p className="subtitle animate-fade">
                  LET'S CELEBRATE EVERY MOMENT
              </p>

                <h1 className="animate-heading">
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

            <div className="col-lg-6 hero-image-wrapper">
  <img
    className="hero-image animated-hero-image"
    src={brideImage}
    alt="Elegant wedding entrance decorated with flowers and lights"
  />
</div>

          </div>
        </div>
      </section>


      {/* SERVICES SECTION */}

      <section className="section-padding text-center">
        <div className="container">

          <p className="subtitle">WHAT WE DO</p>

          <h2 className="animate-heading">Our Event Management Services</h2>
          <p>
            From intimate gatherings to grand celebrations,
            we plan every detail with perfection.
          </p>

          <div className="row g-4 mt-4">

            {services.map((service, index) => (
            <ServiceCard
                key={index}
               {...service}
              onClick={() =>
              navigate(`/gallery?category=${encodeURIComponent(service.title)}`)
    }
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
              <p className="subtitle">ABOUT EVENTSPHERE</p>
            <h2 className="animate-heading">
                More Than Organizers,
                We're Your Celebration Partners
            </h2>
              <p>
                We believe every occasion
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

          <h2 className="animate-heading">Every Event. Every Celebration.</h2>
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

        <h2 className="animate-heading">Happy Moments, Happy Memories</h2>

          <p className="testimonial-text">
            "EventSphere made our celebration truly special!
            Everything was perfectly organized, from the decorations
            to the smallest details. We had an unforgettable experience!"
          </p>

          <h6>— Riya & Aarav</h6>

        </div>

      </section>


      {/* CALL TO ACTION */}

      <section className="cta-section text-center">

        <div className="container">

        <h2 className="animate-heading">Your Celebration Starts Here</h2>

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
