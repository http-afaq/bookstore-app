import React from "react";

const QuestionForm = ({ questions, setQuestions }) => {
  const addQuestion = () => {
    setQuestions([...questions, { id: questions.length + 1, text: "" }]);
  };

  return (
    <div className="p-5 bg-base-200 rounded-lg shadow-md">
      <h2 className="text-lg font-semibold mb-3">Step 6: Add/Edit Questions</h2>
      {questions.map((q, index) => (
        <input
          key={q.id}
          type="text"
          placeholder={`Question ${index + 1}`}
          className="input input-bordered w-full mb-2"
          value={q.text}
          onChange={(e) => {
            const newQuestions = [...questions];
            newQuestions[index].text = e.target.value;
            setQuestions(newQuestions);
          }}
        />
      ))}
      <button onClick={addQuestion} className="btn btn-outline btn-accent mt-2">➕ Add Question</button>
    </div>
  );
};

export default QuestionForm;
