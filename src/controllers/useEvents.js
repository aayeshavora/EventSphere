
import { useState, useEffect } from 'react';
import eventData from '../models/eventData';

function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load event data when the component starts
    setEvents(eventData);
    setLoading(false);
  }, []);

  return { events, loading };
}

export default useEvents;
