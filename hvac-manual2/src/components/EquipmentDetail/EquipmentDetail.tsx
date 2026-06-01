import { useState } from 'react';
import { useEquipmentStore } from '../../stores/equipmentStore';
import { useDiagnosticStore } from '../../stores/diagnosticStore';
import { useNavigationStore } from '../../stores/navigationStore';
import { ArrowLeft, ClipboardList, History, Play, CheckCircle, AlertTriangle, Edit, Plus, Trash2, Save, X } from 'lucide-react';
import { DiagnosticStep } from '../../data/equipmentData';

type Tab = 'checklist' | 'records';

export function EquipmentDetail() {
  const [activeTab, setActiveTab] = useState<Tab>('checklist');
  const [expandedRecord, setExpandedRecord] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingChecklist, setEditingChecklist] = useState<DiagnosticStep[]>([]);

  const { selectedEquipment } = useNavigationStore();
  const { getEquipmentById, updateEquipment } = useEquipmentStore();
  const { getRecordsByEquipment, startSession } = useDiagnosticStore();
  const { navigateTo, goBack } = useNavigationStore();

  const equipment = selectedEquipment ? getEquipmentById(selectedEquipment) : null;
  const records = equipment ? getRecordsByEquipment(equipment.id) : [];

  if (!equipment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Equipment not found</p>
      </div>
    );
  }

  const handleStartDiagnostic = () => {
    const firstStep = equipment.checklist[0];
    if (firstStep) {
      navigateTo('diagnostic', { equipment: equipment.id });
    }
  };

  const handleEnableEditMode = () => {
    setEditingChecklist([...equipment.checklist]);
    setIsEditMode(true);
  };

  const handleDisableEditMode = () => {
    setEditingChecklist([]);
    setIsEditMode(false);
  };

  const handleSaveChecklist = () => {
    updateEquipment(equipment.id, { checklist: editingChecklist });
    setIsEditMode(false);
  };

  const handleAddStep = () => {
    const newStepId = `s${editingChecklist.length + 1}`;
    setEditingChecklist([
      ...editingChecklist,
      { id: newStepId, question: '', yesBranch: '', noBranch: '' },
    ]);
  };

  const handleRemoveStep = (index: number) => {
    if (editingChecklist.length > 1) {
      setEditingChecklist(editingChecklist.filter((_, i) => i !== index));
    }
  };

  const handleStepChange = (index: number, field: keyof DiagnosticStep, value: string) => {
    const updatedChecklist = [...editingChecklist];
    updatedChecklist[index] = { ...updatedChecklist[index], [field]: value };
    setEditingChecklist(updatedChecklist);
  };

  const handleToggleFinal = (index: number) => {
    const updatedChecklist = [...editingChecklist];
    updatedChecklist[index] = {
      ...updatedChecklist[index],
      isFinal: !updatedChecklist[index].isFinal,
      outcome: !updatedChecklist[index].isFinal ? 'ok' : undefined,
    };
    setEditingChecklist(updatedChecklist);
  };

  const handleOutcomeChange = (index: number, outcome: 'ok' | 'escalate') => {
    const updatedChecklist = [...editingChecklist];
    updatedChecklist[index] = { ...updatedChecklist[index], outcome };
    setEditingChecklist(updatedChecklist);
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-3 md:py-4">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3 md:mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm md:text-base">Back</span>
          </button>

          <div className="mb-3 md:mb-4">
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
              {equipment.brand}
            </span>
          </div>

          <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">{equipment.name}</h1>
          <p className="text-sm md:text-base text-gray-500">{equipment.subcategory}</p>

          <div className="flex gap-2 mt-3 md:mt-4 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('checklist')}
              className={`flex items-center gap-2 px-3 md:px-4 py-2.5 md:py-3 border-b-2 transition-colors text-sm md:text-base ${
                activeTab === 'checklist'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span className="font-medium">Checklist</span>
            </button>
            <button
              onClick={() => setActiveTab('records')}
              className={`flex items-center gap-2 px-3 md:px-4 py-2.5 md:py-3 border-b-2 transition-colors text-sm md:text-base ${
                activeTab === 'records'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <History className="w-4 h-4" />
              <span className="font-medium">Records</span>
              {records.length > 0 && (
                <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">
                  {records.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-4 md:py-6">
        {activeTab === 'checklist' && (
          <div>
            <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-6 mb-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base md:text-lg font-semibold text-gray-900">Diagnostic Checklist</h2>
                {!isEditMode ? (
                  <button
                    onClick={handleEnableEditMode}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm md:text-base"
                  >
                    <Edit className="w-4 h-4" />
                    <span className="font-medium">Edit</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleDisableEditMode}
                      className="flex items-center gap-2 text-gray-600 hover:text-gray-700 text-sm md:text-base"
                    >
                      <X className="w-4 h-4" />
                      <span className="font-medium">Cancel</span>
                    </button>
                    <button
                      onClick={handleSaveChecklist}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm md:text-base"
                    >
                      <Save className="w-4 h-4" />
                      <span className="font-medium">Save</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {(isEditMode ? editingChecklist : equipment.checklist).map((step, index) => (
                  <div key={step.id} className="border border-gray-200 rounded-lg p-3 md:p-4">
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-sm font-medium text-gray-700">
                        Step {index + 1}
                      </span>
                      {isEditMode && editingChecklist.length > 1 && (
                        <button
                          onClick={() => handleRemoveStep(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {isEditMode ? (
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
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                    ) : (
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </span>
                        <p className="text-gray-700 text-sm md:text-base">{step.question}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {isEditMode && (
                <button
                  onClick={handleAddStep}
                  className="mt-4 flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm md:text-base"
                >
                  <Plus className="w-4 h-4" />
                  <span className="font-medium">Add Step</span>
                </button>
              )}

              {!isEditMode && (
                <button
                  onClick={handleStartDiagnostic}
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors text-sm md:text-base"
                >
                  <Play className="w-5 h-5" />
                  Start Diagnostic
                </button>
              )}
            </div>
          </div>
        )}

        {activeTab === 'records' && (
          <div>
            {records.length === 0 ? (
              <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                <History className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No diagnostic records yet</p>
                <p className="text-sm text-gray-400 mt-1">Complete a diagnostic to see it here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {records.map((record) => (
                  <div
                    key={record.id}
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedRecord(expandedRecord === record.id ? null : record.id)}
                      className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {record.outcome === 'ok' ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <AlertTriangle className="w-5 h-5 text-amber-500" />
                        )}
                        <div className="text-left">
                          <p className="font-medium text-gray-900">{record.technician}</p>
                          <p className="text-sm text-gray-500">{formatDate(record.date)}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        record.outcome === 'ok'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {record.outcome === 'ok' ? 'System OK' : 'Escalate'}
                      </span>
                    </button>

                    {expandedRecord === record.id && (
                      <div className="border-t border-gray-200 p-4 bg-gray-50">
                        <div className="space-y-3">
                          {Object.entries(record.steps).map(([stepId, stepData]) => (
                            <div key={stepId} className="flex items-start gap-3">
                              <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                                stepData.answer === 'yes'
                                  ? 'bg-green-100 text-green-600'
                                  : 'bg-red-100 text-red-600'
                              }`}>
                                {stepData.answer === 'yes' ? '✓' : '✗'}
                              </span>
                              <div className="flex-1">
                                <p className="text-sm text-gray-700">
                                  Step {Object.keys(record.steps).indexOf(stepId) + 1}: {stepData.answer === 'yes' ? 'YES' : 'NO'}
                                </p>
                                {stepData.notes && (
                                  <p className="text-sm text-gray-500 mt-1">Note: {stepData.notes}</p>
                                )}
                              </div>
                            </div>
                          ))}
                          {record.finalNotes && (
                            <div className="mt-4 pt-4 border-t border-gray-200">
                              <p className="text-sm font-medium text-gray-900">Final Notes:</p>
                              <p className="text-sm text-gray-600 mt-1">{record.finalNotes}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
