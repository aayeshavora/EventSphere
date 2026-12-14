
import { useState } from 'react';
import useEvents from '../../controllers/useEvents';
import EventCard from '../components/EventCard';

function Events() {
  const { events, loading } = useEvents();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = [
    'All',
    'Wedding',
    'Birthday',
    'Party',
    'Corporate',
    'Family',
    'Celebration'
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="events-page">

      {/* PAGE HEADER */}
      <section className="events-banner text-center">
        <div className="container">
          <p className="subtitle">CELEBRATE WITH EventSphere</p>
          <h1>Explore Our Events</h1>
          <p>Every occasion deserves a beautiful celebration.</p>
        </div>
      </section>

      {/* SEARCH AND FILTER */}
      <section className="section-padding">
        <div className="container">

          <div className="search-box mb-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search weddings, birthdays, parties..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="d-flex flex-wrap gap-2 justify-content-center mb-5">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`filter-btn ${
                  category === item ? 'active' : ''
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* EVENT CARDS */}
          {loading ? (
            <h4 className="text-center">Loading events...</h4>
          ) : (
            <div className="row g-4">

              {filteredEvents.length > 0 ? (
                filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    image={event.image}
                    title={event.title}
                    description={event.description}
                  />
                ))
              ) : (
                <div className="text-center py-5">
                  <h4>No events found!</h4>
                  <p>Try another search or category.</p>
                </div>
              )}

            </div>
          )}

        </div>
      </section>

    </div>
  );
}

export default Events;
