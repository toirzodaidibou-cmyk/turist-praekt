import { useState, useEffect } from 'react';

export interface HomeContentItem {
  sectionKey: string;
  title: string;
  subtitle?: string;
  description?: string;
  images: string[];
  videos: string[];
  items: Array<{
    title?: string;
    description?: string;
    image?: string;
    icon?: string;
    link?: string;
  }>;
}

export const useHomeContent = () => {
  const [content, setContent] = useState<HomeContentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/home-content');
        if (res.ok) {
          const data = await res.json();
          setContent(data);
        }
      } catch (err) {
        console.error('Failed to fetch home content', err);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  const getSection = (key: string) => content.find(s => s.sectionKey === key);

  return { content, loading, getSection };
};
