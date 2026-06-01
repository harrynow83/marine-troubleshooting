import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DiagnosticRecord } from '../data/equipmentData';

interface DiagnosticSession {
  equipmentId: string;
  equipmentName: string;
  technician: string;
  currentStepId: string;
  answers: Record<string, { answer: 'yes' | 'no'; notes?: string }>;
  notes?: Record<string, string>;
  finalNotes?: string;
}

interface DiagnosticStore {
  records: DiagnosticRecord[];
  currentSession: DiagnosticSession | null;
  
  startSession: (equipmentId: string, equipmentName: string, technician: string, firstStepId: string) => void;
  answerStep: (stepId: string, answer: 'yes' | 'no', notes?: string) => void;
  addStepNotes: (stepId: string, notes: string) => void;
  setFinalNotes: (notes: string) => void;
  navigateToStep: (stepId: string) => void;
  completeSession: (outcome: 'ok' | 'escalate') => void;
  cancelSession: () => void;
  getRecordsByEquipment: (equipmentId: string) => DiagnosticRecord[];
  getRecordById: (id: string) => DiagnosticRecord | undefined;
}

export const useDiagnosticStore = create<DiagnosticStore>()(
  persist(
    (set, get) => ({
      records: [],
      currentSession: null,

      startSession: (equipmentId, equipmentName, technician, firstStepId) => {
        set({
          currentSession: {
            equipmentId,
            equipmentName,
            technician,
            currentStepId: firstStepId,
            answers: {},
            notes: {},
          },
        });
      },

      answerStep: (stepId, answer, notes) => {
        set((state) => {
          if (!state.currentSession) return state;
          
          const newAnswers = { ...state.currentSession.answers };
          newAnswers[stepId] = { answer, notes };

          return {
            currentSession: {
              ...state.currentSession,
              answers: newAnswers,
            },
          };
        });
      },

      addStepNotes: (stepId, notes) => {
        set((state) => {
          if (!state.currentSession) return state;
          
          const newNotes = { ...state.currentSession.notes, [stepId]: notes };

          return {
            currentSession: {
              ...state.currentSession,
              notes: newNotes,
            },
          };
        });
      },

      setFinalNotes: (notes) => {
        set((state) => {
          if (!state.currentSession) return state;
          
          return {
            currentSession: {
              ...state.currentSession,
              finalNotes: notes,
            },
          };
        });
      },

      navigateToStep: (stepId) => {
        set((state) => {
          if (!state.currentSession) return state;
          
          return {
            currentSession: {
              ...state.currentSession,
              currentStepId: stepId,
            },
          };
        });
      },

      completeSession: (outcome) => {
        set((state) => {
          if (!state.currentSession) return state;

          const record: DiagnosticRecord = {
            id: Date.now().toString(),
            equipmentId: state.currentSession.equipmentId,
            equipmentName: state.currentSession.equipmentName,
            technician: state.currentSession.technician,
            date: new Date().toISOString(),
            steps: state.currentSession.answers,
            finalNotes: state.currentSession.finalNotes,
            outcome,
          };

          return {
            records: [record, ...state.records],
            currentSession: null,
          };
        });
      },

      cancelSession: () => {
        set({ currentSession: null });
      },

      getRecordsByEquipment: (equipmentId) => {
        return get().records.filter((r) => r.equipmentId === equipmentId);
      },

      getRecordById: (id) => {
        return get().records.find((r) => r.id === id);
      },
    }),
    {
      name: 'marinekit-diagnostic-storage',
    }
  )
);
