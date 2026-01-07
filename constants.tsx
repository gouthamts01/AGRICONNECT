
import { Product, FarmerProfile } from './types';

export const CATEGORIES = [
  'Vegetables',
  'Fruits',
  'Grains',
  'Pulses',
  'Dairy',
  'Organic Spices'
];

export const MOCK_FARMERS: FarmerProfile[] = [
  {
    id: 'f1',
    name: 'Rajesh Kumar',
    photo: 'https://picsum.photos/seed/farmer1/400/400',
    location: { village: 'Hunsur', district: 'Mysuru', state: 'Karnataka' },
    farmingType: 'ORGANIC',
    cropsGrown: ['Tomatoes', 'Onions', 'Ragi'],
    experience: 12,
    certifications: ['FSSAI', 'NPOP Organic'],
    rating: 4.8,
    reviewsCount: 156
  },
  {
    id: 'f2',
    name: 'Laxmi Devi',
    photo: 'https://picsum.photos/seed/farmer2/400/400',
    location: { village: 'Pali', district: 'Jodhpur', state: 'Rajasthan' },
    farmingType: 'ORGANIC',
    cropsGrown: ['Bajara', 'Moong Dal', 'Wheat'],
    experience: 20,
    certifications: ['PGS-India'],
    rating: 4.9,
    reviewsCount: 342
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    farmerId: 'f1',
    name: 'Organic Desi Tomatoes',
    category: 'Vegetables',
    price: 40,
    originalPrice: 55,
    unit: 'kg',
    quantity: 50,
    qualityGrade: 'A',
    description: 'Fresh, sun-ripened organic tomatoes grown without any synthetic pesticides.',
    image: 'https://picsum.photos/seed/tomato/600/400',
    available: true,
    discountTag: '25% OFF'
  },
  {
    id: 'p2',
    farmerId: 'f2',
    name: 'Whole Wheat (Sharbati)',
    category: 'Grains',
    price: 65,
    unit: 'kg',
    quantity: 200,
    qualityGrade: 'A',
    description: 'Premium quality Sharbati wheat, hand-cleaned and stone-ground availability.',
    image: 'https://picsum.photos/seed/wheat/600/400',
    available: true
  },
  {
    id: 'p3',
    farmerId: 'f1',
    name: 'Fresh Red Onions',
    category: 'Vegetables',
    price: 30,
    unit: 'kg',
    quantity: 100,
    qualityGrade: 'B',
    description: 'Farm fresh red onions harvested this week.',
    image: 'https://picsum.photos/seed/onion/600/400',
    available: true
  }
];
