
import { AppState } from './types';

export const INITIAL_STATE: AppState = {
  services: [
    {
      id: '1',
      title: 'General Consultation',
      description: 'Comprehensive health check-up and medical advice for all age groups.',
      price: '$50',
      icon: 'Stethoscope'
    },
    {
      id: '2',
      title: 'Pediatric Care',
      description: 'Specialized medical care for infants, children, and adolescents.',
      price: '$75',
      icon: 'Baby'
    },
    {
      id: '3',
      title: 'Cardiology',
      description: 'Advanced heart health monitoring, diagnostics, and treatment plans.',
      price: '$120',
      icon: 'HeartPulse'
    },
    {
      id: '4',
      title: 'Emergency Care',
      description: '24/7 immediate medical attention for acute injuries and illnesses.',
      price: '$200',
      icon: 'Activity'
    },
    {
      id: '5',
      title: 'Dental Surgery',
      description: 'Specialized oral procedures from routine extractions to complex implants.',
      price: '$150',
      icon: 'Tablets'
    },
    {
      id: '6',
      title: 'Diagnostic Imaging',
      description: 'Advanced MRI, CT, and X-ray services with rapid reporting.',
      price: '$300',
      icon: 'Scan'
    },
    {
      id: '7',
      title: 'Physical Therapy',
      description: 'Rehabilitation programs designed to restore mobility and strength.',
      price: '$80',
      icon: 'BicepsFlexed'
    }
  ],
  doctors: [
    {
      id: '1',
      name: 'Dr. Elizabeth Blackwell',
      specialty: 'Chief Medical Officer',
      bio: 'With over 20 years of experience, Dr. Blackwell leads our clinical team with a focus on patient safety and innovative treatments.',
      image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=400',
      experience: '22 Years',
      education: 'Harvard Medical School',
      socials: { linkedin: '#' }
    },
    {
      id: '2',
      name: 'Dr. James Wilson',
      specialty: 'Head of Oncology',
      bio: 'Dr. Wilson is a world-renowned specialist in diagnostic oncology and a pioneer in non-invasive treatment methods.',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
      experience: '15 Years',
      education: 'Johns Hopkins University',
      socials: { twitter: '#' }
    },
    {
      id: '3',
      name: 'Dr. Sarah Chen',
      specialty: 'Pediatric Specialist',
      bio: 'Sarah is dedicated to providing the highest quality care to children, combining medical expertise with a gentle, friendly approach.',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400',
      experience: '10 Years',
      education: 'Stanford University',
      socials: { facebook: '#' }
    }
  ],
  posts: [
    {
      id: '1',
      title: '10 Tips for a Healthier Heart',
      excerpt: 'Small lifestyle changes can make a massive difference in your cardiovascular health.',
      content: 'Heart disease remains the leading cause of death globally, but many of its risks are manageable. Regular exercise, a diet rich in whole grains and healthy fats, and stress management are key pillars of cardiovascular wellness...',
      category: 'Health Tips',
      date: '2024-05-15',
      image: 'https://picsum.photos/seed/heart/800/400',
      slug: 'healthier-heart-tips',
      status: 'published',
      seo: {
        metaTitle: 'Heart Health Tips | DOCTOR HOUSE',
        metaDescription: 'Discover 10 essential tips for maintaining a healthy heart.'
      }
    }
  ],
  testimonials: [
    {
      id: '1',
      name: 'Sarah Jenkins',
      role: 'Mother of two',
      content: 'The staff at DOCTOR HOUSE are incredibly caring. They make my children feel safe and listened to during every visit.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?u=sarah'
    }
  ],
  bookings: [],
  settings: {
    name: 'DOCTOR HOUSE',
    primaryColor: '#059669',
    fontFamily: 'Inter',
    phone: '+1 (555) 123-4567',
    email: 'contact@doctorhouse.com',
    address: '123 Medical Plaza, Health City, HC 90210',
    formspreeId: 'xzdbkojz',
    aboutImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
    hero: {
      title: 'Expert Care for Your',
      highlight: 'Loved Ones.',
      subtitle: 'We provide comprehensive medical services with compassion and precision, ensuring the best outcomes for our patients.',
      ctaPrimary: 'Book Appointment',
      ctaSecondary: 'Explore Services'
    },
    socials: {
      facebook: 'https://facebook.com',
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com'
    },
    sections: [
      { id: 'hero', title: 'Hero Section', enabled: true, order: 0 },
      { id: 'services', title: 'Services Grid', enabled: true, order: 1 },
      { id: 'doctors', title: 'Our Specialists', enabled: true, order: 2 },
      { id: 'testimonials', title: 'Patient Success', enabled: true, order: 3 },
      { id: 'cta', title: 'Call to Action', enabled: true, order: 4 }
    ],
    navigation: [
      { id: '1', name: 'Home', path: '/' },
      { id: '2', name: 'About', path: '/about' },
      { id: '3', name: 'Doctors', path: '/doctors' },
      { id: '4', name: 'Services', path: '/services' },
      { id: '5', name: 'Blog', path: '/blog' },
      { id: '6', name: 'Contact', path: '/contact' }
    ]
  }
};
