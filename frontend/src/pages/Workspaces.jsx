import { useState } from "react";
import { Plus, Search, Users, FolderKanban, X, Eye } from "lucide-react";

import { useNavigate } from "react-router-dom";
import { getWorkspaceSummaries } from "../Data/DummyData";

function Workspaces() {
  const navigate = useNavigate();

  // Workspace cards are derived from shared dummy data.
  const [workspaces, setWorkspaces] = useState(() => getWorkspaceSummaries());

  // Modal visibility
  const [showModal, setShowModal] = useState(false);

  // Search
  const [search, setSearch] = useState("");

  // Form data
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Create workspace
  const handleCreateWorkspace = (e) => {
    e.preventDefault();

    const newWorkspace = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      members: 1,
      projects: 0,
      createdAt: new Date().toLocaleDateString("en-GB"),
    };

    setWorkspaces([...workspaces, newWorkspace]);

    setFormData({
      name: "",
      description: "",
    });

    setShowModal(false);
  };

  // Search workspace
  const filteredWorkspaces = workspaces.filter((workspace) =>
    workspace.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Workspaces</h1>

          <p className="text-slate-500 mt-1">
            Manage your teams and workspaces.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          <Plus size={20} />
          Create Workspace
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg border p-3 mb-6 flex items-center gap-3 max-w-md">
        <Search size={20} className="text-slate-400" />

        <input
          type="text"
          placeholder="Search workspace..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="outline-none w-full text-sm"
        />
      </div>

      {/* Workspace Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredWorkspaces.map((workspace) => (
          <div
            key={workspace.id}
            className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition"
          >
            {/* Workspace Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                <Users size={25} />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">{workspace.name}</h2>

                <p className="text-xs text-slate-500">
                  Created: {workspace.createdAt}
                </p>
              </div>
            </div>
            {/* Description */}
            <p className="text-sm text-slate-500 mb-5 min-h-10">
              {workspace.description}
            </p>
            {/* Statistics */}
            <div className="flex items-center justify-between border-t border-b py-4 mb-4">
              <div className="flex items-center gap-2">
                <Users size={18} className="text-blue-600" />

                <div>
                  <p className="font-bold text-slate-800">
                    {workspace.members}
                  </p>
                  <p className="text-xs text-slate-500">Members</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <FolderKanban size={18} className="text-purple-600" />

                <div>
                  <p className="font-bold text-slate-800">
                    {workspace.projects}
                  </p>
                  <p className="text-xs text-slate-500">Projects</p>
                </div>
              </div>

            </div>
            {/* View Details */}
            <button
              onClick={() =>
                navigate(`/admin/workspaces/${workspace.id}`, {
                  state: { workspace },
                })
              }
              className="flex items-center justify-center gap-2 w-full border border-blue-600 text-blue-600 hover:bg-blue-50 py-2 rounded-lg text-sm font-semibold"
            >
              <Eye size={17} />
              View Workspace
            </button>
            
          </div>
        ))}
      </div>

      {/* Empty Search Result */}
      {filteredWorkspaces.length === 0 && (
        <div className="bg-white p-10 text-center rounded-xl border">
          <p className="text-slate-500">No workspaces found.</p>
        </div>
      )}

      {/* Create Workspace Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">
                Create Workspace
              </h2>

              <button onClick={() => setShowModal(false)}>
                <X size={22} className="text-slate-500" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateWorkspace}>
              <div className="mb-5">
                <label className="block text-sm font-medium mb-2">
                  Workspace Name *
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter workspace name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-3 outline-blue-500"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  placeholder="Enter workspace description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="w-full border border-slate-300 rounded-lg p-3 outline-blue-500 resize-none"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 border rounded-lg text-slate-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                >
                  Create Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Workspaces;
