import { useState } from 'react';
import { useEquipmentStore } from '../../stores/equipmentStore';
import { useNavigationStore } from '../../stores/navigationStore';
import { CATEGORIES } from '../../data/equipmentData';
import { SearchBar } from '../shared/SearchBar';
import { EquipmentCard } from '../shared/EquipmentCard';
import { Settings, Plus } from 'lucide-react';

type SortOption = 'name' | 'brand' | 'category';

export function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('name');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const { equipment, searchEquipment, getEquipmentByCategory, deleteEquipment } = useEquipmentStore();
  const { navigateTo } = useNavigationStore();

  let filteredEquipment = equipment;

  if (searchQuery) {
    filteredEquipment = searchEquipment(searchQuery);
  } else if (selectedCategory) {
    filteredEquipment = getEquipmentByCategory(selectedCategory);
  }

  filteredEquipment = [...filteredEquipment].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'brand':
        return a.brand.localeCompare(b.brand);
      case 'category':
        return a.category.localeCompare(b.category);
      default:
        return 0;
    }
  });

  const handleEquipmentClick = (equipmentId: string) => {
    navigateTo('equipment', { equipment: equipmentId });
  };

  const handleEditEquipment = (equipmentId: string) => {
    navigateTo('edit-equipment', { equipment: equipmentId });
  };

  const handleDeleteEquipment = (equipmentId: string) => {
    deleteEquipment(equipmentId);
  };

  const handleAddEquipment = () => {
    navigateTo('add-equipment');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      <div className="w-full md:w-56 bg-white border-r border-gray-200 p-4 md:p-5 flex-shrink-0">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">MarineKit</h1>
        
        <div className="mb-4 md:mb-6">
          <button
            onClick={handleAddEquipment}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-blue-700 transition-colors text-sm md:text-base"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Add Equipment</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>

        <div>
          <h2 className="text-xs md:text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 md:mb-3">Categories</h2>
          <div className="space-y-1">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`w-full text-left px-3 py-2 md:py-2.5 rounded-lg transition-colors text-sm md:text-base ${
                selectedCategory === null
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              All Equipment
            </button>
            {CATEGORIES.map((category) => {
              const Icon = category.icon as any;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id === selectedCategory ? null : category.id)}
                  className={`w-full text-left px-3 py-2 md:py-2.5 rounded-lg transition-colors flex items-center gap-3 text-sm md:text-base ${
                    selectedCategory === category.id
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4 flex-shrink-0" />}
                  <span className="truncate">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 z-10 px-4 md:px-6 py-3 md:py-4">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <h2 className="text-lg md:text-xl font-semibold text-gray-900">
              {selectedCategory ? CATEGORIES.find(c => c.id === selectedCategory)?.name : 'All Equipment'}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
              {showSortMenu && (
                <div className="absolute right-4 md:right-6 top-16 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-20">
                  {(['name', 'brand', 'category'] as SortOption[]).map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSortBy(option);
                        setShowSortMenu(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm capitalize ${
                        sortBy === option ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                      }`}
                    >
                      Sort by {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <div className="px-4 md:px-6 py-4 md:py-6">
          {filteredEquipment.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No equipment found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {filteredEquipment.map((eq) => (
                <EquipmentCard
                  key={eq.id}
                  equipment={eq}
                  onClick={() => handleEquipmentClick(eq.id)}
                  onEdit={() => handleEditEquipment(eq.id)}
                  onDelete={() => handleDeleteEquipment(eq.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
