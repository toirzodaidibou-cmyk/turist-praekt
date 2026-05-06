export interface Place {
  _id: string;
  slug: string;
  name: string;
  address: string;
  category: 'mountain' | 'lake' | 'river' | 'city' | 'historical' | 'resort';
  rating: number;
  coverImage: string;
  images: string[];
  videos: string[];
  desc: string;
  presentationText: string;
  distance: string;
  transport: string;
  tip: string;
  mapUrl: string;
  likes: number;
  createdAt: string;
}

export interface Comment {
  _id: string;
  placeId: string | { _id: string; name: string };
  name: string;
  text: string;
  createdAt: string;
}

export interface DashboardStats {
  totalPlaces: number;
  totalComments: number;
  totalLikes: number;
  recentComments: Comment[];
}

export type PlaceFormData = Omit<Place, '_id' | 'likes' | 'createdAt'>;
