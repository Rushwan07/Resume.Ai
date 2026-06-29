import { useEffect, useState } from "react";
import LoadingGif from "../assets/Loading.gif";

// Ai Imports
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.REACT_APP_GEMINI_API_KEY,
});

const ResumeAnalysis = ({ extractTextFromPDF }) => {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  useEffect(() => {
    console.log("Analyze Resume Called");

    const analyzeResume = async () => {
      if (!extractTextFromPDF?.trim()) return;

      setLoading(true);

      const prompt = `
You are an expert ATS Resume Reviewer and Career Coach.

Analyze the following resume carefully.

Evaluate:
- ATS compatibility
- Grammar and spelling
- Resume formatting
- Readability
- Professional summary
- Work experience
- Projects
- Technical skills
- Education
- Missing keywords

Return ONLY one valid JSON object.

JSON Format:

{
  "atsScore": 0,
  "grammarScore": 0,
  "keywordMatch": 0,
  "formattingScore": 0,
  "readabilityScore": 0,

  "strengths": [],

  "weaknesses": [],

  "grammarMistakes": [
    {
      "incorrect": "",
      "correct": "",
      "reason": ""
    }
  ],

  "missingKeywords": [],

  "recommendations": [],

  "summary": ""
}

Rules:
- Scores must be realistic between 0 and 100.
- Only mention actual grammar mistakes.
- Do not invent experience or skills.
- Missing keywords should be relevant to the resume.
- Recommendations should be practical and specific.
- Summary should be 3-5 sentences.
- Do not return markdown.
- Do not return \`\`\`json.
- Return ONLY the JSON object.

Resume:

${extractTextFromPDF}
`;

      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          },
        });

        const jsonString = response.text;
        const result = JSON.parse(jsonString);

        console.log(result);
        setAnalysis(result);
      } catch (error) {
        console.error(error);

        if (error.status === 429) {
          alert(
            "⚠️ Gemini API quota has been exceeded. Please try again later",
          );
        } else {
          alert("Something went wrong. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    analyzeResume();
  }, [extractTextFromPDF]);
  // console.log("Analysis Result:", analysis);
  return loading ? (
    <div className="flex justify-center items-center p-5 bg-[#F8FAFC]">
      <div className="loader w-[200px] text-center">
        <img src={LoadingGif} alt="Loading" />
        <small className="text-lg font-semibold tracking-widest">
          Analysing...
        </small>
      </div>
    </div>
  ) : (
    <section className="bg-[#F8FAFC] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-[#0B1F3A]">
            Resume Analysis Report
          </h2>
          <p className="text-[#2B2F36] mt-3 text-lg">
            Detailed AI insights to improve your chances of getting hired.
          </p>
        </div>

        {/* Main Score Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1F3A] via-[#1F3B5C] to-[#294E75] p-6 md:p-10 shadow-2xl">
          {/* Background Blur */}
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Left */}
            <div className="text-center lg:text-left flex-1">
              <span className="bg-green-500/20 text-green-300 px-4 py-1 rounded-full text-sm font-semibold">
                AI Resume Analysis
              </span>

              <h2 className="mt-6 text-3xl md:text-5xl font-bold text-white">
                ATS Resume Score
              </h2>

              <div className="mt-6 flex items-end justify-center lg:justify-start gap-3">
                <span className="text-7xl md:text-8xl font-black text-white">
                  {analysis?.atsScore}
                </span>

                <span className="text-3xl text-[#A7B1BE] mb-2">/100</span>
              </div>

              <p className="mt-4 text-[#D9E2EC] text-lg max-w-lg">
                Your resume is ATS-friendly, but there are still opportunities
                to improve keyword relevance, formatting, and overall
                readability.
              </p>
            </div>

            {/* Right */}
            <div className="flex flex-col items-center">
              <div className="relative h-52 w-52">
                <div className="absolute inset-0 rounded-full border-[14px] border-white/20"></div>

                <div className="absolute inset-0 rounded-full border-[14px] border-green-400 border-t-transparent rotate-45"></div>

                <div className="absolute inset-6 rounded-full bg-[#0B1F3A] flex flex-col items-center justify-center shadow-inner">
                  <span className="text-5xl font-bold text-white">
                    {analysis?.atsScore}%
                  </span>

                  <span className="text-green-300 text-sm mt-2">ATS Score</span>
                </div>
              </div>

              <div className="mt-6 px-5 py-2 rounded-full bg-green-500/20 text-green-300 font-semibold">
                Excellent Resume
              </div>
            </div>
          </div>
        </div>

        {/* Score Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 mt-5">
          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-gray-500">Grammar</p>
            <h3 className="text-5xl font-bold text-blue-500 mt-2">
              {analysis?.grammarScore}
            </h3>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-gray-500">Keyword Match</p>
            <h3 className="text-5xl font-bold text-purple-500 mt-2">
              {analysis?.keywordMatch}%
            </h3>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-gray-500">Formatting</p>
            <h3 className="text-5xl font-bold text-orange-500 mt-2">
              {analysis?.formattingScore}
            </h3>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <p className="text-gray-500">Readability</p>
            <h3 className="text-5xl font-bold text-green-500 mt-2">
              {analysis?.readabilityScore}
            </h3>
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-green-600 mb-6">
              ✅ Strengths
            </h3>

            <div className="space-y-4">
              {analysis?.strengths.map((strength, index) => (
                <div className="bg-green-50 p-4 rounded-xl">{strength}</div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-red-600 mb-6">
              ❌ Areas for Improvement
            </h3>

            <div className="space-y-4">
              {analysis?.weaknesses.map((weakness, index) => (
                <div key={index} className="bg-red-50 p-4 rounded-xl">
                  {weakness}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Grammar Issues */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 mb-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-xl bg-red-100 flex items-center justify-center text-2xl">
              ✍️
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#0B1F3A]">
                Grammar & Writing Suggestions
              </h3>

              <p className="text-gray-500 mt-1">
                Improve grammar, wording, and readability.
              </p>
            </div>
          </div>

          {analysis?.grammarMistakes?.length > 0 ? (
            <div className="space-y-6">
              {analysis.grammarMistakes.map((grammar, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200 overflow-hidden shadow-md hover:shadow-xl transition"
                >
                  {/* Header */}
                  <div className="bg-[#0B1F3A] px-6 py-4 text-white font-semibold">
                    Suggestion #{index + 1}
                  </div>

                  <div className="p-6 space-y-5">
                    {/* Incorrect */}
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                      <p className="text-red-600 font-semibold mb-2">
                        ❌ Incorrect
                      </p>

                      <p className="text-gray-700">{grammar.incorrect}</p>
                    </div>

                    {/* Correct */}
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                      <p className="text-green-700 font-semibold mb-2">
                        ✅ Suggested
                      </p>

                      <p className="text-gray-700">{grammar.correct}</p>
                    </div>

                    {/* Reason */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                      <p className="text-yellow-700 font-semibold mb-2">
                        💡 Reason
                      </p>

                      <p className="text-gray-700">{grammar.reason}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
              <div className="text-6xl mb-4">✅</div>

              <h4 className="text-2xl font-bold text-green-700">
                Excellent Writing!
              </h4>

              <p className="text-gray-600 mt-3 max-w-xl mx-auto">
                We couldn't find any significant grammar or spelling mistakes in
                your resume. Your writing is clear and professional.
              </p>
            </div>
          )}
        </div>

        {/* Missing Keywords */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-10">
          <h3 className="text-3xl font-bold text-[#0B1F3A] mb-6">
            🔍 Missing Keywords
          </h3>

          <div className="flex flex-wrap gap-4">
            {analysis?.missingKeywords?.map((item, ind) => (
              <span
                key={ind}
                className="px-5 py-3 bg-red-100 text-red-600 rounded-full font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white rounded-3xl p-8 shadow-lg">
          <h3 className="text-3xl font-bold text-[#0B1F3A] mb-8">
            🤖 AI Recommendations
          </h3>

          <div className="space-y-5">
            {analysis?.recommendations?.map((recoment) => (
              <div className="bg-[#F8FAFC] p-5 rounded-xl">{recoment}</div>
            ))}
          </div>
        </div>

        {/* AI Summary */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mt-5">
          <h3 className="text-3xl font-bold text-[#0B1F3A] mb-8">Summary</h3>

          <p className="text-lg font-semibold">{analysis?.summary}</p>
        </div>
      </div>
    </section>
  );
};

export default ResumeAnalysis;
