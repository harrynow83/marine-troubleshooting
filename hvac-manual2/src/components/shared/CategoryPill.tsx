import { CATEGORIES } from '../../data/equipmentData';
import * as Icons from 'lucide-react';

interface CategoryPillProps {
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryPill({ selectedCategory, onSelectCategory }: CategoryPillProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 px-4 scrollbar-hide">
      {CATEGORIES.map((category) => {
        const Icon = Icons[category.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
        const isSelected = selectedCategory === category.id;
        
        return (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap
              transition-all duration-200
              ${isSelected 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }
            `}
          >
            {Icon && <Icon className="w-4 h-4" />}
            <span className="text-sm font-medium">{category.name}</span>
          </button>
        );
      })}
    </div>
  );
}
