import React, { useState, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import ReactMarkdown from 'react-markdown';
import toast, { Toaster } from 'react-hot-toast';
import { FlaskConical, History as HistoryIcon, Trash2, Sparkles, Loader2 } from 'lucide-react';
import FileUpload from './components/FileUpload'; 
import { uploadToCloudinary } from './utils/cloudinaryHelper';

const genAI = new GoogleGenerativeAI("AIzaSyBND0YeuTF29iuixm-jC6uYR8tC3pyEjVA"); 

async function fileToGenerativePart(file) {
  const base64EncodedDataPromise = new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result.split(',')[1]);
    reader.readAsDataURL(file);
  });
  return { inlineData: { data: await base64EncodedDataPromise, mimeType: file.type } };
}

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [currentTab, setCurrentTab] = useState("lab");
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/history');
      const data = await response.json();
      setHistory(data);
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  useEffect(() => { fetchHistory(); }, []);

  const handleFileAction = async (file) => {
    setLoading(true);
    setResult(""); // Clear previous result
    const loadingToast = toast.loading("Teacher is studying the diagram... 🧠");
    
    try {
      const imagePart = await fileToGenerativePart(file);
      const imageUrl = await uploadToCloudinary(file);

      const prompt = `You are an expert science teacher. Analyze this science diagram and provide a highly structured, easy-to-read explanation. Use Markdown formatting (bolding, bullet points, and headers).
      Follow this exact structure:
      ### 🔬 Type of Science
      ### 🏷️ Title of Diagram
      ### 📝 Summary
      ### 🧩 Key Parts
      ### 🔄 The Big Picture
      ### 💡 Real-World Analogy
      ### 🧠 Key Takeaways`;

const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" }); 
     const aiResult = await model.generateContent([prompt, imagePart]);
      const responseText = await aiResult.response.text();
      
      setResult(responseText);
      toast.success("Analysis complete!", { id: loadingToast });

      // Save to MySQL
      const saveResponse = await fetch('http://localhost:5000/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image_url: imageUrl, explanation: responseText }),
      });

      if (!saveResponse.ok) throw new Error("Database save failed");
      fetchHistory();

    } catch (error) {
      console.error("Error:", error);
      toast.error("Oops! Something went wrong.", { id: loadingToast });
    }
    setLoading(false);
  };

  const clearHistory = async () => {
    if(window.confirm("Are you sure you want to delete all history?")) {
      try {
        await fetch('http://localhost:5000/api/history', { method: 'DELETE' });
        setHistory([]); 
        toast.success("History cleared!");
      } catch (error) {
        toast.error("Failed to clear history.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 font-sans text-slate-900 selection:bg-blue-200">
      <Toaster position="top-center" />
      
      {/* GLASSMORPHISM HEADER */}
      <header className="sticky top-0 z-10 backdrop-blur-md bg-white/70 border-b border-white/50 p-4 md:p-6 shadow-sm flex flex-col md:flex-row items-center justify-between transition-all">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <div className="bg-blue-600 text-white p-2 rounded-xl shadow-lg shadow-blue-200">
            <FlaskConical size={28} />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">Science Explainer</h1>
            <p className="text-sm font-medium text-slate-500">AI-Powered Diagram Analysis</p>
          </div>
        </div>
        
        <div className="flex gap-2 bg-white/80 p-1.5 rounded-xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setCurrentTab("lab")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold transition-all duration-300 ${currentTab === "lab" ? "bg-blue-600 text-white shadow-md shadow-blue-200 transform scale-105" : "text-slate-500 hover:text-blue-600 hover:bg-blue-50"}`}
          >
            <Sparkles size={18} /> The Lab
          </button>
          <button 
            onClick={() => setCurrentTab("history")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold transition-all duration-300 ${currentTab === "history" ? "bg-blue-600 text-white shadow-md shadow-blue-200 transform scale-105" : "text-slate-500 hover:text-blue-600 hover:bg-blue-50"}`}
          >
            <HistoryIcon size={18} /> History <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full text-xs">{history.length}</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 md:p-10">
        
        {currentTab === "lab" && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <section className="mb-12">
              <FileUpload onFileSelect={handleFileAction} />
            </section>

            {loading && (
              <div className="flex flex-col items-center justify-center p-12 text-blue-600 animate-pulse">
                <Loader2 size={48} className="animate-spin mb-4" />
                <p className="text-xl font-bold">Analyzing Diagram...</p>
              </div>
            )}

            {result && !loading && (
              <section className="bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl border border-white">
                <div className="prose prose-blue max-w-none text-lg">
                  <ReactMarkdown>{result}</ReactMarkdown>
                </div>
              </section>
            )}
          </div>
        )}

        {currentTab === "history" && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex justify-between items-center mb-8 bg-white/60 p-4 rounded-2xl border border-white shadow-sm">
              <h2 className="text-2xl font-extrabold text-slate-800">Your Study Vault</h2>
              {history.length > 0 && (
                <button onClick={clearHistory} className="flex items-center gap-2 text-red-500 hover:text-white hover:bg-red-500 px-4 py-2 rounded-lg font-bold transition-all border border-red-200">
                  <Trash2 size={18} /> Clear Vault
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="text-center p-16 bg-white/80 backdrop-blur-sm rounded-3xl border border-white shadow-xl">
                <div className="bg-slate-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HistoryIcon size={40} className="text-slate-400" />
                </div>
                <p className="text-xl text-slate-500 font-medium">Your vault is empty! Head to The Lab to analyze a diagram.</p>
              </div>
            ) : (
              <div className="grid gap-8">
                {history.map((item) => (
                  <div key={item.id} className="bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row gap-8 hover:shadow-2xl transition-shadow duration-300">
                    <div className="md:w-1/3 flex-shrink-0 group">
                      <div className="overflow-hidden rounded-2xl border-4 border-slate-50 shadow-md">
                        <img src={item.image_url} alt="Saved diagram" className="w-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <p className="text-sm font-semibold text-slate-400 mt-4 text-center bg-slate-50 py-2 rounded-lg">Analyzed on {new Date(item.created_at).toLocaleDateString()}</p>
                    </div>
                    
                    <div className="md:w-2/3 prose prose-blue max-w-none">
                      <ReactMarkdown>{item.explanation}</ReactMarkdown>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;