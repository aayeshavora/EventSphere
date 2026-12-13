
import { useState } from 'react';

function Gallery() {
  const [category, setCategory] = useState('All');

  const galleryItems = [
    {
      id: 1,
      title: 'Elegant Wedding',
      category: 'Wedding',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=700'
    },
    {
      id: 2,
      title: 'Birthday Celebration',
      category: 'Birthday',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700'
    },
    {
      id: 3,
      title: 'New Year Party',
      category: 'Party',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=700'
    },
    {
      id: 4,
      title: 'Corporate Gathering',
      category: 'Corporate',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700'
    },
    {
      id: 5,
      title: 'Beautiful Reception',
      category: 'Wedding',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700'
    },
    {
      id: 6,
      title: 'Birthday Decoration',
      category: 'Birthday',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700'
    },
    {
      id: 7,
      title: 'Grand Celebration',
      category: 'Party',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700'
    },
    {
      id: 8,
      title: 'Family Function',
      category: 'Family',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=700'
    }
  ];

  const categories = [
    'All',
    'Wedding',
    'Birthday',
    'Party',
    'Corporate',
    'Family'
  ];

  const filteredItems = category === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === category);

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
            {categories.map(item => (
              <button
                key={item}
                className={`filter-btn ${category === item ? 'active' : ''}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {filteredItems.map(item => (
              <div className="col-md-6 col-lg-3" key={item.id}>
                <div className="gallery-card">
                  <img src={item.image} alt={item.title} />
                  <div className="gallery-overlay">
                    <h5>{item.title}</h5>
                    <p>{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <p className="text-center">No images found.</p>
          )}

        </div>
      </section>
    </>
  );
}

export default Gallery;
