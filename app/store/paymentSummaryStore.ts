import {create} from "zustand";

interface PaymentSummaryState {
  paymentSummaryStore: PaymentSummary | null;
  setPaymentSummaryStore: (paymentSummary: PaymentSummary) => void;
}

interface PaymentSummary {
  totalCost: number;
  phases: string[];
  speedValue: string;
  phoneValue: string;
  desktopValue: string;
  speedMultiplier: number;
}

export const usePaymentSummaryStore = create<PaymentSummaryState>((set) => ({
  paymentSummaryStore: null,
  setPaymentSummaryStore: (paymentSummaryStore: PaymentSummary) =>
    set({ paymentSummaryStore }),
}));
