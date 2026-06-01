import { Equipment } from '../../data/equipmentData';
import { ChevronRight, Edit, Trash2, MoreVertical } from 'lucide-react';
import { useState } from 'react';

interface EquipmentCardProps {
  equipment: Equipment;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function EquipmentCard({ equipment, onClick, onEdit, onDelete }: EquipmentCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    onEdit();
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    if (confirm(`Are you sure you want to delete ${equipment.name}?`)) {
      onDelete();
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 md:p-5 shadow-sm hover:shadow-md transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
          {equipment.brand}
        </span>
        <div className="relative">
          <button
            onClick={handleMenuClick}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-10 min-w-[130px]">
              <button
                onClick={handleEditClick}
                className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={handleDeleteClick}
                className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center gap-3 text-red-600"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
      <button
        onClick={onClick}
        className="w-full text-left"
      >
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-sm md:text-base">{equipment.name}</h3>
        <p className="text-xs md:text-sm text-gray-500">{equipment.subcategory}</p>
      </button>
    </div>
  );
}
