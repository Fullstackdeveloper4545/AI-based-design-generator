"use client";

import ConfirmAppDetails from "../../../components/phases/ConfirmAppDetails";
import Phases from "../../../components/phases/Phases";
import RightSidebar from "../../../components/phases/RightSidebar";
import Sidebar from "../../../components/profile/Sidebar";
import DevelopmentSpeed from "../../../components/phases/DevelopmentSpeed";
import { useParams, useRouter } from "next/navigation";
import { useUserStore } from "@/app/store/userStore";
import { useState } from "react";
import { BASE_URL } from "@/app/constants/baseUrl";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usePaymentSummaryStore } from "@/app/store/paymentSummaryStore";

interface PostPaymentSummary {
  userId: string;
  projectId: string;
  chosenPhases: string[];
  totalCost: number;
  speedValue: string;
  phoneValue: string;
  desktopValue: string;
}

export interface PaymentSummaryResponse {
  status: string;
  data: {
    id: string;
    message: string;
  };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const createPaymentSummary = async (
  paymentSummary: PostPaymentSummary
): Promise<PaymentSummaryResponse> => {
  const response = await fetch(`${BASE_URL}/payment-summary`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(paymentSummary),
  });

  console.log("payment summary", response);

  if (!response.ok) {
    console.error(response);
    throw new Error("Network response was not ok");
  }

  return response.json();
};
/* eslint-enable @typescript-eslint/no-explicit-any */

interface PaymentSummary {
  totalCost: number;
  phases: string[];
  speedMultiplier: number;
}

interface Speed {
  speed: string;
}

interface AppDetails {
  PhoneValue: string;
  DesktopValue: string;
}

export default function PhasesPage() {
  const { user } = useUserStore();

  const params = useParams();
  const { project_id } = params;
  const projectId = Array.isArray(project_id) ? project_id[0] : project_id;

  const [paymentSummary, setPaymentSummary] = useState<PaymentSummary>({
    totalCost: 0,
    phases: [],
    speedMultiplier: 1,
  });

  const [speed, setSpeed] = useState<Speed>({
    speed: "",
  });

  const [appDetails, setAppDetails] = useState<AppDetails>({
    PhoneValue: "",
    DesktopValue: "",
  });

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createPaymentSummary,
    onSuccess: () => {
      console.log("Payment summary saved successfully");
    },
    onError: (error: unknown) => {
      console.error("Error saving payment summary:", error);
    },
  });

  const isCheckoutDisabled = !(
    user?.id &&
    projectId &&
    paymentSummary.phases.length > 0 &&
    paymentSummary.totalCost > 0 &&
    speed.speed &&
    appDetails.PhoneValue &&
    appDetails.DesktopValue
  );

  const router = useRouter();
  const { setPaymentSummaryStore } = usePaymentSummaryStore();

  const [errorMessagePhase, setErrorMessagePhase] = useState<string>("");

  const handleCheckout = () => {
    setErrorMessagePhase("");

    // if (!appDetails.PhoneValue) {
    //   setErrorMessagePhase("Please select a phone type.");
    //   return;
    // }
    // if (!appDetails.DesktopValue) {
    //   setErrorMessagePhase("Please select a desktop type.");
    //   return;
    // }

    if (paymentSummary.phases.length === 0) {
      setErrorMessagePhase("Please select at least one phase.");
      return;
    }
    if (!speed.speed) {
      setErrorMessagePhase("Please select a development speed.");
      return;
    }

    if (user?.id) {
      const summaryToPost = {
        userId: user.id,
        projectId: projectId,
        chosenPhases: paymentSummary.phases,
        totalCost: paymentSummary.totalCost,
        speedValue: speed.speed,
        phoneValue: appDetails.PhoneValue,
        desktopValue: appDetails.DesktopValue,
      };

      setPaymentSummaryStore({
        totalCost: paymentSummary.totalCost,
        phases: paymentSummary.phases,
        speedValue: speed.speed,
        phoneValue: appDetails.PhoneValue,
        desktopValue: appDetails.DesktopValue,
        speedMultiplier: paymentSummary.speedMultiplier,
      });

      // console.log('Summary to Post:', summaryToPost);
      mutation.mutate(summaryToPost);
    }

    router.push(`/billing/${projectId}`);
  };

  return (
    <div className="bg-[#F5F5F5] flex">
      <aside className="bg-[#F5F5F5] h-screen flex w-[100px] flex-col flex-shrink-0 sticky top-0">
        <Sidebar />
      </aside>
      <div className="flex-1 overflow-y-auto bg-[#F5F5F5] relative pr-5">
        <div className="w-full p-5">
          <ConfirmAppDetails setAppDetails={setAppDetails} />
          <Phases setPaymentSummary={setPaymentSummary} />
          <DevelopmentSpeed
            setSpeed={setSpeed}
            setPaymentSummary={setPaymentSummary}
            paymentSummary={paymentSummary}
          />
        </div>

        <FloatingActionButton text="Checkout" onClick={handleCheckout} />
      </div>
      <aside className="h-screen w-[415px] flex-shrink-0 sticky top-0">
        <RightSidebar
          errorMessagePhase={errorMessagePhase}
          paymentSummary={paymentSummary}
          projectId={projectId}
          pageStep={undefined}
          handleSumbit={() => console.log("checkout")}
        />
      </aside>
    </div>
  );
}

interface FloatingActionButtonProps {
  text: string;
  onClick: () => void;
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  text,
  onClick,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`shimmer fixed bottom-8 right-8 transition-all duration-300 ease-in-out
          bg-[#2f4a73] cursor-pointer ${
            isHovered ? "w-auto px-6" : "w-16"
          } h-12 bg-[#2f4a73] rounded-full flex items-center justify-center shadow-lg`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      style={{ cursor: "pointer", zIndex: "40" }}
    >
      {isHovered ? (
        <span className="text-white text-lg font-medium whitespace-nowrap">
          {text}
        </span>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="white"
          className="w-6 h-6"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      )}
    </div>
  );
};
