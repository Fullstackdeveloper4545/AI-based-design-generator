import React from "react";

interface PricingSectionProps {
  openRandomForm: () => void;
  activeForms: boolean[];
  modalVisible: boolean;
  showCloseButton: boolean;
  closeForm: () => void;
}

const PricingSection: React.FC<PricingSectionProps> = ({
  openRandomForm,
  activeForms,
  modalVisible,
  showCloseButton,
  closeForm,
}) => {
  return (
    <div className="text-center sec_price_header">
      <h1 className="text-balance text-4xl font-normal tracking-tight text-black dark:text-white sm:text-6xl">
        Pay as you grow
      </h1>
      <p className="text-black dark:text-white">
        New and Easy Payment Plans to Fit Your Software Development Needs
      </p>
      <div
        className="flex justify-center flex-wrap  py-4 sm:py-24 lg:py-24 text-black dark:text-white"
        style={{ alignItems: "flex-start" }}
      >
        <div className="price_card mx-2 my-2">
          <div className="price_title">
            <h4 className="text-white dark:text-white">Essential Plan</h4>
          </div>
          {!activeForms[8] && ( // Если форма не активна, показываем кнопку
            <div>
              <div className="standart_text">
                {" "}
                <p className="text-left text-black dark:text-white">
                  Total Project Price
                </p>
              </div>
              <p className="text-left lit_text text-black dark:text-white">
                Best For: Small projects or MVPs with clear development paths.
              </p>
              <a
                // onClick={openRandomForm}
                className="rounded-full py-2 px-6 bg-indigo-900  text-sm font-extralight text-white dark:text-white hover:cursor-pointer"
                style={{ position: "relative", float: "left" }}
              >
                Try It Now
              </a>
              <input
                type="text"
                className="focus-visible:outline focus-visible:outline-0 focus-visible:outline-offset-0"
                placeholder="NOW"
              />
              <p className="text-left lit_text text-black dark:text-white">
                What You Get: <br />✓ Initial Build (Wireframe, MVP, or Full
                Build)
                <br />✓ Support for Updates <br />✓ Fixed Pricing and Schedule{" "}
              </p>
              {/* Форма 4 */}
              <button
                // onClick={openRandomForm}
                className="rounded-md py-2 px-4 bg-gray-300 hover:bg-gray-400 text-sm  text-black font-bold"
                style={{ position: "relative", float: "left" }}
              >
                FEATURES
              </button>
            </div>
          )}
        </div>
        {/* Форма 5 */}
        <div
          className="price_card mx-2 my-2"
          style={{ border: "7px solid #A696E1" }}
        >
          <div className="price_title_active">
            <h4 className="text-white dark:text-white">Growth Plan</h4>
          </div>
          {!activeForms[7] && ( // Если форма не активна, показываем кнопку
            <div>
              <div className="standart_text">
                {" "}
                <p className="text-left ">Revenue Share</p>
              </div>
              <p className="text-left lit_text text-black dark:text-white">
                Best For: Projects looking for scalable growth and flexibility.
              </p>
              <a
                // onClick={openRandomForm}
                className="rounded-full py-2 px-6 bg-indigo-900  text-sm font-extralight text-white dark:text-white hover:cursor-pointer"
                style={{ position: "relative", float: "left" }}
              >
                Try It Now
              </a>
              <input
                type="text"
                className=" focus-visible:outline focus-visible:outline-0 focus-visible:outline-offset-0"
                placeholder="NOW"
              />
              <p className="text-left lit_text text-black dark:text-white">
                What You Get: <br />✓ Everything in Essentials, plus... <br />✓
                Scaling with Revenue Share (30%) <br />✓ Ongoing Feature
                Development and Updates{" "}
              </p>
              <button
                // onClick={openRandomForm}
                className="rounded-md py-2 px-4 bg-gray-300 hover:bg-gray-400 text-sm  text-black font-bold"
                style={{ position: "relative", float: "left" }}
              >
                FEATURES
              </button>
            </div>
          )}
        </div>
        {/* Форма6 */}
        <div className="price_card mx-2 my-2" style={{ position: "relative" }}>
          <div className="price_title">
            <h4 className="text-white dark:text-white">Enterprise Plan</h4>
          </div>
          {!activeForms[6] && ( // Если форма не активна, показываем кнопку
            <div>
              <div className="standart_text">
                {" "}
                <p className="text-left ">Equity Share</p>
              </div>
              <p className="text-left lit_text text-black dark:text-white">
                Best For: Large, custom projects seeking tailored solutions and
                ongoing support.
              </p>
              <a
                // onClick={openRandomForm}
                className="rounded-full py-2 px-6 bg-indigo-900  text-sm font-extralight text-white dark:text-white hover:cursor-pointer"
                style={{
                  position: "relative",
                  float: "left",
                  marginTop: "12px",
                }}
              >
                Contact Us
              </a>
              <input
                type="text"
                className=" focus-visible:outline focus-visible:outline-0 focus-visible:outline-offset-0"
                placeholder="NOW"
              />
              <p
                className="text-left lit_text text-black dark:text-white"
                style={{ paddingBottom: "1.2rem" }}
              >
                What You Get: <br />✓ Everything in Growth, plus...
                <br />✓ Fully Custom Software Development <br />✓ Dedicated Team
                and Support{" "}
              </p>
              <button
                // onClick={openRandomForm}
                className="rounded-md py-2 px-4 bg-gray-300 hover:bg-gray-400 text-sm  text-black font-bold"
                style={{ position: "relative", float: "left" }}
              >
                FEATURES
              </button>
            </div>
          )}
        </div>
        {modalVisible && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div
                id="typeform-embed"
                style={{ height: "100%", width: "100%" }}
              ></div>
              {showCloseButton && (
                <button
                  className={`close-button ${modalVisible ? "active" : ""}`}
                  // onClick={closeForm}
                >
                  <img src="/images/close.png" alt="" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PricingSection;
