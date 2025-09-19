"use client";
import React, { useState } from "react";
import PhaseCard from "./PhaseCard";

interface PaymentSummary {
  totalCost: number;
  phases: string[];
  speedMultiplier: number;
}

interface PhasesProps {
  setPaymentSummary: React.Dispatch<React.SetStateAction<PaymentSummary>>;
}

const Phases: React.FC<PhasesProps> = ({ setPaymentSummary }) => {
  const [selectedPhases, setSelectedPhases] = useState<string[]>([]);
  const [lockedPhases, setLockedPhases] = useState<string[]>([]);

  const togglePhase = (phase: string) => {
    setSelectedPhases((prevSelectedPhases) => {
      let newPhases = [...prevSelectedPhases];

      const phaseIndex = phases.findIndex((p) => p.title === phase);

      if (phase === "Basic Build" || phase === "Full Build") {
        const isAlreadySelected = newPhases.includes(phase);
        newPhases = newPhases.filter(
          (p) => p !== "Basic Build" && p !== "Full Build"
        );

        if (!isAlreadySelected) {
          const precedingPhases = phases
            .slice(0, phaseIndex + 1)
            .map((p) => p.title);
          newPhases = precedingPhases;
          setLockedPhases(precedingPhases);
        } else {
          setLockedPhases([]);
        }
      } else {
        if (lockedPhases.includes(phase)) {
          return newPhases;
        }

        if (newPhases.includes(phase)) {
          newPhases = newPhases.filter((p) => p !== phase);
        } else {
          newPhases.push(phase);
        }
      }

      const costMap: { [key: string]: number } = {
        "Product Roadmap": 698,
        Design: 1385,
        "Clickable Prototype": 3268,
        "Basic Build": 4265,
        "Full Build": 5306,
      };

      const totalCost = newPhases.reduce(
        (sum, phase) => sum + (costMap[phase] || 0),
        0
      );

      setPaymentSummary({
        totalCost,
        phases: newPhases,
        speedMultiplier: 1,
      });

      return newPhases;
    });
  };

  return (
    <div className="w-full mx-0 bg-#FFFFFF rounded-lg mt-10">
      <div className="flex gap-4 mb-6 items-baseline">
        <h1 className="text-black font-hoves text-[32px] font-normal leading-[47.12px] text-left decoration-current decoration-skip-ink-none">
          Phases & Deliverables
        </h1>
      </div>

      {phases.map((phase) => (
        <PhaseCard
          key={phase.title}
          title={phase.title}
          description={phase.description}
          options={phase.options}
          isSelected={selectedPhases.includes(phase.title)}
          // isLocked={lockedPhases.includes(phase.title)}
          onToggle={() => togglePhase(phase.title)}
        />
      ))}
    </div>
  );
};

export default Phases;

const phases = [
  {
    title: "Product Roadmap",
    description: "Based on your goals with milestones and release dates",
  },
  {
    title: "Design",
    description: "We'll create a custom design and experience.",
    options: [
      {
        label: "You have design",
        description:
          "• Add your brand assets\n• We’ll do everything from storyboarding to fully designed screens",
      },
      {
        label: "You have design",
        description:
          "• Share your design files in Figma\n• Our designers will upload and check them\n• So you can kick-off with no hassle",
      },
      {
        label: "You have a designer",
        description:
          "• Your designer will work closely with our team to ensure compatibility",
      },
    ],
  },
  {
    title: "Clickable Prototype",
    description: "Get a visual representation of your app to test with users.",
  },
  {
    title: "Basic Build",
    description:
      "This first build (or MVP) will include a minimum set of features.\n• Gain early adopters\n• Gather valuable feedback",
  },
  {
    title: "Full Build",
    description:
      "We will develop market-ready software for you, including:\n• A kick-off with our product team\n• Review sessions\n• One year of Studio One Support",
  },
];
