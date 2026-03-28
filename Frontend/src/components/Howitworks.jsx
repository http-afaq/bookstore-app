import React from "react";

const HowItWorks = () => {
  return (
    <section className="py-10 px-5 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-center transition-all duration-300">
      <h2 className="text-3xl font-bold text-primary mb-6">📌 How It Works</h2>

      <div className="flex justify-center">
        <ul className="steps steps-vertical md:steps-horizontal">
          <li className="step step-primary dark:text-white">Sign Up & Log In</li>
          <li className="step step-primary dark:text-white">Select Class & Subject</li>
          <li className="step step-primary dark:text-white">Create Your Test</li>
          <li className="step step-primary dark:text-white">Customize & Save</li>
          <li className="step step-primary dark:text-white">Download & Print</li>
        </ul>
      </div>

      <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">
        Start creating tests quickly and easily with our step-by-step process!
      </p>
    </section>
  );
};

export default HowItWorks;
