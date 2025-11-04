import { ServiceCategory } from './types';

export const servicesData: ServiceCategory[] = [
  {
    title: "Therapeutic",
    items: [
      { name: "Sports Massage", duration: 30, price: 30 },
      { name: "Anti-Stress Relief", duration: 40, price: 40 },
      { name: "Legs Relief 30'", duration: 30, price: 35 }, // Assumed price
      { name: "Reflexology", duration: 60, price: 55 },
      { name: "Lymph Drainage", duration: 60, price: 55 },
    ],
  },
  {
    title: "Wellness",
    items: [
      { name: "Aromatic Massage", duration: 40, price: 40 },
      { name: "Lomi Lomi Massage", duration: 60, price: 60 },
      { name: "Hot Stone", duration: 75, price: 70 },
      { name: "Body and Mind Massage", duration: 60, price: 65 }, // Assumed price
      { name: "Thai Massage", duration: 60, price: 65 }, // Assumed price
    ],
  },
  {
    title: "Specials & Rituals",
    items: [
      { name: "Anti-Cellulitis Massage", duration: 50, price: 50 },
      { name: "Brazilian Waist Drainage", duration: 30, price: 30 },
      { name: "Full-Body Peeling", duration: 40, price: 40 },
      { name: "Japanese Facial Massage (Kobido)", duration: 60, price: 50 },
      {
        name: "Silk Ritual",
        description: "Body Peeling and Full Massage",
        duration: 90,
        price: 75,
      },
      {
        name: "Queen Ritual",
        description: "Body/Facial Peeling, Body Massage, Kobido",
        duration: 120,
        price: 110,
      },
    ],
  },
];
