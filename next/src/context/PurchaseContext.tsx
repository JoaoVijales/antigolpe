import React, { createContext, useContext, useState, ReactNode } from 'react';
type Plan = {
        id: string;
        name: string;
        price: number;
        features: string[];
    };
interface PurchaseContextType {

  selectedPlan: Plan | null;
  setSelectedPlan: (plan: Plan | null) => void;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
}

const PurchaseContext = createContext<PurchaseContextType | undefined>(undefined);

export const PurchaseProvider = ({ children }: { children: ReactNode }) => {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);

  return (
    <PurchaseContext.Provider value={{ selectedPlan, setSelectedPlan, isAuthModalOpen, setAuthModalOpen }}>
      {children}
    </PurchaseContext.Provider>
  );
};

export const usePurchaseContext = () => {
  const context = useContext(PurchaseContext);
  if (!context) throw new Error('usePurchaseContext must be used within PurchaseProvider');
  return context;
};
