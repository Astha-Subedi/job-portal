import { createContext, use, useState, useEffect } from "react";
import { jobsData } from "../assets/assets";

export const AppContext = createContext();
export const AppContextProvider = (Props) => {
  const [searchFilter, setSearchFilter] = useState({ title: "", location: "" });
  const [isSearch, setIsSearch] = useState(false);
  const [jobs, setJobs] = useState([]);
 const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);
  // function to fetch data
  const fetchJobs = async () => {
    setJobs(jobsData);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const value = {
    setSearchFilter,
    searchFilter,
    isSearch,
    setIsSearch,
    jobs,
    setJobs,
    showRecruiterLogin,
    setShowRecruiterLogin,
  };

  return (
    <AppContext.Provider value={value}>{Props.children}</AppContext.Provider>
  );
};
