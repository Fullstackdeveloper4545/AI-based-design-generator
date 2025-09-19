import Image from "next/image";
import { redirect } from "next/navigation";
import { useEffect } from "react";

interface PaymentSummary {
  totalCost: number;
  phases: string[];
  speedMultiplier: number;
}

interface RightSidebarProps {
  paymentSummary: PaymentSummary | null;
  errorMessagePhase: string;
  projectId: string;
  pageStep: string | undefined;
  handleSumbit: () => void; 
}

export default function RightSidebar({
  paymentSummary,
  errorMessagePhase,
  projectId,
  pageStep,
  handleSumbit,
}: RightSidebarProps) {
  useEffect(() => {
    if (!paymentSummary) {
      redirect(`/projects/${projectId}`);
    }
  }, [paymentSummary]);

  const multiplier = paymentSummary?.speedMultiplier
    ? paymentSummary.speedMultiplier
    : 1;
  const totalCost = paymentSummary?.totalCost
    ? paymentSummary.totalCost * multiplier
    : paymentSummary?.totalCost;

  return (
    <aside className="w-full bg-[#F5F5F5] h-screen p-10 flex flex-col justify-start items-center shadow-lg">
      <div className="mt-20 w-full text-left">
        <h2 className="text-lg font-semibold text-black mb-2 leading-12">
          Estimated Cost:
        </h2>
        <div className="bg-[#D2D2D2] h-[2px] w-full mb-4"></div>
        <div className="text-sm text-gray-500 space-y-2">
          {paymentSummary?.phases.map((phase) => {
            const costMap: { [key: string]: number } = {
              "Product Roadmap": 698,
              Design: 1385,
              "Clickable Prototype": 3268,
              "Basic Build": 4265,
              "Full Build": 5306,
            };
            return (
              <div key={phase} className="flex justify-between pb-[16px]">
                <span>{phase}:</span>
                <span className="font-semibold text-black">
                  ${costMap[phase]}
                </span>
              </div>
            );
          })}
          <div className="bg-[#D2D2D2] h-[2px] w-full mb-4"></div>
          <div className="flex justify-between text-black font-bold text-lg">
            <span>Total Cost:</span>
            <span>${totalCost?.toFixed(2)}</span>
          </div>
        </div>
        {errorMessagePhase && (
          <div className="mt-4 text-red-500 text-sm font-bold">
            {errorMessagePhase}
          </div>
        )}
        {pageStep && (
          <button
            onClick={handleSumbit}
            className=" shimmer1 mt-6 w-full  text-white py-2 rounded-md "
          >
            Submit a request
          </button>
        )}
      </div>
    </aside>
  );
}
