import OpenAI from "openai";
import Resume from "../models/Resume.js";
let openai = null;

// ✅ Only initialize if API key exists

openai = new OpenAI({
  apiKey:
    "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",
});
console.log("OpenAI initialized:", openai);
export const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find().sort({ createdAt: -1 });
    res.json(resumes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "failed to fetch resumes" });
  }
};
export const generateResume = async (req, res) => {
  const { name, email, phone, skills, experience, education } = req.body;

  // ⚡ Mock mode if no API key
  if (!openai) {
    return res.json({
      resume: `Sample Resume (Mock Mode)
-------------------------
Name: ${name}
Email: ${email}
Phone: ${phone}

Summary:
MERN developer with 2 years of experience building scalable web apps.

Skills:
${skills}

Experience:
${experience}

Education:
${education}
`,
    });
  }

  try {
    const prompt = `Create a professional, ATS-friendly resume with the following details:

Name: ${name}
Email: ${email}
Phone: ${phone}
Skills: ${skills}
Experience: ${experience}
Education: ${education}

Make sure the resume is well-structured with clear sections (Summary, Skills, Experience, Education, Contact). Use professional formatting but only text (no fancy styling).`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const aiText = response.choices[0].message.content;
    const newResume = await new Resume.create({
      user: req.user._id,
      name,
      email,
      phone,
      skills,
      experience,
      education,
      aiOutput: aiText,
    });
    await newResume.save();
    res.json({ resume: aiText });
  } catch (error) {
    console.error("AI error:", error.message);

    res.json({
      resume: `Sample Resume (Fallback Mode)
-------------------------
Name: ${name}
Email: ${email}
Phone: ${phone}

Summary:
Full-stack MERN developer passionate about AI-driven applications.

Skills:
${skills}

Experience:
${experience}

Education:
${education}
`,
    });
  }
};
