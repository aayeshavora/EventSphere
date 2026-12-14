
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

import birthday from '../../assets/images/images/birthday.jpg';
import birthdayBrand from '../../assets/images/images/brand.jpg';
import birthdayEvent from "../../assets/images/images/b'day event.jpg";
import bday from '../../assets/images/images/bday.jpg';

import wedding from '../../assets/images/images/wedding.jpg';
import reception from '../../assets/images/images/reception.jpg';
import weddingEvent from '../../assets/images/images/events wed.jpg';

import corporate from '../../assets/images/images/corporate.jpg';
import corporateEvent from '../../assets/images/images/cop events.webp';

import newYear from '../../assets/images/images/NYP.jpg';
import newYearEvent from '../../assets/images/images/nyp event.webp';

import family from '../../assets/images/images/function.jpg';

function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeCategory, setActiveCategory] = useState(
    searchParams.get('category') || 'All'
  );

  useEffect(() => {
    setActiveCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  const categories = [
    'All',
    'Wedding Planning',
    'Birthday Parties',
    'Party Organizing',
    'Corporate Events',
    'Family Functions',
    'Special Celebrations'
  ];

  const galleryItems = [
    { id: 1, title: 'Elegant Wedding', category: 'Wedding Planning', image: wedding },
    { id: 2, title: 'Beautiful Reception', category: 'Wedding Planning', image: reception },
    { id: 3, title: 'Wedding Celebration', category: 'Wedding Planning', image: weddingEvent },
    { id: 4, title: 'Wedding Venue', category: 'Wedding Planning', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=700' },

    { id: 5, title: 'Birthday Decoration', category: 'Birthday Parties', image: birthday },
    { id: 6, title: 'Birthday Celebration', category: 'Birthday Parties', image: birthdayBrand },
    { id: 7, title: 'Birthday Table Setup', category: 'Birthday Parties', image: birthdayEvent },
    { id: 8, title: 'Colorful Birthday', category: 'Birthday Parties', image: bday },
    { id: 9, title: 'Birthday Party Setup', category: 'Birthday Parties', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700' },

    { id: 10, title: 'New Year Celebration', category: 'Party Organizing', image: newYear },
    { id: 11, title: 'Grand Party Event', category: 'Party Organizing', image: newYearEvent },
    { id: 12, title: 'Party Night', category: 'Party Organizing', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=700' },

    { id: 13, title: 'Corporate Gathering', category: 'Corporate Events', image: corporate },
    { id: 14, title: 'Business Event', category: 'Corporate Events', image: corporateEvent },
    { id: 15, title: 'Corporate Conference', category: 'Corporate Events', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700' },

    { id: 16, title: 'Family Function', category: 'Family Functions', image: family },
    { id: 17, title: 'Family Celebration', category: 'Family Functions', image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=700' },
    { id: 18, title: 'Beautiful Gathering', category: 'Family Functions', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700' },

    { id: 19, title: 'Festival Celebration', category: 'Special Celebrations', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700' },
    { id: 20, title: 'Special Occasion', category: 'Special Celebrations', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=700' },
    { id: 21, title: 'Grand Celebration', category: 'Special Celebrations', image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=700' }
  ];

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter(item => item.category === activeCategory);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);

    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <>
      <section className="page-banner text-center">
        <div className="container">
          <p className="subtitle">OUR MEMORIES</p>
          <h1>Event Gallery</h1>
          <p>Explore beautiful moments from different celebrations.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">

          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {categories.map(category => (
              <button
                key={category}
                className={`btn ${
                  activeCategory === category
                    ? 'btn-dark'
                    : 'btn-outline-dark'
                }`}
                onClick={() => handleCategoryClick(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {filteredItems.map(item => (
              <div className="col-md-6 col-lg-4" key={item.id}>
                <div className="gallery-card h-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '280px',
                      objectFit: 'cover'
                    }}
                  />
                  <div className="gallery-overlay">
                    <h5>{item.title}</h5>
                    <p>{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <p className="text-center">No images available yet.</p>
          )}

        </div>
      </section>
    </>
  );
}

export default Gallery;
