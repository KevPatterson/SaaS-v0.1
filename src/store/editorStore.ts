import { create } from 'zustand';

export interface LabelTemplate {
  id: string;
  name: string;
  category: 'food' | 'retail' | 'pharmacy' | 'general';
  width: number; // in mm
  height: number; // in mm
  elements: any[]; // Fabric.js objects
  fields: string[]; // Dynamic fields like {name}, {price}
  preview?: string;
  createdAt: string;
  updatedAt: string;
}

interface EditorState {
  currentTemplate: LabelTemplate | null;
  canvas: fabric.Canvas | null;
  isLoading: boolean;
  setCurrentTemplate: (template: LabelTemplate | null) => void;
  setCanvas: (canvas: fabric.Canvas | null) => void;
  setLoading: (loading: boolean) => void;
  saveTemplate: (template: LabelTemplate) => Promise<void>;
  loadTemplate: (templateId: string) => Promise<LabelTemplate | null>;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  currentTemplate: null,
  canvas: null,
  isLoading: false,

  setCurrentTemplate: (template) => set({ currentTemplate: template }),
  setCanvas: (canvas) => set({ canvas }),
  setLoading: (loading) => set({ isLoading: loading }),

  saveTemplate: async (template) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    set({ currentTemplate: template, isLoading: false });
  },

  loadTemplate: async (templateId) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock template data
    const mockTemplate: LabelTemplate = {
      id: templateId,
      name: 'Plantilla de Panadería',
      category: 'food',
      width: 50,
      height: 30,
      elements: [],
      fields: ['nombre', 'precio', 'fecha'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    set({ currentTemplate: mockTemplate, isLoading: false });
    return mockTemplate;
  },
}));