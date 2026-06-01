import { useState, useEffect } from 'react';
import { useEquipmentStore } from '../../stores/equipmentStore';
import { useNavigationStore } from '../../stores/navigationStore';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { DiagnosticStep } from '../../data/equipmentData';

export function EditEquipment() {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [type, setType] = useState('');
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [checklist, setChecklist] = useState<DiagnosticStep[]>([]);

  const { selectedEquipment } = useNavigationStore();
  const { getEquipmentById, updateEquipment } = useEquipmentStore();
  const { goBack } = useNavigationStore();

  useEffect(() => {
    if (selectedEquipment) {
      const equipment = getEquipmentById(selectedEquipment);
      if (equipment) {
        setName(equipment.name);
        setBrand(equipment.brand);
        setType(equipment.type);
        setCategory(equipment.category);
        setSubcategory(equipment.subcategory);
        setChecklist([...equipment.checklist]);
      }
    }
  }, [selectedEquipment, getEquipmentById]);

  const handleAddStep = () => {
    const newStepId = `s${checklist.length + 1}`;
    setChecklist([
      ...checklist,
      { id: newStepId, question: '', yesBranch: '', noBranch: '' },
    ]);
  };

  const handleRemoveStep = (index: number) => {
    if (checklist.length > 1) {
      setChecklist(checklist.filter((_, i) => i !== index));
    }
  };

  const handleStepChange = (index: number, field: keyof DiagnosticStep, value: string) => {
    const updatedChecklist = [...checklist];
    updatedChecklist[index] = { ...updatedChecklist[index], [field]: value };
    setChecklist(updatedChecklist);
  };

  const handleToggleFinal = (index: number) => {
    const updatedChecklist = [...checklist];
    updatedChecklist[index] = {
      ...updatedChecklist[index],
      isFinal: !updatedChecklist[index].isFinal,
      outcome: !updatedChecklist[index].isFinal ? 'ok' : undefined,
    };
    setChecklist(updatedChecklist);
  };

  const handleOutcomeChange = (index: number, outcome: 'ok' | 'escalate') => {
    const updatedChecklist = [...checklist];
    updatedChecklist[index] = { ...updatedChecklist[index], outcome };
    setChecklist(updatedChecklist);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedEquipment) return;

    if (!name.trim() || !brand.trim() || !type.trim() || !category.trim() || !subcategory.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    const validChecklist = checklist.filter((step) => step.question.trim());

    if (validChecklist.length === 0) {
      alert('Please add at least one step with a question');
      return;
    }

    updateEquipment(selectedEquipment, {
      name,
      brand,
      type,
      category,
      subcategory,
      checklist: validChecklist,
    });

    goBack();
  };

  if (!selectedEquipment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Equipment not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Edit Equipment</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Equipment Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Equipment name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Brand *
                </label>
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="Brand name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type *
                </label>
                <input
                  type="text"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  placeholder="Equipment type"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Category"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subcategory *
                </label>
                <input
                  type="text"
                  value={subcategory}
                  onChange={(e) => setSubcategory(e.target.value)}
                  placeholder="Subcategory"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Diagnostic Checklist</h2>
              <button
                type="button"
                onClick={handleAddStep}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
              >
                <Plus className="w-4 h-4" />
                <span className="text-sm font-medium">Add Step</span>
              </button>
            </div>

            <div className="space-y-4">
              {checklist.map((step, index) => (
                <div key={step.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">
                      Step {index + 1}
                    </span>
                    {checklist.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveStep(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Question
                      </label>
                      <input
                        type="text"
                        value={step.question}
                        onChange={(e) => handleStepChange(index, 'question', e.target.value)}
                        placeholder="Enter diagnostic question"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`final-${index}`}
                        checked={step.isFinal}
                        onChange={() => handleToggleFinal(index)}
                        className="w-4 h-4 text-blue-600 rounded"
                      />
                      <label htmlFor={`final-${index}`} className="text-sm text-gray-700">
                        This is a final step
                      </label>
                    </div>

                    {step.isFinal && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Outcome
                        </label>
                        <select
                          value={step.outcome || 'ok'}
                          onChange={(e) => handleOutcomeChange(index, e.target.value as 'ok' | 'escalate')}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        >
                          <option value="ok">System OK</option>
                          <option value="escalate">Escalate</option>
                        </select>
                      </div>
                    )}

                    {!step.isFinal && (
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            YES Branch (Step ID)
                          </label>
                          <input
                            type="text"
                            value={step.yesBranch || ''}
                            onChange={(e) => handleStepChange(index, 'yesBranch', e.target.value)}
                            placeholder="e.g., s2"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            NO Branch (Step ID)
                          </label>
                          <input
                            type="text"
                            value={step.noBranch || ''}
                            onChange={(e) => handleStepChange(index, 'noBranch', e.target.value)}
                            placeholder="e.g., s3"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
