import React from "react";
import Home from "./home/Home";
import { Navigate, Route, Routes } from "react-router-dom";
import Courses from "./courses/Courses";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import CreateTest from "./components/CreateTest";
import EditTest from "./components/EditTest";
import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/AuthProvider";


function App() {
  const [authUser, setAuthUser] = useAuth();
  console.log(authUser);
  return (
    <>
      <div className="dark:bg-slate-900 dark:text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/course"
            element={authUser ? <Courses /> : <Navigate to="/signup" />}
          />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-test" element={<CreateTest />} />
          <Route path="/edit-test/:id" element={<EditTest />} />
          {/* <Route
            path="/dashboard"
            element={authUser ? <Dashboard /> : <Navigate to="/signup" />}
          /> */}
        </Routes>
        <Toaster />
      </div>
    </>
  );
}

export default App;
