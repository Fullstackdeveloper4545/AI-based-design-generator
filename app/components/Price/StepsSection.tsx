import React from "react";

const StepsSection = () => {
  return (
    <div>
      {/* First Row of Steps */}
      <div className="mx-auto max-w-7xl">
        <div className="steps">
          <div className="steps_card text-black dark:text-white border border-solid border-black dark:border-white steps_card_no">
            <img src="/images/chat bubbles.png" alt="Idea validation" />
            <p className="text-left  px-4 py-4">Idea validation</p>
            <p className="text-left px-4 py-4">$0</p>
            <p className="text-center px-4">
              We help you evaluate your idea, ensuring it’s practical and viable
            </p>
            <p className="text-center px-4" style={{ color: "#04A0FD" }}>
              <b>Start development on your own or consult with us</b>
            </p>
          </div>
          <div className="steps_card text-black dark:text-white border border-solid border-black dark:border-white steps_card_no">
            <img
              src="/images/flow chat.png"
              alt="Idea validation"
              style={{ right: "-3%", top: "-70px" }}
            />
            <p className="text-left  px-4 py-4">Roadmap & Planning</p>
            <p className="text-left px-4 py-4">$0</p>
            <p className="text-center px-4">
              Work with our team to create a detailed development roadmap,
              breaking down the stages
            </p>
            <p className="text-center px-4" style={{ color: "#04A0FD" }}>
              <b>Start on your own or consult with us for guidance</b>
            </p>
          </div>
          <div className="steps_card text-black dark:text-white border border-solid border-black dark:border-white steps_card_no">
            <img
              src="/images/interface message box.png"
              alt="Idea validation"
              style={{ right: "-4%" }}
            />
            <p className="text-left  px-4 py-4">Prototype Design</p>
            <p className="text-left px-4 py-4">$0</p>
            <p className="text-center px-4">
              Generate a visual prototype to see how your software will look and
              function
            </p>
            <p className="text-center px-4" style={{ color: "#04A0FD" }}>
              <b>Start development on your own or collaborate with us</b>
            </p>
          </div>
        </div>
      </div>
      <div className="steps_line ">
        <div className="steps_card text-black dark:text-white border border-solid border-black dark:border-white steps_card_no">
          <img
            src="/images/interface message box.png"
            alt="Idea validation"
            style={{ right: "-4%" }}
          />
          <p className="text-left  px-4 py-4">Prototype Design</p>
          <p className="text-left px-4 py-4">$0</p>
          <p className="text-center px-4">
            Generate a visual prototype to see how your software will look and
            function
          </p>
          <p className="text-center px-4" style={{ color: "#04A0FD" }}>
            <b>Start development on your own or collaborate with us</b>
          </p>
        </div>
        <div className="steps_card text-black dark:text-white border border-solid border-black dark:border-white steps_card_no">
          <img
            src="/images/graphics tablet for design.png"
            alt="Idea validation"
            style={{ top: "-25%" }}
          />
          <p className="text-left  px-4 py-4">MVP Development</p>
          <p className="text-left px-4 py-4">$5,000 - $10,000</p>
          <p className="text-center px-4">
            Build a minimum viable product to bring your idea to life
          </p>
          <p className="text-center px-4" style={{ color: "#04A0FD" }}>
            <b>Begin development independently or consult with our experts</b>
          </p>
        </div>
        <div className="steps_card text-black dark:text-white border border-solid border-black dark:border-white steps_card_no">
          <img
            src="/images/Website design, web page layout.png"
            alt="Idea validation"
          />
          <p className="text-left  px-4 py-4">Full Build & Launch</p>
          <p className="text-left px-4 py-4">$10,000 - $30,000</p>
          <p className="text-center px-4">
            Complete your software, launch it, and prepare for scaling
          </p>
          <p className="text-center px-4" style={{ color: "#04A0FD" }}>
            <b>Work solo or continue consulting with us</b>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepsSection;
