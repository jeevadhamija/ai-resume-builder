import { useState, useEffect } from "react";
import axios from "axios";

const ResumeHistory = ({ token }) => {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/history", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setResumes(response.data);
      } catch (error) {
        console.error("Error fetching resumes:", error);
      }
    };
    fetchResumes();
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-6 text-blue-600">Resume History</h2>
      {resumes.length === 0 ? (
        <p className="text-gray-600">No resumes found.</p>
      ) : (
        <div className="w-full max-w-2xl space-y-4">
          {resumes.map((resume) => (
            <div key={resume._id} className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg">{resume.name}</h3>
              <p className="text-sm text-gray-500">
                {new Date(resume.createdAt).toLocaleString()}
              </p>
              <pre className="mt-2 whitespace-pre-wrap">{resume.aiOutput}</pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResumeHistory;
