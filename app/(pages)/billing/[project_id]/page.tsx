"use client";

import Sidebar from "../../../components/profile/Sidebar";
import BillingDetails from "../../../components/billingdetails/BillingDetails";
import RightSidebar from "../../../components/phases/RightSidebar";
import { useParams } from "next/navigation";
import { usePaymentSummaryStore } from "../../../store/paymentSummaryStore";
import { useMutation } from "@tanstack/react-query";
import { BASE_URL } from "../../../constants/baseUrl";
import { useState } from "react";
import { useUserStore } from "../../../store/userStore";
import { useRouter } from "next/navigation";
import { useAlertStore } from "../../../store/submissionAlertStore";

interface ClientInfo {
  userId?: string;
  projectId: string;
  billingType: "Individual" | "Company";
  companyLegalName?: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  emailAddress: string;
}

interface ClientInfoResponse {
  status: string;
  data: {
    id: string;
    message: string;
  };
}

const createClientInfo = async (
  clientInfo: ClientInfo
): Promise<ClientInfoResponse> => {
  const response = await fetch(`${BASE_URL}/client-info`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(clientInfo),
  });

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};

export default function BillingDetailsPage() {
  const params = useParams();
  const { project_id } = params;
  const projectId = Array.isArray(project_id) ? project_id[0] : project_id;

  const { user } = useUserStore();

  const { setShowAlert } = useAlertStore();
  const [errorMessagePhase, setErrorMessagePhase] = useState<string>("");

  const [clientInfo, setClientInfo] = useState<ClientInfo>({
    userId: user?.id,
    projectId: projectId,
    billingType: "Company",
    companyLegalName: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    emailAddress: "",
  });

  const mutation = useMutation({
    mutationFn: createClientInfo,
    onSuccess: () => {
      setShowAlert(true);
      console.log("Client info saved successfully");
      router.push(`/workspace`);
    },
    onError: (error: unknown) => {
      console.error("Error saving client info:", error);
    },
  });

  const isCheckoutDisabled = !(
    user?.id &&
    projectId &&
    clientInfo.firstName &&
    clientInfo.emailAddress &&
    clientInfo.phoneNumber
  );

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  function validatePhoneNumber(phone: string): boolean {
    const cleanedPhone = phone.replace(/\D/g, "");

    if (cleanedPhone.length === 11) {
      return true;
    } else {
      return false;
    }
  }

  const router = useRouter();
  const handleSubmit = () => {
    if (!clientInfo.firstName) {
      setErrorMessagePhase("First name is required.");
      return;
    }
    if (!clientInfo.lastName) {
      setErrorMessagePhase("Last name is required.");
      return;
    }
    if (!clientInfo.phoneNumber) {
      setErrorMessagePhase("Phone number is required.");
      return;
    }
    if (!validatePhoneNumber(clientInfo.phoneNumber)) {
      setErrorMessagePhase(
        "Phone number must be appropriate and contain 11 digits."
      );
      return;
    }
    if (!clientInfo.emailAddress) {
      setErrorMessagePhase("Email address is required.");
      return;
    }
    if (!validateEmail(clientInfo.emailAddress)) {
      setErrorMessagePhase("Invalid email address.");
      return;
    }
    if (clientInfo.billingType === "Company" && !clientInfo.companyLegalName) {
      setErrorMessagePhase("Company legal name is required.");
      return;
    }
    mutation.mutate(clientInfo);
  };

  const { paymentSummaryStore } = usePaymentSummaryStore();

  return (
    <div className="bg-white">
      <div className="min-h-screen w-full flex bg-white">
        <aside className="h-screen flex w-[5.5rem] flex-col flex-shrink-0 sticky top-0">
          <Sidebar />
        </aside>

        <div className="flex-1">
          <div className="w-full p-9 h-full">
            <BillingDetails
              clientInfo={clientInfo}
              setClientInfo={setClientInfo}
            />
          </div>
          {/* <FloatingActionButton onClick={handleSubmit} /> */}
        </div>

        <aside className="h-screen w-[440px] flex-shrink-0 ">
          <RightSidebar
            errorMessagePhase={errorMessagePhase}
            paymentSummary={paymentSummaryStore}
            projectId={projectId}
            pageStep="checkout"
            handleSumbit={handleSubmit}
          />
        </aside>
      </div>
    </div>
  );
}

interface FloatingActionButtonProps {
  onClick: () => void;
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onClick,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`shimmer fixed bottom-8 right-8 transition-all duration-300 ease-in-out  cursor-not-allowed"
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
          Submit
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
