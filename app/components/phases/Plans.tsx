"use client";

import StudioOnePlanCard from "./StudioOnePlanCard";
import OnePlusPlanCard from "./OnePlusPlanCard";


// type Plan = {
//   label: string;
//   range: number;
//   duration: string;
//   cost: string;
//   description: string;
// };

const Plans = () => {


  return (
    <div className="w-full">
      <h1 className="text-black font-hoves text-[32px] font-normal leading-[47.12px] text-left decoration-current decoration-skip-ink-none mt-20 mb-6">
        Select your subscription plan
      </h1>
      <div className="w-full mx-0 rounded-lg space-y-6">
        <StudioOnePlanCard
          key={StudiOneplan.title}
          title={StudiOneplan.title}
          description={StudiOneplan.description}
          details={StudiOneplan.details}
          options={StudiOneplan.options}
          image={StudiOneplan.image}
        />
        <OnePlusPlanCard
          key={StudiOneplanPlus.title}
          title={StudiOneplanPlus.title}
          description={StudiOneplanPlus.description}
          details={StudiOneplanPlus.details}
          image={StudiOneplanPlus.image}
        />
      </div>
    </div>
  );
};

export default Plans;

const StudiOneplan = 
  {
    title:
      "The price shown includes Studio One for 1 year. Here's what you'll get:",
    description: "",
    details: [
      "Support from experts - whenever you need it",
      "24/7 monitoring of your app’s performance",
      "Collaboration tools - experiment and improve your app",
      "Bug fixes & security updates",
    ],
    options: [
      {
        duration: "12 Months",
        price: "$ 863.47/month",
        worth: "$ 863.47/month",
        range: 0,
      },
      {
        duration: "24 Months",
        price: "$ 768.12/month",
        worth: "$ 863.47/month",
        range: 30,
      },
      {
        duration: "36 Months",
        price: "$ 726.46/month",
        worth: "$ 863.47/month",
        range: 60,
      },
      {
        duration: "60 Months",
        price: "$ 682.77/month",
        worth: "$ 863.47/month",
        range: 90,
      },
    ],
    image: "/juzni.png",
  }

const StudiOneplanPlus = 
  {
    title: "Studio One+ gives you all Studio One’s benefits plus:",
    description: "",
    details: [
      "Priority response (2 hours or less for severe issues)",
      "Enhance your app features (up to 30% each year)",
      "More advanced monitoring of your app’s performance",
      "Extra peace of mind - with a 99.95% uptime commitment",
    ],

    image: "/juzni.png",
  }