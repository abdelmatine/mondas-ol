import { useState, useEffect } from 'react';
import { Testimonial } from '../types';
import { fetchTestimonials } from '../api/testimonials';

export const useTestimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getTestimonials = async () => {
      try {
        const data = await fetchTestimonials();
        setTestimonials(data);
      } catch (err) {
        setError('Failed to fetch testimonials');
      } finally {
        setLoading(false);
      }
    };
    getTestimonials();
  }, []);

  return { testimonials, loading, error };
};
