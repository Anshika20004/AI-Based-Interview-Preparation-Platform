// frontend/src/pages/Profile.jsx
import { useState } from "react";
import Navbar from "../components/Common/Navbar";
import Footer from "../components/Common/Footer";
import api from "../services/api"; // axios instance (api.js)

export default function Profile() {
  const [resumeFile, setResumeFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [resumeUrl, setResumeUrl] = useState(null);

  const user = {
    name: "Anjali",
    email: "anjali@example.com",
    role: "Frontend Developer",
    experience: "Fresher",
    targetRole: "React Developer",
    skills: ["React", "JavaScript", "HTML", "CSS"],
  };

  const handleResumeChange = (e) => {
    setResumeFile(e.target.files[0] || null);
  };

  const handleResumeUpload = async (e) => {
    e.preventDefault();
    if (!resumeFile) {
      alert("Please select a resume file first");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resumeFile);

    try {
      setUploading(true);
      // yahan wo backend route use hoga jo already bana hai (/user/resume ya jo bhi tumne rakha)
      const res = await api.post("/user/resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResumeUrl(res.data.resumeUrl);
      alert("Resume upload ho gaya!");
    } catch (err) {
      alert(err.response?.data?.message || "Resume upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-[70vh] bg-slate-950 text-white">
        <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
          {/* Profile card */}
          <section className="rounded-3xl bg-slate-900 border border-slate-800 px-6 py-6 flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-indigo-600 flex items-center justify-center text-xl font-semibold">
              {user.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-semibold">{user.name}</h1>
              <p className="text-sm text-slate-300">{user.email}</p>
              <p className="text-xs text-slate-400 mt-1">
                {user.role} • {user.experience}
              </p>
            </div>
          </section>

          {/* Role + skills */}
          <section className="rounded-3xl bg-slate-900 border border-slate-800 px-6 py-5 space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-100">
                Target role
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                {user.targetRole}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-100">
                Key skills
              </h2>
              <div className="flex flex-wrap gap-2 mt-2">
                {user.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-slate-800 text-xs text-slate-200 border border-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Resume upload */}
          <section className="rounded-3xl bg-slate-900 border border-slate-800 px-6 py-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-100">Resume</h2>
            <p className="text-xs text-slate-400">
              Upload your latest resume (PDF or DOC) for AI‑based analysis.
            </p>

            <form
              onSubmit={handleResumeUpload}
              className="mt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3"
            >
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeChange}
                className="block w-full text-xs text-slate-300
                           file:mr-3 file:py-2 file:px-3
                           file:rounded-lg file:border-0
                           file:text-xs file:font-semibold
                           file:bg-indigo-600 file:text-white
                           hover:file:bg-indigo-500"
              />
              <button
                type="submit"
                disabled={uploading}
                className="px-4 py-2 rounded-lg bg-slate-800 text-xs font-semibold hover:bg-slate-700 disabled:opacity-60"
              >
                {uploading ? "Uploading..." : "Upload resume"}
              </button>
            </form>

            {resumeUrl && (
              <p className="text-xs text-emerald-400 mt-1">
                Current resume:{" "}
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  View file
                </a>
              </p>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
