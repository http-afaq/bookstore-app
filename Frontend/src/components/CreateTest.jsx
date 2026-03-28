import React, { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import TestSteps from "./TestSteps";

const CreateTest = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        class: "",
        book: "",
        unit: "",
        testType: "",
        teacherName: "",
        studentName: "",
        rollNumber: "",
        date: new Date().toISOString().split("T")[0], // Auto-fill current date
        parts: { A: [], B: [], C: [] },
    });

    const testPreviewRef = useRef(null); // ✅ Correctly initializing ref

    const handlePrint = useReactToPrint({
        content: () => testPreviewRef.current || null, // ✅ Ensuring a valid return value
    });

    const nextStep = () => setStep((prev) => prev + 1);
    const prevStep = () => setStep((prev) => prev - 1);

    // Static Questions
    const staticQuestions = {
        MCQs: [
            "What is the capital of Pakistan?",
            "Which gas is used in breathing?",
            "What is 2 + 2?",
        ],
        "Short Questions": [
            "Define Newton’s first law.",
            "What are the types of energy?",
            "Explain the process of evaporation.",
        ],
        "Long Questions": [
            "Describe the process of photosynthesis.",
            "Explain the water cycle in detail.",
            "Discuss the causes of global warming.",
        ],
    };

    // Function to toggle question selection
    const toggleQuestion = (part, question) => {
        setFormData((prev) => {
            const isSelected = prev.parts[part].includes(question);
            return {
                ...prev,
                parts: {
                    ...prev.parts,
                    [part]: isSelected
                        ? prev.parts[part].filter((q) => q !== question) // Remove question
                        : [...prev.parts[part], question], // Add question
                },
            };
        });
    };

    return (
        <div className="max-w-4xl mx-auto py-10 px-5">
            <h1 className="text-3xl font-bold text-primary text-center mb-5">📄 Create New Test</h1>

            {/* Step Indicator */}
            <TestSteps step={step} />

            {/* Step 1: Choose Class */}
            {step === 1 && (
                <div className="p-5 bg-base-200 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold mb-3">Step 1: Choose Class</h2>
                    <select
                        className="select select-bordered w-full"
                        value={formData.class}
                        onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                    >
                        <option value="">Select Class</option>
                        <option value="Class 6">Class 6</option>
                        <option value="Class 7">Class 7</option>
                        <option value="Class 8">Class 8</option>
                    </select>
                    <button onClick={nextStep} className="btn btn-primary mt-4">Next</button>
                </div>
            )}

            {/* Step 2: Select Book */}
            {step === 2 && (
                <div className="p-5 bg-base-200 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold mb-3">Step 2: Select Book</h2>
                    <select
                        className="select select-bordered w-full"
                        value={formData.book}
                        onChange={(e) => setFormData({ ...formData, book: e.target.value })}
                    >
                        <option value="">Select Book</option>
                        <option value="Science">Science</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="English">English</option>
                    </select>
                    <div className="flex justify-between mt-4">
                        <button onClick={prevStep} className="btn btn-secondary">Back</button>
                        <button onClick={nextStep} className="btn btn-primary">Next</button>
                    </div>
                </div>
            )}

            {/* Step 3: Pick Unit */}
            {step === 3 && (
                <div className="p-5 bg-base-200 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold mb-3">Step 3: Pick Unit</h2>
                    <input
                        type="number"
                        className="input input-bordered w-full"
                        placeholder="Enter Unit Number"
                        value={formData.unit}
                        onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    />
                    <div className="flex justify-between mt-4">
                        <button onClick={prevStep} className="btn btn-secondary">Back</button>
                        <button onClick={nextStep} className="btn btn-primary">Next</button>
                    </div>
                </div>
            )}

            {/* Step 4: Select Test Type */}
            {step === 4 && (
                <div className="p-5 bg-base-200 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold mb-3">Step 4: Select Test Type</h2>
                    <select
                        className="select select-bordered w-full"
                        value={formData.testType}
                        onChange={(e) => setFormData({ ...formData, testType: e.target.value })}
                    >
                        <option value="">Select Type</option>
                        <option value="MCQs">MCQs</option>
                        <option value="Short Questions">Short Questions</option>
                        <option value="Long Questions">Long Questions</option>
                    </select>
                    <div className="flex justify-between mt-4">
                        <button onClick={prevStep} className="btn btn-secondary">Back</button>
                        <button onClick={nextStep} className="btn btn-primary">Next</button>
                    </div>
                </div>
            )}

            {/* Step 5: Static Questions Selection */}
            {step === 5 && formData.testType && (
                <div className="p-5 bg-base-200 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold mb-3">Step 5: Select Questions</h2>
                    {["A", "B", "C"].map((part) => (
                        <div key={part} className="mb-6">
                            <h3 className="text-xl font-bold mb-2">Part {part}</h3>
                            {staticQuestions[formData.testType]?.map((question, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={formData.parts[part].includes(question)}
                                        onChange={() => toggleQuestion(part, question)}
                                        className="checkbox checkbox-primary"
                                    />
                                    <label className="text-lg">{question}</label>
                                </div>
                            ))}
                        </div>
                    ))}
                    <div className="flex justify-between mt-4">
                        <button onClick={prevStep} className="btn btn-secondary">Back</button>
                        <button onClick={nextStep} className="btn btn-primary">Next</button>
                    </div>
                </div>
            )}

            {/* Step 6: Preview & Download PDF */}
            {step === 6 && (
                <div className="p-5 bg-base-200 rounded-lg shadow-md text-center ">
                    <h2 className="text-lg font-semibold mb-3">Step 6: Save & Download PDF</h2>

                    {/* Printable Paper Format */}
                    <div ref={testPreviewRef} className="p-5 bg-white rounded shadow hidden-print border border-gray-300 text-black">
                        {/* Test Paper Header */}
                        <div className="text-center mb-5">
                            <h2 className="text-2xl font-bold">EduTest Hub</h2>
                            <p className="text-lg font-semibold">Test Paper</p>
                        </div>

                        <div className="grid grid-cols-2 gap-5 text-sm">
                            <p><strong>Class:</strong> {formData.class || "N/A"}</p>
                            <p><strong>Book:</strong> {formData.book || "N/A"}</p>
                            <p><strong>Unit:</strong> {formData.unit || "N/A"}</p>
                            <p><strong>Test Type:</strong> {formData.testType || "N/A"}</p>
                            <p><strong>Teacher Name:</strong> {formData.teacherName || "________________"}</p>
                            <p><strong>Student Name:</strong> {formData.studentName || "________________"}</p>
                            <p><strong>Roll Number:</strong> {formData.rollNumber || "_________"}</p>
                            <p><strong>Date:</strong> {formData.date || "_________"}</p>
                        </div>

                        <hr className="my-4 border-gray-400" />

                        {/* Test Questions */}
                        {["A", "B", "C"].map((part) => (
                            <div key={part} className="mt-4">
                                <h3 className="text-lg font-bold underline">
                                    {part === "A" ? "MCQs" : part === "B" ? "Short Questions" : "Long Questions"}
                                </h3>
                                <ul className="list-decimal list-inside mt-2">
                                    {formData.parts[part].length > 0 ? (
                                        formData.parts[part].map((question, index) => (
                                            <li key={index} className="mb-2">{question}</li>
                                        ))
                                    ) : (
                                        <p className="text-gray-500 italic">No questions added.</p>
                                    )}
                                </ul>
                            </div>
                        ))}

                        <hr className="my-4 border-gray-400" />

                        {/* Footer */}
                        <div className="flex justify-between mt-5">
                            <p><strong>Teacher's Signature:</strong> ____________________</p>
                            <p><strong>Student's Signature:</strong> ____________________</p>
                        </div>
                    </div>

                    {/* Print Button */}
                    <button className="btn btn-success mt-5" onClick={handlePrint}>
                        Download PDF
                    </button>
                    <div className="flex justify-between mt-5">
                        <button className="btn btn-secondary" onClick={prevStep}>
                            Previous
                        </button>
                    </div>

                </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-5">
                {step > 1 && (
                    <button className="btn btn-secondary" onClick={prevStep}>
                        Previous
                    </button>
                )}

                {step < 6 && (
                    <button className="btn btn-primary" onClick={nextStep}>
                        Next
                    </button>
                )}
            </div>
        </div>
    );
};

export default CreateTest;
