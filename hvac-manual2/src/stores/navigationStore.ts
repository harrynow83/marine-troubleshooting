import { create } from 'zustand';

interface NavigationStore {
  currentView: 'home' | 'category' | 'subcategory' | 'equipment' | 'diagnostic' | 'add-equipment' | 'edit-equipment';
  selectedCategory: string | null;
  selectedSubcategory: string | null;
  selectedEquipment: string | null;
  navigationStack: string[];
  
  navigateTo: (view: NavigationStore['currentView'], params?: {
    category?: string;
    subcategory?: string;
    equipment?: string;
  }) => void;
  goBack: () => void;
  resetNavigation: () => void;
}

export const useNavigationStore = create<NavigationStore>((set, get) => ({
  currentView: 'home',
  selectedCategory: null,
  selectedSubcategory: null,
  selectedEquipment: null,
  navigationStack: [],

  navigateTo: (view, params) => {
    const state = get();
    const newStack = [...state.navigationStack, state.currentView];
    
    set({
      currentView: view,
      selectedCategory: params?.category || null,
      selectedSubcategory: params?.subcategory || null,
      selectedEquipment: params?.equipment || null,
      navigationStack: newStack,
    });
  },

  goBack: () => {
    const state = get();
    if (state.navigationStack.length === 0) {
      set({
        currentView: 'home',
        selectedCategory: null,
        selectedSubcategory: null,
        selectedEquipment: null,
      });
      return;
    }

    const previousView = state.navigationStack[state.navigationStack.length - 1];
    const newStack = state.navigationStack.slice(0, -1);

    set({
      currentView: previousView as NavigationStore['currentView'],
      navigationStack: newStack,
    });
  },

  resetNavigation: () => {
    set({
      currentView: 'home',
      selectedCategory: null,
      selectedSubcategory: null,
      selectedEquipment: null,
      navigationStack: [],
    });
  },
}));
