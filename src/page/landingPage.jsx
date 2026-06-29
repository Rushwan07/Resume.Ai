import Logo from "../assets/Logo-1.png";
import { motion } from "motion/react";
import ResumeAnalysis from "../component/resumeAnalysis";
import pdfToText from "react-pdftotext";
import { useEffect, useState } from "react";

const LandingPage = () => {
  const [file, setFile] = useState(null);
  const [extractedText, setExtractedText] = useState("");
  const [flag, setFlag] = useState(false);

  useEffect(() => {
    const extractTextFromPDF = async () => {
      if (file && file.type === "application/pdf") {
        try {
          const text = await pdfToText(file);
          // console.log("Extracted Text:", text);
          setExtractedText(text);
        } catch (error) {
          console.error("Error extracting text from PDF:", error);
        }
      }
    };

    extractTextFromPDF();
  }, [file]);

  const createPromt = async () => {
    if (!file) {
      alert("Please upload a resume first.");
      return;
    }

    setFlag(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 lg:px-16 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-3">
          <img
            src={Logo}
            alt="Resume AI"
            className="w-12 h-12 rounded-full object-cover"
          />
          <h1 className="text-2xl font-bold text-[#0B1F3A]">Resume.AI</h1>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-20 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }} // start hidden & slightly down
          animate={{ opacity: 1, y: 0 }} // fade in & slide up
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-[#E6E9EF] text-[#1F3B5C] px-4 py-2 rounded-full text-sm font-semibold mb-6"
        >
          AI-Powered Resume Analyzer
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }} // start hidden & slightly down
          animate={{ opacity: 1, y: 0 }} // fade in & slide up
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl lg:text-6xl font-bold text-[#0B1F3A] max-w-5xl leading-tight"
        >
          Get More Interviews With an ATS-Optimized Resume
        </motion.h1>

        <motion.p
          id="scrollid"
          initial={{ opacity: 0, y: 20 }} // start hidden & slightly down
          animate={{ opacity: 1, y: 0 }} // fade in & slide up
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-[#2B2F36] text-lg lg:text-xl max-w-3xl mt-6 "
        >
          Upload your resume and receive an instant ATS score, keyword analysis,
          formatting feedback, and AI-powered recommendations to improve your
          chances of getting hired.
        </motion.p>

        {/* Upload Box */}
        <div className="w-full max-w-3xl mt-12">
          <div className="bg-white border-2 border-dashed border-[#A7B1BE] rounded-3xl p-12 shadow-lg hover:border-[#1F3B5C] transition">
            <div className="text-6xl mb-4">📄</div>

            <h3 className="text-2xl font-semibold text-[#0B1F3A]">
              Upload Your Resume
            </h3>

            <p className="text-[#2B2F36] mt-3">
              Drag & drop your PDF or DOCX file here
            </p>

            <div className="flex flex-wrap justify-center items-center gap-4 mt-5">
              <div className="flex flex-col items-center gap-4 mt-5">
                <label
                  htmlFor="resume-upload"
                  className="
      cursor-pointer
      bg-[#0B1F3A]
      hover:bg-[#1F3B5C]
      text-white
      px-8
      py-4
      rounded-xl
      font-semibold
      transition-all
      duration-300
      shadow-lg
      hover:shadow-xl
    "
                >
                  {file ? (
                    <span className="ml-2 text-sm text-green-400">
                      {file.name}
                    </span>
                  ) : (
                    "📄 Upload Resume"
                  )}
                </label>

                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => {
                    setFile(e.target.files[0]);
                    setFlag(false);
                  }}
                />
              </div>
              <button
                className="mt-4 bg-[#0B1F3A] text-white px-8
      py-4 rounded-xl font-semibold hover:bg-[#1F3B5C] transition"
                disabled={flag}
                onClick={createPromt}
              >
                Analyze
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Analysis Data */}

      {flag && <ResumeAnalysis extractTextFromPDF={extractedText} />}

      {/* Resume Analysis Data Section End */}

      {/* Features */}
      <section className="px-6 lg:px-16 py-20 bg-white">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-[#0B1F3A]">
            Everything You Need
          </h2>

          <p className="text-[#2B2F36] mt-3">
            Improve your resume with detailed AI insights.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-[#F8FAFC] p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-[#0B1F3A]">ATS Score</h3>
            <p className="text-[#2B2F36] mt-3">
              See how well your resume performs against ATS systems.
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-[#0B1F3A]">
              Keyword Analysis
            </h3>
            <p className="text-[#2B2F36] mt-3">
              Identify missing keywords recruiters are searching for.
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
            <div className="text-4xl mb-4">💡</div>
            <h3 className="text-xl font-semibold text-[#0B1F3A]">
              AI Suggestions
            </h3>
            <p className="text-[#2B2F36] mt-3">
              Get personalized recommendations to improve your resume.
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-xl font-semibold text-[#0B1F3A]">
              Format Review
            </h3>
            <p className="text-[#2B2F36] mt-3">
              Detect formatting issues that could hurt ATS performance.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0B1F3A] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white">
            Ready to Improve Your Resume?
          </h2>

          <p className="text-[#A7B1BE] mt-4 text-lg">
            Analyze your resume in seconds and discover how to stand out from
            other applicants.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("scrollid")
                .scrollIntoView({ behavior: "smooth" })
            }
            className="mt-8 bg-white text-[#0B1F3A] px-8 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Analyze Resume Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-6 text-center border-t">
        <p className="text-[#2B2F36]">© 2026 Resume.AI. All Rights Reserved.</p>
        <p className="font-bold text-[#2B2F36]">Rushwan Syed</p>
      </footer>
    </div>
  );
};

export default LandingPage;
