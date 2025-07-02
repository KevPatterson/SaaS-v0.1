export interface Template {
  id: string;
  name: string;
  category: 'food' | 'retail' | 'pharmacy' | 'general';
  description: string;
  width: number; // mm
  height: number; // mm
  preview: string;
  isPremium: boolean;
  fields: string[];
  elements: any[]; // Fabric.js objects would go here
}

export const defaultTemplates: Template[] = [
  {
    id: 'bakery-premium',
    name: 'Panadería Premium',
    category: 'food',
    description: 'Etiqueta elegante para productos de panadería artesanal',
    width: 50,
    height: 30,
    preview: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
    isPremium: false,
    fields: ['nombre', 'precio', 'fecha'],
    elements: []
  },
  {
    id: 'qr-menu',
    name: 'Menú Digital QR',
    category: 'food',
    description: 'Conecta tus productos con menús digitales',
    width: 40,
    height: 40,
    preview: 'https://images.pexels.com/photos/4113086/pexels-photo-4113086.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
    isPremium: false,
    fields: ['nombre', 'url'],
    elements: []
  },
  {
    id: 'retail-modern',
    name: 'Retail Moderno',
    category: 'retail',
    description: 'Diseño limpio para productos de retail',
    width: 60,
    height: 35,
    preview: 'https://images.pexels.com/photos/6191416/pexels-photo-6191416.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
    isPremium: true,
    fields: ['nombre', 'precio', 'codigo'],
    elements: []
  },
  {
    id: 'pharmacy-standard',
    name: 'Farmacia Estándar',
    category: 'pharmacy',
    description: 'Cumple con regulaciones farmacéuticas',
    width: 55,
    height: 25,
    preview: 'https://images.pexels.com/photos/3683107/pexels-photo-3683107.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
    isPremium: true,
    fields: ['medicamento', 'dosis', 'lote', 'vencimiento'],
    elements: []
  },
  {
    id: 'food-truck',
    name: 'Food Truck Express',
    category: 'food',
    description: 'Rápido y llamativo para food trucks',
    width: 45,
    height: 35,
    preview: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
    isPremium: true,
    fields: ['plato', 'precio', 'ingredientes'],
    elements: []
  },
  {
    id: 'minimalist',
    name: 'Minimalista',
    category: 'general',
    description: 'Diseño simple y elegante para cualquier uso',
    width: 50,
    height: 30,
    preview: 'https://images.pexels.com/photos/6169668/pexels-photo-6169668.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1',
    isPremium: false,
    fields: ['titulo', 'subtitulo'],
    elements: []
  }
];

export const getTemplatesByCategory = (category: string) => {
  if (category === 'all') return defaultTemplates;
  return defaultTemplates.filter(template => template.category === category);
};

export const getFreeTemplates = () => {
  return defaultTemplates.filter(template => !template.isPremium);
};

export const getPremiumTemplates = () => {
  return defaultTemplates.filter(template => template.isPremium);
};