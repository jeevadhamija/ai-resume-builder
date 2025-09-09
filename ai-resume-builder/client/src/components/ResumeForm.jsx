import { useState } from "react";
import axios from "axios";

const ResumeForm = ({ token }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    experience: "",
    education: "",
  });

  const [resume, setResume] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai/generate",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setResume(res.data.resume);
    } catch (err) {
      console.error(err);
      setResume("Error: Could not generate resume");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        AI Resume Builder
      </h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
        <textarea
          name="skills"
          placeholder="Skills"
          value={formData.skills}
          onChange={handleChange}
          className="textarea textarea-bordered w-full"
        />
        <textarea
          name="experience"
          placeholder="Experience"
          value={formData.experience}
          onChange={handleChange}
          className="textarea textarea-bordered w-full"
        />
        <textarea
          name="education"
          placeholder="Education"
          value={formData.education}
          onChange={handleChange}
          className="textarea textarea-bordered w-full"
        />
        <button
          type="submit"
          className="btn btn-primary w-full hover:bg-blue-700 transition"
        >
          Generate Resume
        </button>
      </form>
      {resume && (
        <div className="mt-6 w-full max-w-lg bg-white p-4 rounded shadow-md whitespace-pre-wrap">
          <h2 className="text-xl font-semibold mb-2">Generated Resume:</h2>
          <pre>{resume}</pre>
        </div>
      )}
    </div>
  );
};

export default ResumeForm;
