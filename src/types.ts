export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'bedding' | 'custom_sofas' | 'curtains' | 'accessories';
  categoryAr: string;
  image: string;
  description: string;
  details: string[];
  specs: { label: string; value: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
