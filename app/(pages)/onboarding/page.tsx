"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

import BudgetSlider from "../../components/Sliders/BudgetSlider";
import DeadlineSlider from "../../components/Sliders/DeadlineSlider";
import SizeSlider from "../../components/Sliders/SizeSlider";

import { AllFormData, SetData } from "../../types/onboarding";

export default function Form() {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const totalSteps = 4;

  const [data, setData] = useState<AllFormData>({
    projectName: "",
    category: "",
    companySize: { range: 45, label: "50 - 100" },
    deadline: { range: 42, label: "6 - 12 months" },
    budget: { range: 42, label: "$5000 to $25000" },
    clientRole: "",
  });

 useEffect(() => {
   const getData = () => {
     const savedData = localStorage.getItem("formData");
     if (savedData) {
       try {
         return JSON.parse(savedData);
       } catch (error) {
         console.error("Error parsing JSON from localStorage:", error);
         return null;
       }
     }
     return {
       projectName: "",
       category: "",
       companySize: { range: 45, label: "50 - 100" },
       deadline: { range: 42, label: "6 - 12 months" },
       budget: { range: 42, label: "$5000 to $25000" },
       clientRole: "",
     };
   };

   const storedValue = getData();
   if (storedValue) {
     setData(storedValue);
   }
 }, []);

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(data));
  }, [data]);

  function renderStep(currentStep: number) {
    switch (currentStep) {
      case 0:
        return <Step1 data={data} setData={setData} />;
      case 1:
        return <Step2 data={data} setData={setData} />;
      case 2:
        return <Step3 data={data} setData={setData} />;
      case 3:
        return <Step4 data={data} setData={setData} />;
      default:
        return <Step1 data={data} setData={setData} />;
    }
  }

  function handleNext() {
    setCurrentStep((prevStep) => Math.min(prevStep + 1, totalSteps - 1));
  }

  function handleBack() {
    setCurrentStep((prevStep) => Math.max(prevStep - 1, 0));
  }

  const pageVariants = {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 },
  };

  return (
    <div className="relative min-h-screen w-full bg-white text-black flex flex-col justify-center items-center overflow-y-auto">
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-[url('/sqaures_bg.png')] bg-no-repeat bg-contain bg-right-top"></div>

      <MaxFormWidthWrapper>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {renderStep(currentStep)}
          </motion.div>
        </AnimatePresence>

        <NextPrevStepBtns
          currentStep={currentStep}
          totalSteps={totalSteps}
          onNext={handleNext}
          onBack={handleBack}
          data={data}
        />
      </MaxFormWidthWrapper>
    </div>
  );
}

function MaxFormWidthWrapper({ children }: { children: React.ReactNode }) {
  return <div className="w-full max-w-2xl px-4">{children}</div>;
}

function NextPrevStepBtns({
  currentStep,
  totalSteps,
  onNext,
  onBack,
  data,
}: {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onBack: () => void;
  data: AllFormData;
}) {
  const router = useRouter();

  function canMoveToNextStep() {
    if (currentStep === 0 && data.projectName.trim() === "") return false;
    if (currentStep === 1 && data.category.trim() === "") return false;
    if (currentStep === 2 && data.companySize.label === "") return false;
    if (currentStep === 2 && data.deadline.label === "") return false;
    if (currentStep === 2 && data.budget.label === "") return false;
    if (currentStep === 3 && data.clientRole === "") return false;
    return true;
  }

  function handleSubmit() {
    console.log(data);
    router.push("/signup");
  }

  return (
    <div className="w-full h-20 flex items-center justify-between px-4 text-white">
      <button
        className={`rounded-xl w-20 h-8 bg-[#4FABFF] ${
          currentStep === 0 ? "invisible" : "visible"
        }`}
        onClick={onBack}
        disabled={currentStep === 0}
      >
        Back
      </button>

      <div className={`relative`}>
        {currentStep === totalSteps - 1 ? (
          <button
            className={`rounded-xl w-20 h-8 bg-[#4FABFF] disabled:bg-gray-400 cursor-pointer`}
            onClick={handleSubmit}
            disabled={!canMoveToNextStep()}
          >
            Submit
          </button>
        ) : (
          <button
            className={`rounded-xl w-20 h-8 bg-[#4FABFF] disabled:bg-gray-400 cursor-pointer`}
            onClick={onNext}
            disabled={!canMoveToNextStep()}
          >
            Next
          </button>
        )}

        <div className="absolute -top-[330%] left-[110%]">
          <JunziPointer />
        </div>
      </div>
    </div>
  );
}

function Step1({ data, setData }: { data: AllFormData; setData: SetData }) {
  return (
    <div className="max-w-lg mx-auto">
      <div className="flex flex-col justify-center items-center gap-4">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Junzi />
          <StepTitle title="Hi! I`m Junzi, an AI who can help you build your app. What`s your name?" />
        </div>

        <div className="w-full flex justify-center items-center gap-4">
          <LeftArrow />
          <input
            type="text"
            value={data.projectName}
            name="projectName"
            onChange={(e) =>
              setData((prev: AllFormData) => ({
                ...prev,
                projectName: e.target.value,
              }))
            }
            placeholder="Enter your name"
            className="w-full h-20 rounded-3xl p-2 outline-none focus:border-8 focus:border-[#4C9DE6] border-4 border-gray-400 text-xl"
          />
          <RightArrow />
        </div>
      </div>
    </div>
  );
}

function Step2({ data, setData }: { data: AllFormData; setData: SetData }) {
  const categories = [
    "Business & finance",
    "Education",
    "Entertainment",
    "Food & drink",
    "Events",
    "Lifestyle",
    "Health & fitness",
    "Medical",
    "News",
    "Navigation",
    "Photo & video",
    "Productivity",
    "Shopping",
    "Social media",
    "Travel",
    "Utilities",
    "Sports",
    "Other",
  ];

  const handleCategoryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setData((prev) => ({ ...prev, category: event.target.value }));
  };

  function RadioBtn({ option }: { option: string }) {
    return (
      <label
        className="rounded-2xl cursor-pointer hover:bg-[#c5e2f3]"
        style={{ boxShadow: "0 0 5px 2px rgba(0, 0, 0, 0.1)" }}
      >
        <input
          type="radio"
          name="category"
          value={option}
          checked={data.category === option}
          onChange={handleCategoryChange}
          className="hidden peer"
        />
        <span className="select-none peer-checked:bg-[#586DE1] peer-checked:text-white flex items-center space-x-2 p-2 rounded-2xl">
          {option}
        </span>
      </label>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <StepTitle title="Does your software fit into any of these categories?" />
      <div
        style={{ boxShadow: "0 0 10px 5px rgba(0, 0, 0, 0.1)" }}
        className="flex flex-wrap gap-4 rounded-xl p-5" //categories
      >
        {categories.map((category, index) => {
          return <RadioBtn key={index} option={category} />;
        })}
      </div>
    </div>
  );
}

function Step3({ data, setData }: { data: AllFormData; setData: SetData }) {
  return (
    <div className="h-full p-10">
      <StepTitle title="Almost there" />
      <div className="flex flex-col gap-10">
        <SizeSlider data={data} setData={setData} />
        <DeadlineSlider data={data} setData={setData} />
        <BudgetSlider data={data} setData={setData} />
      </div>
    </div>
  );
}

function Step4({ data, setData }: { data: AllFormData; setData: SetData }) {
  const handleClientRoleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setData((prev) => ({ ...prev, clientRole: event.target.value }));
  };

  function RadioBtn({ option }: { option: string }) {
    return (
      <label
        style={{ boxShadow: "0 0 10px 5px rgba(0, 0, 0, 0.1)" }}
        className="flex items-center space-x-2 p-4 rounded-2xl mr-6 hover:cursor-pointer hover:border hover:bottom-3 hover:border-[#002699] transition-all duration-300"
      >
        <input
          type="radio"
          value={option}
          checked={data.clientRole === option}
          onChange={handleClientRoleChange}
          className="hidden peer"
        />
        <div className="w-5 h-5 rounded-full ring-1 peer-checked:bg-[#586DE1]"></div>
        <span className="text-gray-700">{option}</span>
      </label>
    );
  }

  const roles = [
    "Student",
    "Solo enterpreneur",
    "Manager",
    "Director",
    "Chief (CEO, CFO, CTO...)",
    "Other",
  ];

  return (
    <>
      <StepTitle title="What best describes you and you role?" />
      <div className="flex flex-col gap-4">
        {roles.map((role) => {
          return <RadioBtn key={role} option={role} />;
        })}
      </div>
    </>
  );
}

function StepTitle({ title }: { title: string }) {
  return <h1 className="text-xl mb-4 flex justify-center items-center">{title}</h1>;
}

function Junzi() {
  return (
    <svg
      className="max-w-20"
      width="auto"
      height="auto"
      viewBox="0 0 220 226"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M219.199 122.165C219.199 134.293 219.247 146.42 219.199 158.547C219.007 187.69 205.972 205.397 176.632 215.957C144.455 227.577 111.026 227.346 77.4537 224.026C58.4068 222.135 40.3219 217.017 24.4014 206.504C9.7795 196.866 1.84329 183.678 0.785127 166.94C0.400341 160.715 0.78513 154.72 9.53901 153.798C18.0524 152.922 21.6598 157.21 22.0926 164.68C22.8622 179.344 32.1452 188.336 45.276 194.745C57.5411 200.694 70.8643 203.23 84.428 204.429C109.776 206.734 134.979 206.55 159.75 200.094C188.128 192.716 197.988 180.404 197.892 152.968C197.844 127.837 197.844 41.562 197.892 16.4312C197.892 6.88605 201.355 2.3671 208.618 2.87433C217.66 3.51989 219.44 9.32997 219.344 16.6617C219.103 31.4636 219.247 107.363 219.247 122.119L219.199 122.165Z"
        fill="#4FABFF"
      />
      <path
        d="M110.556 0.0592424C141.868 0.0592424 173.18 0.0592424 204.54 0.0592424C210.697 0.0592424 216.854 0.197577 218.681 7.71378C220.557 15.5528 216.084 20.9017 206.753 20.994C181.117 21.1323 155.48 21.3167 129.892 20.9017C122.677 20.7634 96.6079 20.7173 88.9122 20.9017C63.9492 21.409 38.9381 21.1323 13.927 21.0401C8.44381 21.0401 2.96061 20.7173 0.988577 14.3078C-1.46443 6.33043 2.52772 0.658694 11.955 0.289801C23.9314 -0.217428 36.0041 0.105354 48.0287 0.0592424C68.9033 0.0592424 89.7779 0.0592424 110.653 0.0592424H110.556Z"
        fill="#4FABFF"
      />
      <path
        d="M22.05 58.6717C22.05 75.2258 22.05 91.826 22.05 108.38C22.05 111.654 21.9057 114.882 14.0657 115.85C5.88897 116.865 0.309576 114.467 0.21338 109.533C0.069085 95.9761 -0.123306 82.4193 0.309579 68.8624C0.453873 65.0351 0.501971 51.2477 0.309579 47.1899C-0.219502 33.9559 0.0690839 20.7679 0.16528 7.53385C0.16528 4.62881 0.501973 1.72378 7.18763 0.663206C15.5086 -0.627922 21.4247 1.49322 21.8095 6.47328C22.3386 12.8367 22.0019 19.2001 22.05 25.5635C22.05 36.6303 22.05 47.651 22.05 58.7178V58.6717Z"
        fill="#4FABFF"
      />
      <path
        d="M43.7103 97.088C43.8065 104.097 48.5201 108.57 55.6387 108.478C62.2762 108.385 67.086 103.498 66.9898 96.8114C66.8936 90.3557 61.8433 85.514 55.1577 85.5601C48.472 85.5601 43.6141 90.4941 43.7103 97.088ZM37.4575 97.5953C37.0727 87.8657 44.5761 80.1189 54.8691 79.7961C62.5648 79.5656 72.8578 84.9606 73.0502 96.8575C73.1945 106.08 65.8355 113.965 56.2158 114.38C48.1353 114.749 37.0727 108.8 37.4575 97.5953Z"
        fill="#4C9DE6"
      />
      <path
        d="M60.0225 106.495C65.8135 106.495 70.5079 101.995 70.5079 96.443C70.5079 90.8912 65.8135 86.3906 60.0225 86.3906C54.2316 86.3906 49.5371 90.8912 49.5371 96.443C49.5371 101.995 54.2316 106.495 60.0225 106.495Z"
        fill="#4C9DE6"
      />
      <path
        d="M160.913 97.0861C161.01 104.095 165.723 108.568 172.842 108.476C179.479 108.383 184.289 103.496 184.193 96.8094C184.097 90.3538 179.046 85.512 172.361 85.5582C165.675 85.5582 160.817 90.4921 160.913 97.0861ZM154.661 97.5933C154.276 87.8637 161.779 80.117 172.072 79.7942C179.768 79.5636 190.061 84.9587 190.253 96.8555C190.398 106.078 183.039 113.963 173.419 114.378C165.338 114.747 154.276 108.798 154.661 97.5933Z"
        fill="#4C9DE6"
      />
      <path
        d="M177.214 107.134C183.005 107.134 187.699 102.633 187.699 97.0816C187.699 91.5299 183.005 87.0293 177.214 87.0293C171.423 87.0293 166.729 91.5299 166.729 97.0816C166.729 102.633 171.423 107.134 177.214 107.134Z"
        fill="#4C9DE6"
      />
    </svg>
  );
}

function RightArrow() {
  return (
    <svg
      width="58"
      height="149"
      viewBox="0 0 78 149"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M-0.000816345 4.57764e-05L77.834 52.4081V95.6854L-0.000816345 148.594V103.69L46.8035 74.0467L-0.000816345 45.0284V4.57764e-05ZM9.9548 19.1371V38.8996L70.7581 74.2969L69.9471 89.1813L15.1605 125.733L9.9548 129.207L69.9471 89.1813V58.537L9.9548 19.1371Z"
        fill="#4C9DE6"
      />
    </svg>
  );
}

function LeftArrow() {
  return (
    <svg
      width="58"
      height="149"
      viewBox="0 0 78 149"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M77.8348 148.594L0 96.1857V52.9084L77.8348 0V44.9033L31.0305 74.547L77.8348 103.565V148.594ZM67.8792 129.457V109.694L7.88692 74.7346V59.4125L62.6735 22.8603L67.8792 19.3872L7.88692 59.4125V90.0568L67.8792 129.457Z"
        fill="#4C9DE6"
      />
    </svg>
  );
}

function JunziPointer() {
  return (
    <svg
      className="hidden sm:block"
      width="150"
      height="210"
      viewBox="0 0 345 193"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M344.418 103.781C344.418 114.084 344.459 124.387 344.418 134.69C344.254 159.449 333.181 174.492 308.255 183.463C280.918 193.335 252.519 193.139 223.997 190.318C207.815 188.712 192.451 184.364 178.926 175.432C166.504 167.244 159.761 156.04 158.863 141.82C158.536 136.531 158.863 131.439 166.299 130.655C173.532 129.911 176.597 133.554 176.964 139.9C177.618 152.358 185.505 159.997 196.66 165.442C207.08 170.496 218.399 172.65 229.922 173.669C251.456 175.628 272.868 175.471 293.912 169.986C318.021 163.719 326.398 153.259 326.316 129.95C326.275 108.6 326.275 35.3044 326.316 13.9542C326.316 5.8451 329.258 2.00599 335.428 2.43691C343.11 2.98536 344.622 7.92135 344.541 14.1501C344.336 26.7251 344.459 91.2064 344.459 103.742L344.418 103.781Z"
        fill="#4FABFF"
      />
      <path
        d="M252.125 0.0503299C278.726 0.0503299 305.327 0.0503299 331.969 0.0503299C337.2 0.0503299 342.43 0.167853 343.983 6.5533C345.576 13.213 341.776 17.7572 333.849 17.8356C312.069 17.9531 290.29 18.1098 268.551 17.7572C262.422 17.6397 240.274 17.6005 233.737 17.7572C212.529 18.1881 191.281 17.9531 170.032 17.8748C165.374 17.8748 160.716 17.6005 159.04 12.1553C156.956 5.37807 160.348 0.559599 168.357 0.246202C178.532 -0.184718 188.788 0.0895044 199.004 0.0503299C216.738 0.0503299 234.472 0.0503299 252.206 0.0503299H252.125Z"
        fill="#4FABFF"
      />
      <path
        d="M176.932 49.8364C176.932 63.9 176.932 78.0028 176.932 92.0665C176.932 94.8479 176.809 97.5901 170.149 98.4128C163.202 99.2746 158.462 97.2375 158.38 93.0459C158.258 81.5286 158.094 70.0112 158.462 58.4939C158.585 55.2424 158.626 43.5292 158.462 40.0819C158.013 28.8388 158.258 17.6349 158.34 6.39178C158.34 3.92378 158.626 1.45579 164.306 0.554772C171.375 -0.542115 176.401 1.25991 176.728 5.49076C177.177 10.8969 176.891 16.3029 176.932 21.709C176.932 31.1109 176.932 40.4736 176.932 49.8755V49.8364Z"
        fill="#4FABFF"
      />
      <path
        d="M195.33 82.4699C195.412 88.4244 199.416 92.2244 205.464 92.146C211.103 92.0677 215.189 87.9152 215.107 82.2349C215.026 76.7504 210.735 72.6371 205.055 72.6763C199.375 72.6763 195.248 76.8679 195.33 82.4699ZM190.018 82.9008C189.691 74.635 196.065 68.0537 204.81 67.7795C211.348 67.5836 220.092 72.167 220.256 82.274C220.379 90.1089 214.127 96.8078 205.954 97.1604C199.089 97.4738 189.691 92.4202 190.018 82.9008Z"
        fill="#4FABFF"
      />
      <path
        d="M198.908 90.0801C203.828 90.0801 207.816 86.2566 207.816 81.54C207.816 76.8235 203.828 73 198.908 73C193.988 73 190 76.8235 190 81.54C190 86.2566 193.988 90.0801 198.908 90.0801Z"
        fill="#4FABFF"
      />
      <path
        d="M294.906 82.468C294.988 88.4225 298.992 92.2224 305.04 92.1441C310.679 92.0657 314.765 87.9132 314.683 82.2329C314.602 76.7485 310.311 72.6351 304.631 72.6743C298.952 72.6743 294.824 76.866 294.906 82.468ZM289.594 82.8989C289.267 74.633 295.642 68.0517 304.386 67.7775C310.924 67.5816 319.669 72.165 319.832 82.2721C319.955 90.107 313.703 96.8058 305.53 97.1584C298.665 97.4718 289.267 92.4183 289.594 82.8989Z"
        fill="#4FABFF"
      />
      <path
        d="M298.482 90.6309C303.402 90.6309 307.39 86.8074 307.39 82.0908C307.39 77.3743 303.402 73.5508 298.482 73.5508C293.562 73.5508 289.574 77.3743 289.574 82.0908C289.574 86.8074 293.562 90.6309 298.482 90.6309Z"
        fill="#4FABFF"
      />
      <path
        d="M57.0374 171.812C48.0664 171.812 66.0086 171.812 57.0374 171.812ZM57.0374 171.812C66.0086 171.812 74.9798 171.812 74.9798 171.812M57.0374 171.812C48.0664 171.812 48.0664 190.479 57.0374 190.479C66.0086 190.479 68.2517 190.479 104.136 190.479C140.022 190.479 140.327 110.467 104.136 96.1323C90.7113 90.8148 93.5816 91.7367 81.9384 86.8495C70.2959 81.9623 63.3511 98.0489 74.9798 104.48C86.6091 110.911 105.052 115.809 97.4083 115.809C89.7636 115.809 66.0086 115.809 57.0375 115.809C48.0664 115.809 18.7191 115.809 9.74789 115.809C0.776742 115.809 0.776741 134.477 9.74789 134.477M57.0374 171.812C48.0664 171.812 48.0664 153.081 57.0374 153.144M9.74789 134.477C7.41886 134.477 59.1808 134.477 57.0374 134.477C48.0664 134.477 48.0664 153.144 57.0374 153.144M9.74789 134.477C32.1668 134.477 74.9798 134.477 74.9798 134.477M57.0374 153.144C54.7084 153.144 59.1808 153.144 57.0374 153.144ZM57.0374 153.144C70.4942 153.238 74.9798 153.144 74.9798 153.144"
        stroke="#4FABFF"
        strokeWidth="4.375"
        strokeLinecap="round"
      />
    </svg>
  );
}
