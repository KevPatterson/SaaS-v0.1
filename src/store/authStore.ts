import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  email: string;
  name: string;
  plan: 'free' | 'pro' | 'enterprise';
  templatesUsed: number;
  maxTemplates: number;
  createdAt: string;
  // Nuevas estadísticas inicializadas en cero
  totalLabelsCreated: number;
  totalPrints: number;
  storageUsed: number; // en MB
  sharedTemplates: number;
  timesSaved: number; // en horas
}

export interface ActivityRecord {
  id: string;
  action: string;
  item: string;
  timestamp: string;
  type: 'create' | 'edit' | 'print' | 'share' | 'delete';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  userTemplates: any[];
  recentActivity: ActivityRecord[];
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  addTemplate: (template: any) => void;
  updateTemplate: (template: any) => void;
  removeTemplate: (templateId: string) => void;
  duplicateTemplate: (templateId: string) => void;
  addActivity: (activity: Omit<ActivityRecord, 'id' | 'timestamp'>) => void;
  incrementStat: (stat: keyof Pick<User, 'totalLabelsCreated' | 'totalPrints' | 'sharedTemplates' | 'timesSaved'>, amount?: number) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      userTemplates: [],
      recentActivity: [],

      login: async (email: string, password: string) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Check if user exists (simulate returning user)
        const existingUser = localStorage.getItem('existing-user-' + email);
        
        let mockUser: User;
        
        if (existingUser) {
          // Returning user - load existing data
          mockUser = JSON.parse(existingUser);
        } else {
          // New user - initialize with zeros
          mockUser = {
            id: '1',
            email,
            name: email.split('@')[0],
            plan: 'free',
            templatesUsed: 0,
            maxTemplates: 1,
            createdAt: new Date().toISOString(),
            // Todas las estadísticas inicializadas en cero
            totalLabelsCreated: 0,
            totalPrints: 0,
            storageUsed: 0,
            sharedTemplates: 0,
            timesSaved: 0,
          };
          
          // Save as existing user for future logins
          localStorage.setItem('existing-user-' + email, JSON.stringify(mockUser));
        }

        set({ 
          user: mockUser, 
          isAuthenticated: true,
          userTemplates: existingUser ? JSON.parse(localStorage.getItem('user-templates-' + email) || '[]') : [],
          recentActivity: existingUser ? JSON.parse(localStorage.getItem('user-activity-' + email) || '[]') : []
        });
        return true;
      },

      register: async (email: string, password: string, name: string) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Always create new user with all stats at zero
        const mockUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          name,
          plan: 'free',
          templatesUsed: 0,
          maxTemplates: 1,
          createdAt: new Date().toISOString(),
          // Todas las estadísticas inicializadas en cero para nuevos usuarios
          totalLabelsCreated: 0,
          totalPrints: 0,
          storageUsed: 0,
          sharedTemplates: 0,
          timesSaved: 0,
        };

        // Save user data
        localStorage.setItem('existing-user-' + email, JSON.stringify(mockUser));
        localStorage.setItem('user-templates-' + email, JSON.stringify([]));
        localStorage.setItem('user-activity-' + email, JSON.stringify([]));

        set({ 
          user: mockUser, 
          isAuthenticated: true,
          userTemplates: [], // Lista vacía para nuevos usuarios
          recentActivity: [] // Actividad vacía para nuevos usuarios
        });
        return true;
      },

      logout: () => {
        set({ 
          user: null, 
          isAuthenticated: false,
          userTemplates: [],
          recentActivity: []
        });
      },

      updateUser: (updates: Partial<User>) => {
        const { user } = get();
        if (user) {
          const updatedUser = { ...user, ...updates };
          set({ user: updatedUser });
          
          // Persist updated user data
          localStorage.setItem('existing-user-' + user.email, JSON.stringify(updatedUser));
        }
      },

      addTemplate: (template: any) => {
        const { user, userTemplates } = get();
        if (user) {
          const newTemplates = [...userTemplates, template];
          set({ userTemplates: newTemplates });
          
          // Update templates count
          const updatedUser = { ...user, templatesUsed: newTemplates.length };
          set({ user: updatedUser });
          
          // Persist data
          localStorage.setItem('user-templates-' + user.email, JSON.stringify(newTemplates));
          localStorage.setItem('existing-user-' + user.email, JSON.stringify(updatedUser));
          
          // Add activity
          get().addActivity({
            action: 'Creaste',
            item: template.name || 'Nueva plantilla',
            type: 'create'
          });
        }
      },

      updateTemplate: (updatedTemplate: any) => {
        const { user, userTemplates } = get();
        if (user) {
          const newTemplates = userTemplates.map(template => 
            template.id === updatedTemplate.id ? updatedTemplate : template
          );
          set({ userTemplates: newTemplates });
          
          // Persist data
          localStorage.setItem('user-templates-' + user.email, JSON.stringify(newTemplates));
          
          // Add activity
          get().addActivity({
            action: 'Editaste',
            item: updatedTemplate.name || 'Plantilla',
            type: 'edit'
          });
        }
      },

      removeTemplate: (templateId: string) => {
        const { user, userTemplates } = get();
        if (user) {
          const template = userTemplates.find(t => t.id === templateId);
          const newTemplates = userTemplates.filter(t => t.id !== templateId);
          set({ userTemplates: newTemplates });
          
          // Update templates count
          const updatedUser = { ...user, templatesUsed: newTemplates.length };
          set({ user: updatedUser });
          
          // Persist data
          localStorage.setItem('user-templates-' + user.email, JSON.stringify(newTemplates));
          localStorage.setItem('existing-user-' + user.email, JSON.stringify(updatedUser));
          
          // Add activity
          if (template) {
            get().addActivity({
              action: 'Eliminaste',
              item: template.name || 'Plantilla',
              type: 'delete'
            });
          }
        }
      },

      duplicateTemplate: (templateId: string) => {
        const { user, userTemplates } = get();
        if (user) {
          const originalTemplate = userTemplates.find(t => t.id === templateId);
          if (originalTemplate) {
            const duplicatedTemplate = {
              ...originalTemplate,
              id: Math.random().toString(36).substr(2, 9),
              name: `${originalTemplate.name} (Copia)`,
              uses: 0,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            };
            
            get().addTemplate(duplicatedTemplate);
          }
        }
      },

      addActivity: (activity: Omit<ActivityRecord, 'id' | 'timestamp'>) => {
        const { user, recentActivity } = get();
        if (user) {
          const newActivity: ActivityRecord = {
            ...activity,
            id: Math.random().toString(36).substr(2, 9),
            timestamp: new Date().toISOString()
          };
          
          // Keep only last 10 activities
          const updatedActivity = [newActivity, ...recentActivity].slice(0, 10);
          set({ recentActivity: updatedActivity });
          
          // Persist activity
          localStorage.setItem('user-activity-' + user.email, JSON.stringify(updatedActivity));
        }
      },

      incrementStat: (stat: keyof Pick<User, 'totalLabelsCreated' | 'totalPrints' | 'sharedTemplates' | 'timesSaved'>, amount = 1) => {
        const { user } = get();
        if (user) {
          const updates = { [stat]: user[stat] + amount };
          get().updateUser(updates);
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        userTemplates: state.userTemplates,
        recentActivity: state.recentActivity,
      }),
    }
  )
);