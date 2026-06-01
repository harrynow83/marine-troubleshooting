import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Equipment, INITIAL_EQUIPMENT } from '../data/equipmentData';

interface EquipmentStore {
  equipment: Equipment[];
  addEquipment: (equipment: Omit<Equipment, 'id'>) => void;
  updateEquipment: (id: string, equipment: Partial<Equipment>) => void;
  deleteEquipment: (id: string) => void;
  getEquipmentById: (id: string) => Equipment | undefined;
  getEquipmentByCategory: (category: string) => Equipment[];
  getEquipmentBySubcategory: (subcategory: string) => Equipment[];
  searchEquipment: (query: string) => Equipment[];
}

export const useEquipmentStore = create<EquipmentStore>()(
  persist(
    (set, get) => ({
      equipment: INITIAL_EQUIPMENT,

      addEquipment: (newEquipment) => {
        const equipment: Equipment = {
          ...newEquipment,
          id: Date.now().toString(),
        };
        set((state) => ({ equipment: [...state.equipment, equipment] }));
      },

      updateEquipment: (id, updates) => {
        set((state) => ({
          equipment: state.equipment.map((eq) =>
            eq.id === id ? { ...eq, ...updates } : eq
          ),
        }));
      },

      deleteEquipment: (id) => {
        set((state) => ({
          equipment: state.equipment.filter((eq) => eq.id !== id),
        }));
      },

      getEquipmentById: (id) => {
        return get().equipment.find((eq) => eq.id === id);
      },

      getEquipmentByCategory: (category) => {
        return get().equipment.filter((eq) => eq.category === category);
      },

      getEquipmentBySubcategory: (subcategory) => {
        return get().equipment.filter((eq) => eq.subcategory === subcategory);
      },

      searchEquipment: (query) => {
        const lowerQuery = query.toLowerCase();
        return get().equipment.filter(
          (eq) =>
            eq.name.toLowerCase().includes(lowerQuery) ||
            eq.brand.toLowerCase().includes(lowerQuery) ||
            eq.category.toLowerCase().includes(lowerQuery) ||
            eq.subcategory.toLowerCase().includes(lowerQuery)
        );
      },
    }),
    {
      name: 'marinekit-equipment-storage',
    }
  )
);
