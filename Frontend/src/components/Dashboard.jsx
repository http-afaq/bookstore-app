import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Edit, FileText } from "lucide-react"; // Import Lucide Icons

const Dashboard = () => {
  const [papers, setPapers] = useState([]);

  // Dummy test papers (Replace with API later)
  useEffect(() => {
    const dummyPapers = [
      { id: 1, title: "Mathematics - Unit 1 Test", subject: "Mathematics", date: "2024-02-20" },
      { id: 2, title: "Physics - Chapter 3 Quiz", subject: "Physics", date: "2024-02-18" },
      { id: 3, title: "English - Grammar Test", subject: "English", date: "2024-02-15" },
      { id: 4, title: "Computer Science - Midterm", subject: "Computer Science", date: "2024-02-10" },
      { id: 5, title: "Biology - Cell Structure Exam", subject: "Biology", date: "2024-02-08" },
      { id: 6, title: "Chemistry - Organic Chemistry Quiz", subject: "Chemistry", date: "2024-02-05" },
    ];
    setPapers(dummyPapers);
  }, []);

  return (
    <div className="py-10 px-5 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-center transition-all duration-300">
      {/* Dashboard Title */}
      <h2 className="text-3xl font-bold text-center text-blue-600 dark:text-blue-400 mb-6 flex items-center justify-center gap-2">
        <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        Dashboard
      </h2>

      {/* Create Paper Button */}
      <div className="flex justify-center">
        <Link
          to="/create-test"
          className="btn btn-primary flex items-center gap-2 px-6 py-3 rounded-lg shadow-md text-lg font-medium"
        >
          <PlusCircle className="w-6 h-6" /> Create New Test
        </Link>
      </div>

      {/* Papers Section */}
      <div className="mt-10">
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
          <FileText className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          Your Created Tests
        </h3>

        {/* Check if Papers Exist */}
        {papers.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center">
            No tests created yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {papers.map((paper) => (
              <div
                key={paper.id}
                className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-5 transform hover:scale-[1.02] transition-all duration-300"
              >
                <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  {paper.title}
                </h4>
                <p className="text-gray-500 dark:text-gray-400">
                  📖 {paper.subject} | 📅 {paper.date}
                </p>
                <div className="mt-4">
                  <Link
                    to={`/edit-test/${paper.id}`}
                    className="btn btn-outline btn-sm flex items-center gap-2 text-blue-600 dark:text-blue-400"
                  >
                    <Edit className="w-4 h-4" /> Edit Test
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;


