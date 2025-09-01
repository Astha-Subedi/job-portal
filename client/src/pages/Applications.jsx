import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer"; // ✅ added missing import
import { assets, jobsApplied } from "../assets/assets";
import moment from "moment";

const Application = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [resume, setResume] = useState(null);

  return (
    <>
      <Navbar />
      <div className="container px-4 min-h-[65vh] 2xl:px-20 mx-auto my-10">
        {/* Resume Section */}
        <h2 className="text-2xl font-semibold mb-4">Your Resume</h2>
        <div className="flex gap-3 mb-8">
          {isEdit ? (
            <>
              <label
                className="flex items-center gap-2 cursor-pointer"
                htmlFor="resumeUpload"
              >
                <p className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-5 py-2 rounded-lg shadow-sm transition duration-200">
                  Select Resume
                </p>
                <input
                  id="resumeUpload"
                  onChange={(e) => setResume(e.target.files[0])}
                  accept="application/pdf"
                  type="file"
                  className="hidden"
                />
                <img
                  className="w-6 h-6"
                  src={assets.profile_upload_icon}
                  alt="upload"
                />
              </label>
              <button
                onClick={(e) => setIsEdit(false)}
                className="bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg px-6 py-2 shadow-sm transition duration-200"
              >
                Save
              </button>
            </>
          ) : (
            <div className="flex gap-3">
              <a
                className="bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg px-6 py-2 flex items-center justify-center shadow-sm transition duration-200"
                href=""
              >
                Resume
              </a>
              <button
                onClick={() => setIsEdit(true)}
                className="text-gray-700 border border-gray-300 rounded-lg px-6 py-2 flex items-center justify-center shadow-sm hover:bg-gray-100 transition duration-200"
              >
                Edit
              </button>
            </div>
          )}
        </div>

        {/* Jobs Table */}
        <h2 className="text-2xl font-semibold mb-4">Jobs Applied</h2>
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 border-b text-gray-700">Company</th>
                <th className="py-3 px-4 border-b text-gray-700">Job Title</th>
                <th className="py-3 px-4 border-b text-gray-700 max-sm:hidden">
                  Location
                </th>
                <th className="py-3 px-4 border-b text-gray-700 max-sm:hidden">
                  Date
                </th>
                <th className="py-3 px-4 border-b text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {jobsApplied.map((job, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50 transition duration-150"
                >
                  <td className="py-3 px-4 flex items-center gap-2 border-b">
                    <img className="w-8 h-8 rounded" src={job.logo} alt="" />
                    {job.company}
                  </td>
                  <td className="py-3 px-4 border-b">{job.title}</td>
                  <td className="py-3 px-4 border-b max-sm:hidden">
                    {job.location}
                  </td>
                  <td className="py-3 px-4 border-b max-sm:hidden">
                    {moment(job.date).format("ll")}
                  </td>
                  <td className="py-3 px-4 border-b">
                    <span
                      className={` ${
                        job.status === "Accepted"
                          ? "bg-green-100"
                          : job.status === "Rejected"
                          ? "bg-red-100"
                          : "bg-blue-100"
                      } px-4 py-1.5 rounded`}
                    >
                      {job.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Application;
