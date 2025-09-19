import React, { useState } from "react";

const FaqAccordion: React.FC = () => {
  const [activeTabFaq, setActiveTabFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is Artifex?",
      answer:
        "Artifex is an AI-powered platform that automates software development, helping you create softwares without coding.",
    },
    {
      question: "Can I build a software without coding?",
      answer:
        "Yes, Artifex handles the technical work so you can focus on your software’s design and features.",
    },
    {
      question: "How long does it take to create an software?",
      answer:
        "You can get a working prototype in minutes, with full softwares depending on the complexity.",
    },
    {
      question: "What types of softwares can I build?",
      answer:
        "Artifex supports mobile, web, and desktop apps for various industries.",
    },
    {
      question: "Can I customize my software?",
      answer: "Yes, you can adjust designs and features to match your vision.",
    },
    {
      question: "How much does it cost?",
      answer:
        "Costs vary based on the complexity of your project. Flexible pricing options are available.",
    },
    {
      question: "Does Artifex offer support after launch?",
      answer:
        "Yes, we offer ongoing support, updates, and scaling options for your software.",
    },
  ];

  return (
    <div className="w-full bg-white dark:bg-black">
      <div
        className="max-w-[1480px] flex flex-wrap justify-between mx-auto max-w-8xl relative px-6 pt-4 lg:px-14 bg-white dark:bg-black sec-seven"
        style={{ paddingTop: "5%" }}
      >
        <div className="w-full md:w-1/4 p-6">
          <h2
            className="text-black dark:text-white"
            style={{ fontSize: "3rem", marginTop: "3rem" }}
          >
            FAQs
          </h2>
        </div>

        <div className="w-full md:w-1/2 p-6">
          <div className="space-y-2">
            <a href="#" className="text-black dark:text-white">
              <br />
            </a>
            {faqs.map((faq, index) => (
              <div key={index}>
                <button
                  className={`text-black dark:text-white flex justify-between items-center w-full p-4 text-left transition-all duration-200 ${
                    activeTabFaq === index ? "text-black dark:text-white" : ""
                  }`}
                  onClick={() =>
                    setActiveTabFaq(activeTabFaq === index ? -1 : index)
                  }
                >
                  <span>{faq.question}</span>
                  <span>
                    {activeTabFaq === index ? (
                      <svg
                        className="w-5 h-5 text-black dark:text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 21V9m-7 6l7-7 7 7"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-5 h-5 text-black dark:text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 3v12m-7-6l7 7 7-7"
                        />
                      </svg>
                    )}
                  </span>
                </button>
                <div
                  className={`transition-opacity duration-300 ease-in-out transform ${
                    activeTabFaq === index
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-50"
                  }`}
                  style={{ overflow: "hidden" }}
                >
                  {activeTabFaq === index && (
                    <p className="p-4 mt-2 rounded text-black dark:text-white">
                      {faq.answer}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqAccordion;
