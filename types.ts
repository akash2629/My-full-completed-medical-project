
export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
  experience: string;
  education: string;
  socials: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  image: string;
  slug: string;
  status: 'draft' | 'published';
  seo: {
    metaTitle: string;
    metaDescription: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface Booking {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  serviceId: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes: string;
  createdAt: string;
}

export interface Section {
  id: string;
  title: string;
  enabled: boolean;
  order: number;
}

export interface HeroContent {
  title: string;
  highlight: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface SiteSettings {
  name: string;
  primaryColor: string;
  fontFamily: string;
  phone: string;
  email: string;
  address: string;
  formspreeId: string;
  aboutImage: string;
  hero: HeroContent;
  socials: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
  };
  sections: Section[];
  navigation: { id: string; name: string; path: string }[];
}

export interface AppState {
  services: Service[];
  doctors: Doctor[];
  posts: BlogPost[];
  testimonials: Testimonial[];
  bookings: Booking[];
  settings: SiteSettings;
}
