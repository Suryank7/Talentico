// import { useState, useEffect } from "react";
// import constants, { buildPresenceChecklist, METRIC_CONFIG, } from "../constants";
// import * as pdfjsLib from "pdfjs-dist";
// import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min?url";

// function App() {
//     const [aiReady, setAiReady] = useState(false);
//     const [isLoading, setIsLoading] = useState(false);
//     const [UploadedFile, setUploadedFile] = useState(null);
//     const [analysis, setAnalysis] = useState(null);
//     const [resumeText, setResumeText] = useState(null);
//     const [presenceCheckList, setPresenceCheckList] = useState([]);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             if (window.puter?.ai?.chat) {
//                 setAiReady(true);
//                 clearInterval(interval);
//             }
//         }, 300);
//         return () => clearInterval(interval);
//     }, []);

//     const extractPDFText = async (file) => {
//         const arrayBuffer = await file.arrayBuffer();
//         const pdf = await pdfjsLib.getDocument({
//             data:
//                 arrayBuffer
//         }).promise;
//         const texts = await Promise.all(
//             Array.from({ length: pdf.numPages }, (_, i) =>
//                 pdf.getPage(i + 1).then((page) => page.getTextContent().then((tc) => tc.items.map((i) => i.str).join(" ")))
//             )
//         );
//         return texts.join("\n").trim();
//     };

//     const parseJSONResponse = (reply) => {
//         try {
//             const match = reply.match(/\{[\s\S]*\}/);
//             const parsed = match ? JSON.parse(match[0]) : {};
//             if (!parsed.overallScore && !parsed.error) {
//                 throw new Error("Invalid AI response");
//             }
//             return parsed;
//         } catch (err) {
//             throw new Error(`Failed to parse AI response:${err.message}`)
//         }
//     };

//     const analyzeResume = async (text) => {
//         const PROMPT = constants.ANALYZE_RESUME_PROMPT.replace(
//             "{{DOCUMENT_TEXT}}",
//         text
//         );
//     const response = await window.puter.ai.chat(
//         [
//             { role: "system", content: "You are an expert resume reviewer..." },
//             { role: "user", content: PROMPT  },
//         ],
//         {
//             model: "gpt-4o",
//         }
        
//         );
//         const result = parseJSONResponse(
//         typeof response === "string"
//           ? response
//             : response.message?.content || ""
//     );
//         if (result.error) throw new Error(result.error);
//         return result;
//     };
    
//     const handleFileUpload = async (e) => {
//         const file = e.target.files[0];
//         if (!file || file.type !== "application/pdf") {
//             return alert("Please upload a valid PDF file.");
//         }
//         setUploadedFile(file);
//         setIsLoading(true);
//         setAnalysis(null);
//         setResumeText("");
//         setPresenceCheckList([]);

//         try {
//             const text = await extractPDFText(file);
//             setResumeText(text);
//             setPresenceCheckList(buildPresenceChecklist(text));
//             setAnalysis(await analyzeResume(text));
//         }
//         catch (err) {
//             alert(`Error analyzing resume: ${err.message}`);
//             reset();

//         }
//         finally {
//             setIsLoading(false);
//         }

//     };

//     const reset = () => {
//         setUploadedFile(null);
//         setAnalysis(null);
//         setResumeText("");
//         setPresenceCheckList([]);
//     };

//   return (
//     <div className="min-h-screen bg-main-gradient p-4 sm:p-6 lg:p-8 flex items-center justify-center">
//       <div className="max-w-5xl mx-auto w-full">
//         <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light bg-gradient-to-r from-cyan-300 via-teal-200 to-sky-300 bg-clip-text text-transparent mb-2">
//           Resume Analyzer
//         </h1>
//         <p className="text-slate-300 text-sm sm:text-base">
//           Upload your PDF resume and get instant AI feedback
//         </p>
//       </div>

//       {!UploadedFile && (
//         <div className="upload-area">
//           <div className="upload-zone">
//             <h3 className="text-4xl sm:text-2xl text-slate-200 mb-2">
//               Upload Your Resume
//             </h3>
//             <p className="text-slate-400 mb-4 sm:mb-6 text-sm sm:text-base">
//               PF files only Get instant analysis and feedback
//             </p>
//             <input
//               type="file"
//               accept=".pdf"
//               onChange={handleFileUpload}
//               disabled={!aiReady || isLoading}
//               className="hidden"
//               id="file-upload"
//             />
//             <label
//               htmlFor="file-upload"
//               className={`inline-block btn-primary ${
//                 !aiReady ? "opacity-50 cursor-not-allowed" : ""
//               }`}
//             >
//               Choose PDF File
//             </label>
//           </div>
//         </div>
//       )}
//       {isLoading && (
//         <div className="p-6 sm:p08 max-w-md  mx-auto">
//           <div className="text-center">
//             <div className="loading-spinner"></div>
//             <h3 className="loading-lg sm:text-xl text-slate-200 mb-2">
//               Analyzing Your Resume
//             </h3>
//             <p className="text-slate-400 text-sm sm:text-base">
//               Please wait while AI reviews your resume...
//             </p>
//           </div>
//         </div>
//       )}

//       {/* {analysis &&  UploadedFile(
//               <div className="space-y-6 p-4 sm:px-8 lg:px-16">
//                   <div className="file-info-card"></div>
//                   <div className="flex flex-col sm:flex-row justify-between items-start sm:center gap-4">
//                       <div className="flex items-center gap-4">
//                           <div className="icon-container-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30">
//                               <span className="text-3xl">📄</span>
//                           </div>
//                       </div>
//                       <h3 className="text-xl font-bold text-green-500 mb-1">
//                           Analysis Complete
//                       </h3>
//                       <p className="text-slate-300 text-sm break-all">
//                           {UploadedFile.name}
//                       </p>
//                   </div>
//               </div>
//               <div className="flex gap-3">
//                     <button onClick={reset}
//                       className="btn-secondary">
//                           New Analysis
//                       </button>
//                       </div>
//               </div>
//       </div>
          
//           }} */}

//       {analysis && UploadedFile && (
//         <div className="space-y-6 p-4 sm:px-8 lg:px-16">
//           <div className="file-info-card">
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:center gap-4">
//               <div className="flex items-center gap-4">
//                 <div className="icon-container-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30">
//                   <span className="text-3xl">📄</span>
//                 </div>
//               </div>

//               <h3 className="text-xl font-bold text-green-500 mb-1">
//                 Analysis Complete
//               </h3>

//               <p className="text-slate-300 text-sm break-all">
//                 {UploadedFile.name}
//               </p>
//             </div>

//             <div className="flex gap-3">
//               <button onClick={reset} className="btn-secondary">
//                 New Analysis
//               </button>
//             </div>
//           </div>

//           <div className="score-card">
//             <div className="text-center mb-6">
//               <div className="flex items-center justify-content-center gap-2 mb-3">
//                 <span className="text-2xl">🏆</span>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-white">
//                   Overall Score
//                 </h2>
//               </div>
//               <div className="relative">
//                 <p className="text-6xl sm:text-8xl font-extrabold text-cyan-400 drop-show-lg">
//                   {analysis.overallScore || "7"}
//                 </p>
//               </div>
//               <div
//                 className={`inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-full ${
//                   parseInt(analysis.overallScore) >= 8
//                     ? "score-status-excellent"
//                     : parseInt(analysis.overallScore) >= 6
//                     ? "score-status-good"
//                     : "score-status-improvement"
//                 }`}
//               >
//                 <span className="text-lg">
//                   {parseInt(analysis.overallScore) >= 8
//                     ? "🌟"
//                     : parseInt(analysis.overallScore) >= 6
//                     ? "⭐"
//                     : "📈"}
//                 </span>
//                 <span className="font-semibold text-lg">
//                   {parseInt(analysis.overallScore) >= 8
//                     ? "Excellent"
//                     : parseInt(analysis.overallScore) >= 6
//                     ? "Good"
//                     : "Needs Improvement"}
//                 </span>
//               </div>
//             </div>
//             <div className="progress-bar">
//               <div
//                 className={`h-full rounded-full transition-all duration-1000 ease-out shadow-sm ${
//                   parseInt(analysis.overallScore) >= 8
//                     ? "progress-excellent"
//                     : parseInt(analysis.overallScore) >= 6
//                     ? "progress-good"
//                     : "progress-improvement"
//                 }`}
//                 style={{
//                   width: `${(parseInt(analysis.overallScore) / 10) * 100}%`,
//                 }}
//               ></div>
//             </div>

//             <p className="text-slate-400 text-sm mt-3 text-center ont-medium">
//               Score based on content quality, formatting, and keyword usage
//             </p>
//           </div>
//           <div className="grid sm:grid-cols-2 gap-4">
//             <div className="feature-card-green group">
//               <div className="bg-green-500/20 icon-container-lg mx-auto nb-3 group-hover:bg-green-400/30 transition-colors">
//                 <span className="text-green-300 text-xl">✔️</span>
//               </div>
//               <h4 className="text-green-300 text-sm font-semibold uppercase tracking-wide mb-3">
//                 Top Strengths
//                           </h4>
//                           <div className="space-y-2 text-left">
//                               {analysis.strengths.slice(0, 3).map((strength, index) => (
//                                   <div key={index}
//                                       className="list-item-green">
//                                       <span className="text-green-400 text-sm mt-0,5">•</span>
//                                       <span className="text-slate-200 text-sm font-medium loading-relaxed">{strength}</span>
                              
//                                   </div>
//                               ))}
//                           </div>
//                       </div>
//                        <div className="feature-card-orange group">
//               <div className="bg-orange-500/20 icon-container-lg mx-auto nb-3 group-hover:bg-orange-400/30 transition-colors">
//                 <span className="text-orange-300 text-xl">✔️</span>
//               </div>
//               <h4 className="text-orange-300 text-sm font-semibold uppercase tracking-wide mb-3">
//                main Improvements
//                           </h4>
//                           <div className="space-y-2 text-left">
//                               {analysis.improvements.slice(0, 3).map((improvement, index) => (
//                                   <div key={index}
//                                       className="list-item-green">
//                                       <span className="text-orange-400 text-sm mt-0,5">•</span>
//                                       <span className="text-slate-200 text-sm font-medium loading-relaxed">{improvement}</span>
//                               ))}
//                           </div>
//             </div>
//                       </div>
//                       <div className="section-card group">
//                           <div className="flex items-center gap-3 mb-4">
//                               <div className="icon-container bg-purple-500/20">
//                                     <span className="text-purple-300 text-xl">📝</span>
//                               </div>
//                               <h4 className="text-xl font-bold text-white">
//                                   Executive Summary
//                               </h4>
//                           </div>
//                           <div className="summary-box">
//                               <p className="text-slate-200 text-sm sm:text-base leading-relaxed">{analysis.summary}</p>
//           </div>
//                       </div>

//                       <div className="section-card group">
//                           <div className="flex items-center gap-3 mb-6">
//                               <div className="icon=container bg-cyan-500/20">
//                                   <span className="text-cyan-300 text-lg">📊</span>
//                               </div>
//                               <h4 className="text-xl font-bold text-white">
//                                   perfomance Metrics
//                               </h4>
//                           </div>

//                           <div className="space-y-4">
//                               {METRIC - CONFIG.map((cfg, i) => {
//                                   const value = analysis.performanceMetrics?.[cfg.key] ?? cfg.defaultValue;
//                                   return (
//                                       <div key={i} className="group/item">
//                                           <div className="flex items-center justify-between mb-2 ">
//                                               <div className="flex items-center gap-2">
//                                                   <span className="text-lg">{cfg.icon}</span>
//                                                   <p className="text-slate-200 font-medium">{cfg.label}</p>
//                                               </div>
//                                               <span className="text-slate-300 font-bold">{value}/10</span>
//                                           </div>
//                                           <div className="progress-bar-small">
//                                               <div classname={`h-full bg-gradient-to-r ${cfg.colorClass}
//                                               rounded-full transition-all duration-1000 ease-out group-hover/item:shadow-lg ${cfg.shadowClass}`}
//                                                   style={{ width: `${(value / 10) * 100}%` }}></div>
//                                           </div>
//                                       </div>
//                                   );
//                               })}
//                           </div>
//                       </div>

//                       <div className="section-card group">
//                           <div className="icon-container bg-purple-500/20">
//                               <span className="text-lg text-purple-300">🔎</span>
//                           </div>
//                           <h2 className="text-xl font-bold text-purple-400">
//                               Resume Insights
//                           </h2>
//                       </div>
//                       <div className="grid gap-4">
//                           <div className="info-box-cyan group/item">
//                               <div className="flex items-center gap-3 mb-2">
//                                   <span className="text-lg text-cyan-400">🎯
//                                   </span>
//                                   <h3 className="text-cyan-300 font-semibold">
//                                       Action Items
//                                   </h3>
//                               </div>
//                               <div className="space-y-2">
//                                   {(
//                                       analysis.actionItems || [
//                                   "Optimize keyword placement for better ATS scoring",
//                                   "Enhance content with quantifiable achievements",
//                                   "Consider industry-specific terminology",
//                                   ]
//                                   ).map((item, index) => (
//                                       <div className="list-item-cyan" key={index}>
//                                           <span className="text-cyan-400">.</span>
//                                           <span>{item}</span>
//                                   ))}
//                               </div>
//                           </div>
//                               <div className="info-box-emerald group/item">
//                                   <div className="flex items-center gap-3 mb-2">
//                                       <span className="text-lg">💡</span>
//                                       <h3 className="text-emerald-300 font-semibold">Pro Tips</h3>
//                                   </div>
//                                   <div className="space-y-2">
//                                       {(
//                                           analysis.proTips || [
//                                               "Use action verbs to start bullet points",
//                                               "Keep descriptions concise and impactful",
//                                               "tailor keywords to specific job descriptions",
//                                           ]
//                                       ).map((tip, index) => (
//                                           <div key={index} className="list-item-emerald">
//                                               <span className="text-emerald-400">.</span>
//                                               <span>{tip}</span>
//                                           </div>
//                                       ))}
//                                   </div>
//                               </div>
//                           </div>
//                       </div>
                      
//                       <div className="section-card group">
//                       <div className="flex items-center gap-3 mb-6">
//                               <div className="icon-container bg-violet-500/20">
//                                   <span className="text-lg">🤖</span>
//                               </div>
//                               <h2 className="text-xl font-bold text-violet-400">
//                                   ATS optimization
//                               </h2>
//                           </div>
//                           <div className="info-box-violet mb-4">
//                               <div className="flex items-start gap-3 mb-3">
//                                   <div>
//                                       <h3 className="text-violet-300 font-semibold mb-2">
//                                           What is ATS?
//                                       </h3>
//                                       <p className="text-slate-200 text-sm leading-relaxed">text......</p>
//                                   </div>
//                               </div>
//                           </div>
//                           <div className="info-box-violet">
//                               <div className="flex items-center gap-3 mb-3">
//                                   <span className="text-violet-400 text-lg">🤖</span>
                             
//                               <h3 className="text-lg font-semibold text-violet-300">
//                                   ATS Compatibility Checklist
//                                   </h3>
//                               </div>
//                               <div className="space-y-2">
//                                   {(presenceCheckList || []).map((
//                                       item, index) => (
//                                       <div key={index}
//                                           className="flex items-start gap-2 text-slate-200">
//                                           <span className={`${item.present ? "text-emerald-400" : "text-red-400"}`}>
//                                               {item.present?"✅":"❌"}
//                                           </span>
//                                           <span>{item.label}</span>
//                                           </div>
                                      
//                                   ))}
//                           </div>
//                           </div>
//                       </div>

//                       <div className="section-card group">
//                            <div className="flex items-center gap-3 mb-6">
//                               <div className="icon-container bg-blue-500/20">
//                                   <span className="text-lg">🗝️</span>
//                               </div>
//                               <h2 className="text-xl font-bold text-blue-400">
//                                   Recommended Keywords
//                               </h2>
//                           </div>
//                           <div className="flex flex-wrap gap-3 mb-4">
//                               {analysis.keywords.map((k, i) => (
//                                   <span key={i} className="keyword-tag group/item">
//                                       {k}
//                                   </span>
//       ))}
//                           </div>
//                           <div className="info-box-blue">
//                               <p className="text-slate-300 text-sm leading-relaxed flex items-start gap-2">
//                                   <span className="text-lg mt-0.5">💡</span>
//                                   <span>Consider incorporating these keywords naturally into your resume to improve ATS compatibility and increase your chances of getting noticed by recruiters</span>
//                               </p>
//                           </div>
//                       </div>
//                       </div>
//       )}
//     </div>
//     //  </div>
//   );
// }

// export default App;





// import { useState, useEffect } from "react";
// import constants, { buildPresenceChecklist, METRIC_CONFIG } from "../constants";
// import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
// import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min?url";

// pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

// function ResumeAnalyzer() {
//   const [aiReady, setAiReady] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [UploadedFile, setUploadedFile] = useState(null);
//   const [analysis, setAnalysis] = useState(null);
//   const [resumeText, setResumeText] = useState("");
//   const [presenceCheckList, setPresenceCheckList] = useState([]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (window.puter?.ai?.chat) {
//         setAiReady(true);
//         clearInterval(interval);
//       }
//     }, 300);
//     return () => clearInterval(interval);
//   }, []);

//   const extractPDFText = async (file) => {
//     const arrayBuffer = await file.arrayBuffer();
//     const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
//     const texts = await Promise.all(
//       Array.from({ length: pdf.numPages }, (_, i) =>
//         pdf
//           .getPage(i + 1)
//           .then((page) =>
//             page
//               .getTextContent()
//               .then((tc) => tc.items.map((it) => it.str).join(" "))
//           )
//       )
//     );
//     return texts.join("\n").trim();
//   };

//   const parseJSONResponse = (reply) => {
//     try {
//       const match = reply?.match(/\{[\s\S]*\}/);
//       const parsed = match ? JSON.parse(match[0]) : {};
//       if (!parsed.overallScore && !parsed.error) {
//         throw new Error("Invalid AI response");
//       }
//       return parsed;
//     } catch (err) {
//       throw new Error(`Failed to parse AI response: ${err.message}`);
//     }
//   };

//   const analyzeResume = async (text) => {
//     const PROMPT = constants.ANALYZE_RESUME_PROMPT.replace(
//       "{{DOCUMENT_TEXT}}",
//       text
//     );

//     const response = await window.puter.ai.chat(
//       [
//         { role: "system", content: "You are an expert resume reviewer..." },
//         { role: "user", content: PROMPT },
//       ],
//       {
//         model: "gpt-4o",
//       }
//     );

//     const result = parseJSONResponse(
//       typeof response === "string" ? response : response.message?.content || ""
//     );

//     if (result.error) throw new Error(result.error);
//     return result;
//   };

//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file || file.type !== "application/pdf") {
//       return alert("Please upload a valid PDF file.");
//     }
//     setUploadedFile(file);
//     setIsLoading(true);
//     setAnalysis(null);
//     setResumeText("");
//     setPresenceCheckList([]);

//     try {
//       const text = await extractPDFText(file);
//       setResumeText(text);
//       setPresenceCheckList(buildPresenceChecklist(text));
//       setAnalysis(await analyzeResume(text));
//     } catch (err) {
//       alert(`Error analyzing resume: ${err.message}`);
//       reset();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const reset = () => {
//     setUploadedFile(null);
//     setAnalysis(null);
//     setResumeText("");
//     setPresenceCheckList([]);
//   };

//   return (
//     <div className="min-h-screen bg-main-gradient p-4 sm:p-6 lg:p-8 flex items-center justify-center">
//       <div className="max-w-5xl mx-auto w-full">
//         <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light bg-gradient-to-r from-cyan-300 via-teal-200 to-sky-300 bg-clip-text text-transparent mb-2">
//           Resume Analyzer
//         </h1>
//         <p className="text-slate-300 text-sm sm:text-base">
//           Upload your PDF resume and get instant AI feedback
//         </p>
//       </div>

//       {!UploadedFile && (
//         <div className="upload-area">
//           <div className="upload-zone">
//             <h3 className="text-4xl sm:text-2xl text-slate-200 mb-2">
//               Upload Your Resume
//             </h3>
//             <p className="text-slate-400 mb-4 sm:mb-6 text-sm sm:text-base">
//               PDF files only — get instant analysis and feedback
//             </p>
//             <input
//               type="file"
//               accept=".pdf"
//               onChange={handleFileUpload}
//               disabled={!aiReady || isLoading}
//               className="hidden"
//               id="file-upload"
//             />
//             <label
//               htmlFor="file-upload"
//               className={`inline-block btn-primary ${
//                 !aiReady ? "opacity-50 cursor-not-allowed" : ""
//               }`}
//             >
//               Choose PDF File
//             </label>
//           </div>
//         </div>
//       )}

//       {isLoading && (
//         <div className="p-6 sm:p-8 max-w-md mx-auto">
//           <div className="text-center">
//             <div className="loading-spinner"></div>
//             <h3 className="loading-lg sm:text-xl text-slate-200 mb-2">
//               Analyzing Your Resume
//             </h3>
//             <p className="text-slate-400 text-sm sm:text-base">
//               Please wait while AI reviews your resume...
//             </p>
//           </div>
//         </div>
//       )}

//       {analysis && UploadedFile && (
//         <div className="space-y-6 p-4 sm:px-8 lg:px-16">
//           <div className="file-info-card">
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//               <div className="flex items-center gap-4">
//                 <div className="icon-container-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30">
//                   <span className="text-3xl">📄</span>
//                 </div>
//               </div>

//               <h3 className="text-xl font-bold text-green-500 mb-1">
//                 Analysis Complete
//               </h3>

//               <p className="text-slate-300 text-sm break-all">
//                 {UploadedFile.name}
//               </p>
//             </div>

//             <div className="flex gap-3">
//               <button onClick={reset} className="btn-secondary">
//                 New Analysis
//               </button>
//             </div>
//           </div>

//           <div className="score-card">
//             <div className="text-center mb-6">
//               <div className="flex items-center justify-center gap-2 mb-3">
//                 <span className="text-2xl">🏆</span>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-white">
//                   Overall Score
//                 </h2>
//               </div>
//               <div className="relative">
//                 <p className="text-6xl sm:text-8xl font-extrabold text-cyan-400 drop-shadow-lg">
//                   {analysis.overallScore || "7"}
//                 </p>
//               </div>
//               <div
//                 className={`inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-full ${
//                   parseInt(analysis.overallScore) >= 8
//                     ? "score-status-excellent"
//                     : parseInt(analysis.overallScore) >= 6
//                     ? "score-status-good"
//                     : "score-status-improvement"
//                 }`}
//               >
//                 <span className="text-lg">
//                   {parseInt(analysis.overallScore) >= 8
//                     ? "🌟"
//                     : parseInt(analysis.overallScore) >= 6
//                     ? "⭐"
//                     : "📈"}
//                 </span>
//                 <span className="font-semibold text-lg">
//                   {parseInt(analysis.overallScore) >= 8
//                     ? "Excellent"
//                     : parseInt(analysis.overallScore) >= 6
//                     ? "Good"
//                     : "Needs Improvement"}
//                 </span>
//               </div>
//             </div>

//             <div className="progress-bar">
//               <div
//                 className={`h-full rounded-full transition-all duration-1000 ease-out shadow-sm ${
//                   parseInt(analysis.overallScore) >= 8
//                     ? "progress-excellent"
//                     : parseInt(analysis.overallScore) >= 6
//                     ? "progress-good"
//                     : "progress-improvement"
//                 }`}
//                 style={{
//                   width: `${
//                     (parseInt(analysis.overallScore || 0) / 10) * 100
//                   }%`,
//                 }}
//               ></div>
//             </div>

//             <p className="text-slate-400 text-sm mt-3 text-center font-medium">
//               Score based on content quality, formatting, and keyword usage
//             </p>
//           </div>

//           <div className="grid sm:grid-cols-2 gap-4">
//             <div className="feature-card-green group">
//               <div className="bg-green-500/20 icon-container-lg mx-auto mb-3 group-hover:bg-green-400/30 transition-colors">
//                 <span className="text-green-300 text-xl">✔️</span>
//               </div>
//               <h4 className="text-green-300 text-sm font-semibold uppercase tracking-wide mb-3">
//                 Top Strengths
//               </h4>
//               <div className="space-y-2 text-left">
//                 {(analysis.strengths || [])
//                   .slice(0, 3)
//                   .map((strength, index) => (
//                     <div key={index} className="list-item-green">
//                       <span className="text-green-400 text-sm mt-0.5">•</span>
//                       <span className="text-slate-200 text-sm font-medium leading-relaxed">
//                         {strength}
//                       </span>
//                     </div>
//                   ))}
//               </div>
//             </div>

//             <div className="feature-card-orange group">
//               <div className="bg-orange-500/20 icon-container-lg mx-auto mb-3 group-hover:bg-orange-400/30 transition-colors">
//                 <span className="text-orange-300 text-xl">✔️</span>
//               </div>
//               <h4 className="text-orange-300 text-sm font-semibold uppercase tracking-wide mb-3">
//                 Main Improvements
//               </h4>
//               <div className="space-y-2 text-left">
//                 {(analysis.improvements || [])
//                   .slice(0, 3)
//                   .map((improvement, index) => (
//                     <div key={index} className="list-item-green">
//                       <span className="text-orange-400 text-sm mt-0.5">•</span>
//                       <span className="text-slate-200 text-sm font-medium leading-relaxed">
//                         {improvement}
//                       </span>
//                     </div>
//                   ))}
//               </div>
//             </div>
//           </div>

//           <div className="section-card group">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="icon-container bg-purple-500/20">
//                 <span className="text-purple-300 text-xl">📝</span>
//               </div>
//               <h4 className="text-xl font-bold text-white">
//                 Executive Summary
//               </h4>
//             </div>
//             <div className="summary-box">
//               <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
//                 {analysis.summary}
//               </p>
//             </div>
//           </div>

//           <div className="section-card group">
//             <div className="flex items-center gap-3 mb-6">
//               <div className="icon-container bg-cyan-500/20">
//                 <span className="text-cyan-300 text-lg">📊</span>
//               </div>
//               <h4 className="text-xl font-bold text-white">
//                 Performance Metrics
//               </h4>
//             </div>

//             <div className="space-y-4">
//               {(METRIC_CONFIG || []).map((cfg, i) => {
//                 const value =
//                   analysis.performanceMetrics?.[cfg.key] ??
//                   cfg.defaultValue ??
//                   0;
//                 return (
//                   <div key={i} className="group/item">
//                     <div className="flex items-center justify-between mb-2">
//                       <div className="flex items-center gap-2">
//                         <span className="text-lg">{cfg.icon}</span>
//                         <p className="text-slate-200 font-medium">
//                           {cfg.label}
//                         </p>
//                       </div>
//                       <span className="text-slate-300 font-bold">
//                         {value}/10
//                       </span>
//                     </div>
//                     <div className="progress-bar-small">
//                       <div
//                         className={`h-full bg-gradient-to-r ${cfg.colorClass} rounded-full transition-all duration-1000 ease-out group-hover/item:shadow-lg ${cfg.shadowClass}`}
//                         style={{ width: `${(value / 10) * 100}%` }}
//                       ></div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="section-card group">
//             <div className="icon-container bg-purple-500/20">
//               <span className="text-lg text-purple-300">🔎</span>
//             </div>
//             <h2 className="text-xl font-bold text-purple-400">
//               Resume Insights
//             </h2>
//           </div>

//           <div className="grid gap-4">
//             <div className="info-box-cyan group/item">
//               <div className="flex items-center gap-3 mb-2">
//                 <span className="text-lg text-cyan-400">🎯</span>
//                 <h3 className="text-cyan-300 font-semibold">Action Items</h3>
//               </div>
//               <div className="space-y-2">
//                 {(
//                   analysis.actionItems || [
//                     "Optimize keyword placement for better ATS scoring",
//                     "Enhance content with quantifiable achievements",
//                     "Consider industry-specific terminology",
//                   ]
//                 ).map((item, index) => (
//                   <div className="list-item-cyan" key={index}>
//                     <span className="text-cyan-400">.</span>
//                     <span>{item}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="info-box-emerald group/item">
//               <div className="flex items-center gap-3 mb-2">
//                 <span className="text-lg">💡</span>
//                 <h3 className="text-emerald-300 font-semibold">Pro Tips</h3>
//               </div>
//               <div className="space-y-2">
//                 {(
//                   analysis.proTips || [
//                     "Use action verbs to start bullet points",
//                     "Keep descriptions concise and impactful",
//                     "Tailor keywords to specific job descriptions",
//                   ]
//                 ).map((tip, index) => (
//                   <div key={index} className="list-item-emerald">
//                     <span className="text-emerald-400">.</span>
//                     <span>{tip}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="section-card group">
//             <div className="flex items-center gap-3 mb-6">
//               <div className="icon-container bg-violet-500/20">
//                 <span className="text-lg">🤖</span>
//               </div>
//               <h2 className="text-xl font-bold text-violet-400">
//                 ATS optimization
//               </h2>
//             </div>

//             <div className="info-box-violet mb-4">
//               <div className="flex items-start gap-3 mb-3">
//                 <div>
//                   <h3 className="text-violet-300 font-semibold mb-2">
//                     What is ATS?
//                   </h3>
//                   <p className="text-slate-200 text-sm leading-relaxed">
//                     text......
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="info-box-violet">
//               <div className="flex items-center gap-3 mb-3">
//                 <span className="text-violet-400 text-lg">🤖</span>

//                 <h3 className="text-lg font-semibold text-violet-300">
//                   ATS Compatibility Checklist
//                 </h3>
//               </div>
//               <div className="space-y-2">
//                 {(presenceCheckList || []).map((item, index) => (
//                   <div
//                     key={index}
//                     className="flex items-start gap-2 text-slate-200"
//                   >
//                     <span
//                       className={`${
//                         item.present ? "text-emerald-400" : "text-red-400"
//                       }`}
//                     >
//                       {item.present ? "✅" : "❌"}
//                     </span>
//                     <span>{item.label}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="section-card group">
//             <div className="flex items-center gap-3 mb-6">
//               <div className="icon-container bg-blue-500/20">
//                 <span className="text-lg">🗝️</span>
//               </div>
//               <h2 className="text-xl font-bold text-blue-400">
//                 Recommended Keywords
//               </h2>
//             </div>

//             <div className="flex flex-wrap gap-3 mb-4">
//               {(analysis.keywords || []).map((k, i) => (
//                 <span key={i} className="keyword-tag group/item">
//                   {k}
//                 </span>
//               ))}
//             </div>

//             <div className="info-box-blue">
//               <p className="text-slate-300 text-sm leading-relaxed flex items-start gap-2">
//                 <span className="text-lg mt-0.5">💡</span>
//                 <span>
//                   Consider incorporating these keywords naturally into your
//                   resume to improve ATS compatibility and increase your chances
//                   of getting noticed by recruiters
//                 </span>
//               </p>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ResumeAnalyzer;


// ================= IMPORTS =================
// import { useState, useEffect } from "react";
// import constants, { buildPresenceChecklist, METRIC_CONFIG } from "../constants";

// // PDF.JS correct imports for Vite
// import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
// import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min?url";
// pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

// // ================= COMPONENT =================
// export default function ResumeAnalyzer() {
//   const [aiReady, setAiReady] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [UploadedFile, setUploadedFile] = useState(null);
//   const [analysis, setAnalysis] = useState(null);
//   const [resumeText, setResumeText] = useState("");
//   const [presenceCheckList, setPresenceCheckList] = useState([]);

//   // AI Ready Checker
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (window.puter?.ai?.chat) {
//         setAiReady(true);
//         clearInterval(interval);
//       }
//     }, 300);
//     return () => clearInterval(interval);
//   }, []);

//   // Extract PDF Text
//   const extractPDFText = async (file) => {
//     const arrayBuffer = await file.arrayBuffer();
//     const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
//     const texts = await Promise.all(
//       Array.from({ length: pdf.numPages }, (_, i) =>
//         pdf
//           .getPage(i + 1)
//           .then((page) =>
//             page
//               .getTextContent()
//               .then((tc) => tc.items.map((it) => it.str).join(" "))
//           )
//       )
//     );
//     return texts.join("\n").trim();
//   };

//   // Parse JSON from AI
//   const parseJSONResponse = (reply) => {
//     try {
//       const match = reply?.match(/\{[\s\S]*\}/);
//       const parsed = match ? JSON.parse(match[0]) : {};
//       if (!parsed.overallScore && !parsed.error) {
//         throw new Error("Invalid AI response");
//       }
//       return parsed;
//     } catch (err) {
//       throw new Error(`Failed to parse AI response: ${err.message}`);
//     }
//   };

//   // Analyze Resume
//   const analyzeResume = async (text) => {
//     const PROMPT = constants.ANALYZE_RESUME_PROMPT.replace(
//       "{{DOCUMENT_TEXT}}",
//       text
//     );

//     const response = await window.puter.ai.chat(
//       [
//         { role: "system", content: "You are an expert resume reviewer..." },
//         { role: "user", content: PROMPT },
//       ],
//       { model: "gpt-4o" }
//     );

//     const result = parseJSONResponse(
//       typeof response === "string" ? response : response.message?.content || ""
//     );

//     if (result.error) throw new Error(result.error);
//     return result;
//   };

//   // File Upload Handler
//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file || file.type !== "application/pdf") {
//       return alert("Please upload a valid PDF file.");
//     }

//     setUploadedFile(file);
//     setIsLoading(true);
//     setAnalysis(null);
//     setResumeText("");
//     setPresenceCheckList([]);

//     try {
//       const text = await extractPDFText(file);
//       setResumeText(text);
//       setPresenceCheckList(buildPresenceChecklist(text));
//       setAnalysis(await analyzeResume(text));
//     } catch (err) {
//       alert(`Error analyzing resume: ${err.message}`);
//       reset();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const reset = () => {
//     setUploadedFile(null);
//     setAnalysis(null);
//     setResumeText("");
//     setPresenceCheckList([]);
//   };

//   // ================= RENDER =================
//   return (
//     <div className="min-h-screen bg-main-gradient p-4 sm:p-6 lg:p-8 flex items-center justify-center">

//       {/* Header */}
//       <div className="max-w-5xl mx-auto w-full">
//         <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light bg-gradient-to-r from-cyan-300 via-teal-200 to-sky-300 bg-clip-text text-transparent mb-2">
//           Resume Analyzer
//         </h1>
//         <p className="text-slate-300 text-sm sm:text-base">
//           Upload your PDF resume and get instant AI feedback
//         </p>
//       </div>

//       {/* Upload Screen */}
//       {!UploadedFile && (
//         <div className="upload-area">
//           <div className="upload-zone">
//             <h3 className="text-4xl sm:text-2xl text-slate-200 mb-2">
//               Upload Your Resume
//             </h3>
//             <p className="text-slate-400 mb-4 sm:mb-6 text-sm sm:text-base">
//               PDF files only — get instant analysis and feedback
//             </p>

//             <input
//               type="file"
//               accept=".pdf"
//               onChange={handleFileUpload}
//               disabled={!aiReady || isLoading}
//               className="hidden"
//               id="file-upload"
//             />
//             <label
//               htmlFor="file-upload"
//               className={`inline-block btn-primary ${
//                 !aiReady ? "opacity-50 cursor-not-allowed" : ""
//               }`}
//             >
//               Choose PDF File
//             </label>
//           </div>
//         </div>
//       )}

//       {/* Loading */}
//       {isLoading && (
//         <div className="p-6 sm:p-8 max-w-md mx-auto">
//           <div className="text-center">
//             <div className="loading-spinner"></div>
//             <h3 className="loading-lg sm:text-xl text-slate-200 mb-2">
//               Analyzing Your Resume
//             </h3>
//             <p className="text-slate-400 text-sm sm:text-base">
//               Please wait while AI reviews your resume...
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Result */}
//       {analysis && UploadedFile && (
//         <div className="space-y-6 p-4 sm:px-8 lg:px-16">

//           {/* File Info */}
//           <div className="file-info-card">
//             <h3 className="text-xl font-bold text-green-500 mb-1">
//               Analysis Complete
//             </h3>
//             <p className="text-slate-300 text-sm">{UploadedFile.name}</p>

//             <div className="flex gap-3 mt-3">
//               <button onClick={reset} className="btn-secondary">
//                 New Analysis
//               </button>
//             </div>
//           </div>

//           {/* Score */}
//           <div className="score-card">
//             <div className="text-center mb-6">
//               <h2 className="text-2xl sm:text-3xl font-bold text-white">
//                 Overall Score
//               </h2>
//               <p className="text-6xl sm:text-8xl font-extrabold text-cyan-400">
//                 {analysis.overallScore}
//               </p>
//             </div>
//           </div>

//           {/* Strengths + Improvements */}
//           <div className="grid sm:grid-cols-2 gap-4">
//             <div className="feature-card-green">
//               <h4 className="text-green-300 text-sm font-semibold uppercase mb-3">
//                 Top Strengths
//               </h4>
//               {analysis.strengths?.slice(0, 3).map((s, i) => (
//                 <p key={i} className="text-slate-200 text-sm">✔️ {s}</p>
//               ))}
//             </div>

//             <div className="feature-card-orange">
//               <h4 className="text-orange-300 text-sm font-semibold uppercase mb-3">
//                 Main Improvements
//               </h4>
//               {analysis.improvements?.slice(0, 3).map((s, i) => (
//                 <p key={i} className="text-slate-200 text-sm">📌 {s}</p>
//               ))}
//             </div>
//           </div>

//           {/* Summary */}
//           <div className="section-card">
//             <h4 className="text-xl font-bold text-white mb-2">
//               Executive Summary
//             </h4>
//             <p className="text-slate-200 leading-relaxed">{analysis.summary}</p>
//           </div>

//           {/* Checklist */}
//           <div className="section-card">
//             <h2 className="text-xl font-bold text-purple-400 mb-3">
//               ATS Checklist
//             </h2>
//             {presenceCheckList.map((item, i) => (
//               <p key={i} className="text-slate-200 flex gap-2">
//                 <span>{item.present ? "✅" : "❌"}</span> {item.label}
//               </p>
//             ))}
//           </div>

//           {/* Keywords */}
//           <div className="section-card">
//             <h2 className="text-xl font-bold text-blue-400 mb-3">
//               Recommended Keywords
//             </h2>

//             <div className="flex flex-wrap gap-3">
//               {analysis.keywords?.map((k, i) => (
//                 <span key={i} className="keyword-tag">{k}</span>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // ================= END =================


import { useState, useEffect } from "react";
import constants, { buildPresenceChecklist, METRIC_CONFIG } from "../constants";

import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

function ResumeAnalyzer() {
  const [aiReady, setAiReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [UploadedFile, setUploadedFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [presenceCheckList, setPresenceCheckList] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.puter?.ai?.chat) {
        setAiReady(true);
        clearInterval(interval);
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  const extractPDFText = async (file) => {
    const buffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;

    const text = await Promise.all(
      Array.from({ length: pdf.numPages }, async (_, i) => {
        const page = await pdf.getPage(i + 1);
        const tc = await page.getTextContent();
        return tc.items.map((x) => x.str).join(" ");
      })
    );

    return text.join("\n").trim();
  };

  const parseJSONResponse = (reply) => {
    try {
      const match = reply.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : {};
      if (!parsed.overallScore && !parsed.error) {
        throw new Error("Invalid AI response");
      }
      return parsed;
    } catch (err) {
      throw new Error("Failed to parse AI response: " + err.message);
    }
  };

  const analyzeResume = async (text) => {
    const prompt = constants.ANALYZE_RESUME_PROMPT.replace(
      "{{DOCUMENT_TEXT}}",
      text
    );

    const res = await window.puter.ai.chat(
      [
        { role: "system", content: "You are an expert resume reviewer." },
        { role: "user", content: prompt },
      ],
      { model: "gpt-4o" }
    );

    const final = typeof res === "string" ? res : res.message?.content || "";

    return parseJSONResponse(final);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") {
      return alert("Please upload a valid PDF.");
    }

    setUploadedFile(file);
    setIsLoading(true);
    setAnalysis(null);
    setResumeText("");
    setPresenceCheckList([]);

    try {
      const text = await extractPDFText(file);
      setResumeText(text);
      setPresenceCheckList(buildPresenceChecklist(text));
      setAnalysis(await analyzeResume(text));
    } catch (err) {
      alert("Error analyzing resume: " + err.message);
      reset();
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setUploadedFile(null);
    setAnalysis(null);
    setResumeText("");
    setPresenceCheckList([]);
  };

  return (
    <div className="min-h-screen bg-main-gradient p-6 flex items-center justify-center">
      <div className="max-w-5xl mx-auto w-full">
        {/* Heading */}
        <h1 className="text-6xl font-light bg-gradient-to-r from-cyan-300 via-teal-200 to-sky-300 bg-clip-text text-transparent">
          Resume Analyzer
        </h1>
        <p className="text-slate-300 mt-2">
          Upload your resume for instant AI review
        </p>

        {/* Upload Box */}
        {!UploadedFile && !isLoading && (
          <div className="upload-area mt-10">
            <div className="upload-zone">
              <h3 className="text-3xl text-slate-200 mb-2">
                Upload Your Resume
              </h3>
              <p className="text-slate-400 mb-4 text-sm">
                PDF files only. Get instant analysis.
              </p>

              <input
                type="file"
                accept=".pdf"
                id="file-upload"
                onChange={handleFileUpload}
                disabled={!aiReady}
                className="hidden"
              />

              <label
                htmlFor="file-upload"
                className={`btn-primary ${
                  !aiReady && "opacity-50 cursor-not-allowed"
                }`}
              >
                Choose PDF File
              </label>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center mt-16">
            <div className="loading-spinner"></div>
            <h3 className="text-2xl text-slate-200 mt-4">
              Analyzing Your Resume…
            </h3>
            <p className="text-slate-400 text-sm">
              Please wait, AI is cooking your results 🔥
            </p>
          </div>
        )}

        {/* Analysis */}
        {analysis && UploadedFile && (
          <div className="mt-10 space-y-10">
            {/* File Card */}
            <div className="file-info-card">
              <div className="flex items-center justify-between">
                <div className="icon-container-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30">
                  📄
                </div>

                <div>
                  <h3 className="text-xl text-green-400 font-bold">
                    Analysis Complete
                  </h3>
                  <p className="text-slate-300 text-sm break-all">
                    {UploadedFile.name}
                  </p>
                </div>

                <button onClick={reset} className="btn-secondary">
                  New Analysis
                </button>
              </div>
            </div>

            {/* Score Card */}
            <div className="score-card">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-white">Overall Score</h2>

                <p className="text-7xl font-extrabold text-cyan-400 mt-4">
                  {analysis.overallScore}
                </p>

                <div
                  className={`inline-flex items-center px-4 py-2 rounded-full mt-3 ${
                    analysis.overallScore >= 8
                      ? "score-status-excellent"
                      : analysis.overallScore >= 6
                      ? "score-status-good"
                      : "score-status-improvement"
                  }`}
                >
                  {analysis.overallScore >= 8
                    ? "🌟 Excellent"
                    : analysis.overallScore >= 6
                    ? "⭐ Good"
                    : "📈 Needs Improvement"}
                </div>
              </div>

              <div className="progress-bar mt-4">
                <div
                  className={`h-full rounded-full transition-all ${
                    analysis.overallScore >= 8
                      ? "progress-excellent"
                      : analysis.overallScore >= 6
                      ? "progress-good"
                      : "progress-improvement"
                  }`}
                  style={{ width: `${(analysis.overallScore / 10) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Strengths & Improvements */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="feature-card-green">
                <h4 className="text-green-300 font-semibold mb-3">
                  Top Strengths
                </h4>
                <div className="space-y-2">
                  {analysis.strengths.slice(0, 3).map((s, i) => (
                    <div key={i} className="list-item-green">
                      • <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="feature-card-orange">
                <h4 className="text-orange-300 font-semibold mb-3">
                  Main Improvements
                </h4>
                <div className="space-y-2">
                  {analysis.improvements.slice(0, 3).map((s, i) => (
                    <div key={i} className="list-item-orange">
                      • <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="section-card">
              <h3 className="text-xl font-bold text-white mb-3">
                Executive Summary
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {analysis.summary}
              </p>
            </div>

            {/* Performance Metrics */}
            <div className="section-card">
              <h3 className="text-xl font-bold text-white mb-4">
                Performance Metrics
              </h3>
              <div className="space-y-4">
                {METRIC_CONFIG.map((cfg, i) => {
                  const value =
                    analysis.performanceMetrics?.[cfg.key] ?? cfg.defaultValue;

                  return (
                    <div key={i}>
                      <div className="flex justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span>{cfg.icon}</span>
                          <p className="text-slate-200">{cfg.label}</p>
                        </div>
                        <p className="text-slate-300 font-bold">{value}/10</p>
                      </div>

                      <div className="progress-bar-small">
                        <div
                          className={`h-full rounded-full ${cfg.colorClass}`}
                          style={{ width: `${(value / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Items & Pro Tips */}
            <div className="grid gap-4">
              <div className="info-box-cyan">
                <h3 className="text-cyan-300 font-semibold mb-2">
                  Action Items
                </h3>
                <ul className="space-y-2">
                  {analysis.actionItems.map((a, i) => (
                    <li key={i}>• {a}</li>
                  ))}
                </ul>
              </div>

              <div className="info-box-emerald">
                <h3 className="text-emerald-300 font-semibold mb-2">
                  Pro Tips
                </h3>
                <ul className="space-y-2">
                  {analysis.proTips.map((a, i) => (
                    <li key={i}>• {a}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ATS Checklist */}
            <div className="section-card">
              <h3 className="text-xl font-bold text-white mb-4">
                ATS Checklist
              </h3>

              <div className="space-y-2">
                {presenceCheckList.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-slate-200"
                  >
                    <span
                      className={
                        item.present ? "text-emerald-400" : "text-red-400"
                      }
                    >
                      {item.present ? "✔️" : "❌"}
                    </span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Keywords */}
            <div className="section-card">
              <h3 className="text-xl font-bold text-blue-400 mb-4">
                Recommended Keywords
              </h3>

              <div className="flex flex-wrap gap-3 mb-4">
                {analysis.keywords.map((k, i) => (
                  <span key={i} className="keyword-tag">
                    {k}
                  </span>
                ))}
              </div>

              <p className="text-slate-300 text-sm">
                💡 Add these keywords naturally to improve ATS score.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeAnalyzer;
