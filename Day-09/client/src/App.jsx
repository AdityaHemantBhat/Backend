import { useState, useEffect } from "react";
import { FileText, Edit2, Trash2, Plus, X } from "lucide-react";
import axios from "axios";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [formData, setFormData] = useState({ title: "", description: "" });
  const [selectedNote, setSelectedNote] = useState(null);

  let fetchNotes = () => {
    axios
      .get("http://localhost:3000/api/notes")
      .then((res) => {
        setNotes(res.data.note);
      })
      .catch((error) => {
        console.log("Error loading get request", error);
      });
  };

  let createNotes = (e) => {
    e.preventDefault();
    const { title, description } = e.target.elements;

    axios
      .post("http://localhost:3000/api/notes", {
        title: title.value,
        description: description.value,
      })
      .then((res) => {
        setFormData({ title: "", description: "" });
        setShowForm(false);
        fetchNotes();
      })
      .catch((error) => {
        console.log("error", error);
      });
  };

  let deleteNotes = (id) => {
    axios
      .delete(`http://localhost:3000/api/notes/` + id)
      .then((res) => {
        fetchNotes();
      })
      .catch((error) => {
        console.log("error", error);
      });
  };

  let updateNotes = (e) => {
    e.preventDefault();
    const { title, description } = e.target.elements;

    axios
      .patch(`http://localhost:3000/api/notes/` + selectedNote._id, {
        description: description.value,
      })
      .then((res) => {
        setShowUpdateForm(false);
        fetchNotes();
      })
      .catch((error) => {
        console.log("error", error);
      });
  };
  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-4000"></div>
      </div>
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
              <button
                onClick={() => setShowForm(true)}
                className="px-6 py-3 bg-linear-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 flex items-center gap-2 backdrop-blur-xl"
              >
                <Plus className="w-5 h-5" />
                New Note
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <div
                key={note._id}
                className="group relative bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 hover:border-white/40 p-6 transition-all duration-500 hover:bg-white/15 overflow-hidden"
              >
                <div className="absolute inset-0 bg-linear-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500 rounded-2xl"></div>
                <div className="relative z-10">
                  {/* Header with icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-linear-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-blue-300 bg-blue-500/20 backdrop-blur px-3 py-1 rounded-full border border-blue-400/30">
                      Note
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-200 transition-colors">
                    {note.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed line-clamp-3 mb-6">
                    {note.description}
                  </p>
                  <div className="h-px bg-linear-to-r from-transparent via-white/20 to-transparent mb-6"></div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setSelectedNote(note);
                        setFormData({
                          title: note.title,
                          description: note.description,
                        });
                        setShowUpdateForm(true);
                      }}
                      className="flex-1 px-4 py-2.5 bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 backdrop-blur-sm"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => deleteNotes(note._id)}
                      className="flex-1 px-4 py-2.5 bg-red-500/20 text-red-300 rounded-lg text-sm font-semibold hover:bg-red-500/40 hover:text-red-200 transition-all duration-300 flex items-center justify-center gap-2 border border-red-500/30 hover:border-red-500/50 backdrop-blur-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-linear-to-r from-blue-500/20 to-purple-500/20 blur-xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl border border-white/20 shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in duration-300">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Create New Note</h2>
              <button
                onClick={() => setShowForm(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400 hover:text-white" />
              </button>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={createNotes}>
              {/* Title Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter note title..."
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300"
                />
              </div>

              {/* Description Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  placeholder="Enter note description..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows="5"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300 resize-none"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-3 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-linear-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
                >
                  Create Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Update Modal Form */}
      {showUpdateForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl border border-white/20 shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in duration-300">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Update Note</h2>
              <button
                onClick={() => setShowUpdateForm(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400 hover:text-white" />
              </button>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={updateNotes}>
              {/* Title Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter note title..."
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300"
                />
              </div>

              {/* Description Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  placeholder="Enter note description..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows="5"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-white/15 transition-all duration-300 resize-none"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowUpdateForm(false)}
                  className="flex-1 px-4 py-3 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-linear-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300"
                >
                  Update Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
