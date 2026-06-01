import { useState } from 'react';
import { useEquipmentStore } from '../../stores/equipmentStore';
import { useDiagnosticStore } from '../../stores/diagnosticStore';
import { useNavigationStore } from '../../stores/navigationStore';
import { ArrowLeft, CheckCircle, AlertTriangle, ChevronRight } from 'lucide-react';

type Step = 'technician' | 'diagnostic' | 'complete';

export function Diagnostic() {
  const [currentStep, setCurrentStep] = useState<Step>('technician');
  const [technicianName, setTechnicianName] = useState('');
  const [currentStepId, setCurrentStepId] = useState<string>('');
  const [stepNotes, setStepNotes] = useState('');
  const [localFinalNotes, setLocalFinalNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);
  const [outcome, setOutcome] = useState<'ok' | 'escalate'>('ok');

  const { selectedEquipment } = useNavigationStore();
  const { getEquipmentById } = useEquipmentStore();
  const { currentSession, startSession, answerStep, addStepNotes, setFinalNotes, completeSession, cancelSession } = useDiagnosticStore();
  const { goBack } = useNavigationStore();

  const equipment = selectedEquipment ? getEquipmentById(selectedEquipment) : null;

  if (!equipment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Equipment not found</p>
      </div>
    );
  }

  const handleStartDiagnostic = () => {
    if (!technicianName.trim()) return;
    
    const firstStep = equipment.checklist[0];
    if (firstStep) {
      startSession(equipment.id, equipment.name, technicianName, firstStep.id);
      setCurrentStepId(firstStep.id);
      setCurrentStep('diagnostic');
    }
  };

  const handleAnswer = (answer: 'yes' | 'no') => {
    const currentStepData = equipment.checklist.find((s) => s.id === currentStepId);
    if (!currentStepData) return;

    answerStep(currentStepId, answer, stepNotes || undefined);

    if (currentStepData.isFinal) {
      if (currentStepData.outcome) {
        setLocalFinalNotes(stepNotes);
        setOutcome(currentStepData.outcome);
        completeSession(currentStepData.outcome);
        setCurrentStep('complete');
      }
    } else {
      const nextStepId = answer === 'yes' ? currentStepData.yesBranch : currentStepData.noBranch;
      if (nextStepId) {
        setCurrentStepId(nextStepId);
        setStepNotes('');
        setShowNotes(false);
      }
    }
  };

  const handleCancel = () => {
    cancelSession();
    goBack();
  };

  const getCurrentStepData = () => {
    return equipment.checklist.find((s) => s.id === currentStepId);
  };

  const getProgress = () => {
    const currentIndex = equipment.checklist.findIndex((s) => s.id === currentStepId);
    return ((currentIndex + 1) / equipment.checklist.length) * 100;
  };

  if (currentStep === 'technician') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 w-full max-w-md">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">Start Diagnostic</h1>
          <p className="text-gray-500 mb-6">Enter your name to begin the diagnostic process</p>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Technician Name
            </label>
            <input
              type="text"
              value={technicianName}
              onChange={(e) => setTechnicianName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyPress={(e) => e.key === 'Enter' && handleStartDiagnostic()}
            />
          </div>

          <button
            onClick={handleStartDiagnostic}
            disabled={!technicianName.trim()}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Start Diagnostic
          </button>
        </div>
      </div>
    );
  }

  if (currentStep === 'diagnostic') {
    const stepData = getCurrentStepData();
    if (!stepData) return null;

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Cancel</span>
              </button>
              <span className="text-sm text-gray-500">
                Step {equipment.checklist.findIndex((s) => s.id === currentStepId) + 1} of {equipment.checklist.length}
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgress()}%` }}
              />
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">{stepData.question}</h2>

            <div className="flex gap-4 mb-6">
              <button
                onClick={() => handleAnswer('yes')}
                className="flex-1 bg-green-600 text-white py-4 rounded-xl font-medium hover:bg-green-700 transition-colors"
              >
                YES
              </button>
              <button
                onClick={() => handleAnswer('no')}
                className="flex-1 bg-red-600 text-white py-4 rounded-xl font-medium hover:bg-red-700 transition-colors"
              >
                NO
              </button>
            </div>

            <button
              onClick={() => setShowNotes(!showNotes)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
            >
              <ChevronRight className={`w-4 h-4 transition-transform ${showNotes ? 'rotate-90' : ''}`} />
              <span className="text-sm font-medium">Add Notes (Optional)</span>
            </button>

            {showNotes && (
              <textarea
                value={stepNotes}
                onChange={(e) => setStepNotes(e.target.value)}
                placeholder="Add any notes for this step..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={3}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 'complete') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 w-full max-w-md text-center">
          {outcome === 'ok' ? (
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          ) : (
            <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
          )}

          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {outcome === 'ok' ? 'System OK' : 'Escalation Required'}
          </h1>
          <p className="text-gray-500 mb-6">
            {outcome === 'ok'
              ? 'The diagnostic completed successfully. The system is operating normally.'
              : 'The diagnostic identified issues that require escalation.'}
          </p>

          {localFinalNotes && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm font-medium text-gray-900 mb-2">Notes:</p>
              <p className="text-sm text-gray-600">{localFinalNotes}</p>
            </div>
          )}

          <button
            onClick={goBack}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            Back to Equipment
          </button>
        </div>
      </div>
    );
  }

  return null;
}
