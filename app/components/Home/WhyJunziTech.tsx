const WhyJunziTechDarkMode = () => {
  return (
    <div className="hidden 2xl:flex flex-col items-center justify-center bg-white dark:bg-black text-black dark:text-white py-14 pt-28">
      <h1 className="text-center text-3xl font-bold mb-14 text-black dark:text-white">
        JunziTech Solutions VS Competitors
      </h1>
      <div
        className="flex flex-row justify-start gap-6"
        style={{ maxWidth: "1400px", height: "740px" }}
      >
        {/* Feature Column */}
        <div
          className="flex flex-col bg-gray-100 dark:bg-gray-800 rounded-2xl border border-gray-300 dark:border-gray-700"
          style={{ width: "362px", height: "740px" }}
        >
          <div className="flex items-center justify-center bg-gray-300 dark:bg-gray-700 text-black dark:text-white text-xl py-2 font-semibold h-20 rounded-t-2xl">
            Features
          </div>
          <div className="flex flex-col px-4 py-2 gap-2">
            {[
              "Web/Desktop Development",
              "Scalable for Future",
              "Technical Support",
              "Budget Friendly",
              "Fast Development Speed",
              "Mobile App Development",
              "Clear Timelines",
              "Beginner Friendly",
              "High Customizability",
            ].map((feature, index) => (
              <div
                key={index}
                className="flex items-center justify-start h-16 border-b border-gray-300 dark:border-gray-700 text-lg text-gray-700 dark:text-gray-300"
              >
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Competitor Columns */}
        {[
          {
            name: "Self-code",
            values: ["✅", "❌", "❌", "✅", "❌", "✅", "❌", "❌", "❌"],
          },
          {
            name: "Freelancer",
            values: ["✅", "❌", "❌", "✅", "❌", "✅", "❌", "✅", "✅"],
          },
          {
            name: "JunziTech Solutions",
            values: ["✅", "✅", "✅", "✅", "✅", "✅", "✅", "✅", "✅"],
            highlight: true,
          },
          {
            name: "Buzz.buzz",
            values: ["✅", "✅", "❌", "✅", "✅", "✅", "❌", "❌", "❌"],
          },
          {
            name: "Builder AI",
            values: ["❌", "✅", "✅", "❌", "✅", "✅", "✅", "✅", "❌"],
          },
          {
            name: "Spirit.IO",
            values: ["✅", "✅", "❌", "✅", "✅", "✅", "❌", "❌", "✅"],
          },
        ].map((competitor, index) => (
          <div
            key={index}
            className={`flex flex-col  gap-2 bg-gray-100 dark:bg-gray-800 rounded-2xl`}
            style={{
              width: "202px",
              height: "740px",
              borderWidth: competitor.highlight ? "3px" : "0px",
              borderColor: competitor.highlight ? "#1D4ED8" : "gray",
            }}
          >
            <div
              className={`text-wrap flex py-10 text-center items-center justify-center ${
                competitor.highlight
                  ? "bg-gray-300 dark:bg-gray-700"
                  : "bg-gray-300 dark:bg-gray-700"
              } text-black dark:text-white text-xl px-4 font-semibold h-1 rounded-t-2xl`}
            >
              {competitor.name}
            </div>
            <div className="flex flex-col px-4 gap-2 ">
              {competitor.values.map((value, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center h-16 border-b border-gray-300 dark:border-gray-700 text-lg"
                >
                  {value === "✅" ? (
                    <div className="w-6 h-6 bg-green-500 dark:bg-green-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">✓</span>
                    </div>
                  ) : (
                    <div className="w-6 h-6 bg-red-500 dark:bg-red-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">✕</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyJunziTechDarkMode;
