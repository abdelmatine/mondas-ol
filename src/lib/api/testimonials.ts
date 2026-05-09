import { Testimonial } from '../types';
import { client } from './client';
import { MOCK_TESTIMONIALS } from '../../data/testimonials';

export const fetchTestimonials = async (): Promise<Testimonial[]> => {
  await client.get('/testimonials');
  return MOCK_TESTIMONIALS;
};
