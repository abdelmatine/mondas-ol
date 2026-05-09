import { useState, useEffect } from 'react';
import { GalleryImage, fetchGallery } from '../api/gallery';

export const useGallery = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getImages = async () => {
      try {
        const data = await fetchGallery();
        setImages(data);
      } catch (err) {
        setError('Failed to fetch gallery images');
      } finally {
        setLoading(false);
      }
    };
    getImages();
  }, []);

  return { images, loading, error };
};
