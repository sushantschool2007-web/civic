export interface SamplePhoto {
  id: string;
  name: string;
  category: string;
  url: string;
}

export const SAMPLE_ISSUE_PHOTOS: SamplePhoto[] = [
  {
    id: 'sample-pothole',
    name: 'Road Pothole',
    category: 'roads',
    url: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sample-garbage',
    name: 'Garbage Overflow',
    category: 'waste',
    url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sample-water',
    name: 'Pipeline Leak',
    category: 'water',
    url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sample-light',
    name: 'Dark Streetlight',
    category: 'streetlights',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sample-drain',
    name: 'Clogged Drain',
    category: 'drainage',
    url: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sample-infra',
    name: 'Broken Sidewalk',
    category: 'infrastructure',
    url: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80',
  },
];
