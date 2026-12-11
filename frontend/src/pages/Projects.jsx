
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { WORKSPACES, getProjectsForUI } from "../Data/DummyData";
import {
  Plus,
  Search,
  FolderKanban,
  CalendarDays,
  Users,
  X,
  Eye
} from "lucide-react";

function Projects({ role = "ADMIN" }) {

  const navigate = useNavigate();

  // Shared temporary data from src/Data/DummyData.js.
  const [workspaces] = useState(WORKSPACES);
  const [projects, setProjects] = useState(() => getProjectsForUI());

  const [showModal, setShowModal] = useState(false);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    workspaceId: ""
  });

  // Handle form changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };

  // Create project
  const handleCreateProject = (e) => {

    e.preventDefault();

    const selectedWorkspace = workspaces.find(
      workspace => workspace.id === Number(formData.workspaceId)
    );

    if (!selectedWorkspace) {
      alert("Please select a workspace");
      return;
    }

    const newProject = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      workspaceId: selectedWorkspace.id,
      workspace: selectedWorkspace.name,
      progress: 0,
      createdAt: new Date().toLocaleDateString("en-GB")
    };

    setProjects([...projects, newProject]);

    setFormData({
      name: "",
      description: "",
      workspaceId: ""
    });

    setShowModal(false);

  };

  // Search projects
  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(search.toLowerCase()) ||
    project.workspace.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">

        <div>

          <h1 className="text-2xl font-bold text-slate-800">
            {role === "ADMIN" ? "Projects" : "My Projects"}
          </h1>

          <p className="text-slate-500 mt-1">
            Manage and track your projects.
          </p>

        </div>

        {role === "ADMIN" && (

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
          >
            <Plus size={20} />
            Create Project
          </button>

        )}

      </div>

      {/* Search */}
      <div className="bg-white border rounded-lg p-3 flex items-center gap-3 max-w-md mb-6">

        <Search size={20} className="text-slate-400" />

        <input
          type="text"
          placeholder="Search projects or workspace..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full outline-none text-sm"
        />

      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        {filteredProjects.map(project => (

          <div
            key={project.id}
            className="bg-white rounded-xl border p-5 shadow-sm hover:shadow-md transition"
          >

            {/* Project Header */}
            <div className="flex items-center gap-3 mb-4">

              <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                <FolderKanban size={25} />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  {project.name}
                </h2>

                <p className="text-xs text-slate-500">
                  {project.workspace}
                </p>
              </div>

            </div>

            {/* Description */}
            <p className="text-sm text-slate-500 mb-5 min-h-10">
              {project.description}
            </p>

            {/* Progress */}
            <div className="mb-5">

              <div className="flex justify-between text-sm mb-2">

                <span className="text-slate-500">
                  Project Progress
                </span>

                <span className="font-semibold">
                  {project.progress}%
                </span>

              </div>

              <div className="w-full bg-slate-200 h-2 rounded-full">

                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${project.progress}%` }}
                />

              </div>

            </div>

            {/* Project Information */}
            <div className="flex items-center justify-between border-t pt-4 text-xs text-slate-500">

              <div className="flex items-center gap-2">
                <CalendarDays size={16} />
                {project.createdAt}
              </div>

              <div className="flex items-center gap-2">
                <Users size={16} />
                Team Project
              </div>

            </div>

            {/* View Button */}
            <button
              onClick={() => navigate(`${role === "ADMIN" ? "/admin" : "/member"}/projects/${project.id}`)}
              className="flex items-center justify-center gap-2 w-full border border-blue-600 text-blue-600 hover:bg-blue-50 py-2 rounded-lg mt-5 font-semibold text-sm"
            >
              <Eye size={17} />
              View Project
            </button>

          </div>

        ))}

      </div>

      {filteredProjects.length === 0 && (

        <div className="bg-white rounded-xl border p-10 text-center text-slate-500">
          No projects found.
        </div>

      )}

      {/* Create Project Modal */}
      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-xl font-bold text-slate-800">
                Create Project
              </h2>

              <button onClick={() => setShowModal(false)}>
                <X size={22} className="text-slate-500" />
              </button>

            </div>

            <form onSubmit={handleCreateProject}>

              {/* Project Name */}
              <div className="mb-5">

                <label className="block text-sm font-medium mb-2">
                  Project Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter project name"
                  className="w-full border rounded-lg p-3 outline-blue-500"
                  required
                />

              </div>

              {/* Description */}
              <div className="mb-5">

                <label className="block text-sm font-medium mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter project description"
                  rows="3"
                  className="w-full border rounded-lg p-3 outline-blue-500 resize-none"
                />

              </div>

              {/* Workspace Dropdown */}
              <div className="mb-6">

                <label className="block text-sm font-medium mb-2">
                  Select Workspace *
                </label>

                <select
                  name="workspaceId"
                  value={formData.workspaceId}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3 outline-blue-500 bg-white"
                  required
                >

                  <option value="">
                    Select Workspace
                  </option>

                  {workspaces.map(workspace => (

                    <option key={workspace.id} value={workspace.id}>
                      {workspace.name}
                    </option>

                  ))}

                </select>

              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 border rounded-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Create Project
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Projects;
