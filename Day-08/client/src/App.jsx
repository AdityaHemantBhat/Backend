import { useState, useEffect } from "react";
import axios from "axios";
import { FileText, Edit2, Trash2, Plus } from "lucide-react";

const App = () => {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "test title 1",
      description: "test description 1",
    },
    {
      id: 2,
      title: "test title 2",
      description: "test description 2",
    },
    {
      id: 3,
      title: "test title 3",
      description: "test description 3",
    },
    {
      id: 4,
      title: "test title 1",
      description: "test description 4",
    },
  ]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/notes")
      .then((res) => {
        console.log(res.data);
        setNotes(res.data.note);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Animated background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-6xl font-bold text-white mb-2">
                  Notes Dashboard
                </h1>
                <p className="text-slate-400 text-lg">
                  Capture and organize your ideas
                </p>
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 flex items-center gap-2 backdrop-blur-xl">
                <Plus className="w-5 h-5" />
                New Note
              </button>
            </div>
          </div>

          {/* Notes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <div
                key={note.id}
                className="group relative bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 hover:border-white/40 p-6 transition-all duration-500 hover:bg-white/15 overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500 rounded-2xl"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Header with icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-blue-300 bg-blue-500/20 backdrop-blur px-3 py-1 rounded-full border border-blue-400/30">
                      Note
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-200 transition-colors">
                    {note.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed line-clamp-3 mb-6">
                    {note.description}
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6"></div>

                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <button className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 backdrop-blur-sm">
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button className="flex-1 px-4 py-2.5 bg-red-500/20 text-red-300 rounded-lg text-sm font-semibold hover:bg-red-500/40 hover:text-red-200 transition-all duration-300 flex items-center justify-center gap-2 border border-red-500/30 hover:border-red-500/50 backdrop-blur-sm">
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>

                {/* Animated border glow on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
