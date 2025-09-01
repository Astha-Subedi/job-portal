import React, { useContext } from "react"; // ✅ import useContext
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ApplyJob from "./pages/ApplyJob.jsx";
import Applications from "./pages/Applications.jsx";
import RecruiterLogin from "./components/RecruiterLogin.jsx";
import { AppContext } from "./context/AppContext.jsx"; // ✅ import AppContext
import AddJob from "./pages/AddJob.jsx";
import ViewApplication from "./pages/ViewApplication.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ManageJobs from "./pages/ManageJobs.jsx";
import "quill/dist/quill.snow.css";

const App = () => {
  const { showRecruiterLogin } = useContext(AppContext); // now works
  return (
    <div>
      {showRecruiterLogin && <RecruiterLogin />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply-job/:id" element={<ApplyJob />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="add-job" element={<AddJob />} />
          <Route path="manage-jobs" element={<ManageJobs />} />
          <Route path="view-applications" element={<ViewApplication />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
