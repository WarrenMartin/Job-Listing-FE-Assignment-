import { BrowserRouter, Routes, Route } from "react-router-dom";
import JobList from "./pages/JobList";
import JobDetails from "./pages/JobDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<JobList />} />
        <Route path="/job/:jobId" element={<JobDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
