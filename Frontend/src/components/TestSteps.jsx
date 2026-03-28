import React from "react";

const TestSteps = ({ step }) => {
  return (
    <ul className="steps steps-horizontal w-full">
      <li className={`step ${step >= 1 ? "step-primary" : ""}`}>Class</li>
      <li className={`step ${step >= 2 ? "step-primary" : ""}`}>Book</li>
      <li className={`step ${step >= 3 ? "step-primary" : ""}`}>Unit</li>
      <li className={`step ${step >= 4 ? "step-primary" : ""}`}>Test Type</li>
      <li className={`step ${step >= 5 ? "step-primary" : ""}`}>Add Questions</li>
      <li className={`step ${step >= 6 ? "step-primary" : ""}`}>Save & Download</li>
    </ul>
  );
};

export default TestSteps;
