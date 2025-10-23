
import type { DesignStyle, FurnitureItem } from './types';

export const DESIGN_STYLES: DesignStyle[] = [
  { id: 'modern', name: 'Modern', prompt: 'a modern interior design with clean lines, simple color palettes, and materials like metal, glass, and steel', imageUrl: 'https://picsum.photos/seed/modern/200' },
  { id: 'minimalist', name: 'Minimalist', prompt: 'a minimalist aesthetic, featuring neutral tones, sleek furniture, and uncluttered spaces with an emphasis on functionality', imageUrl: 'https://picsum.photos/seed/minimalist/200' },
  { id: 'scandinavian', name: 'Scandinavian', prompt: 'a Scandinavian style, characterized by simplicity, functionality, and a connection to nature with light wood tones and cozy textiles', imageUrl: 'https://picsum.photos/seed/scandinavian/200' },
  { id: 'industrial', name: 'Industrial', prompt: 'an industrial theme with exposed brick, raw materials like metal and wood, and a spacious, open-concept feel', imageUrl: 'https://picsum.photos/seed/industrial/200' },
  { id: 'bohemian', name: 'Bohemian', prompt: 'a bohemian vibe, filled with rich patterns, vibrant colors, eclectic furniture, and a relaxed, artistic atmosphere', imageUrl: 'https://picsum.photos/seed/bohemian/200' },
];

export const FURNITURE_ITEMS: FurnitureItem[] = [
  { id: 'sofa', name: 'Sofa', prompt: 'a comfortable sofa', imageUrl: 'https://picsum.photos/seed/sofa/100' },
  { id: 'coffee-table', name: 'Coffee Table', prompt: 'a stylish coffee table', imageUrl: 'https://picsum.photos/seed/coffeetable/100' },
  { id: 'bookshelf', name: 'Bookshelf', prompt: 'a tall bookshelf', imageUrl: 'https://picsum.photos/seed/bookshelf/100' },
  { id: 'armchair', name: 'Armchair', prompt: 'a cozy armchair', imageUrl: 'https://picsum.photos/seed/armchair/100' },
  { id: 'dining-table', name: 'Dining Table', prompt: 'a dining table with chairs', imageUrl: 'https://picsum.photos/seed/diningtable/100' },
  { id: 'plant', name: 'Large Plant', prompt: 'a large indoor plant in a pot', imageUrl: 'https://picsum.photos/seed/plant/100' },
];
