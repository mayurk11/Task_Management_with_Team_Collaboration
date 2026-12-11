
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { getProjectById, getWorkspaceById, getWorkspaceMembersForUI } from "../Data/DummyData";

function CreateTask() {

  const { id } = useParams();
  const navigate = useNavigate();

  // Find the project selected in the URL.
  const selectedProject = getProjectById(id);
  const project = selectedProject
    ? {
        ...selectedProject,
        workspace: getWorkspaceById(selectedProject.workspaceId)?.name || "Unknown Workspace"
      }
    : { id: Number(id), name: "Selected Project", workspace: "" };

  // Show members belonging to the selected project's workspace.
  const members = getWorkspaceMembersForUI(selectedProject?.workspaceId || 0);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "PENDING",
    priority: "MEDIUM",
    dueDate: "",
    assignees: []
  });

  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };

  // Handle multiple assignees
  const handleAssigneeChange = (memberId) => {

    const selected = formData.assignees;

    if (selected.includes(memberId)) {

      setFormData({
        ...formData,
        assignees: selected.filter(id => id !== memberId)
      });

    } else {

      setFormData({
        ...formData,
        assignees: [...selected, memberId]
      });

    }

  };

  // Submit task
  const handleSubmit = (e) => {

    e.preventDefault();

    if (formData.assignees.length === 0) {
      alert("Please assign task to at least one member");
      return;
    }

    console.log("Project ID:", project.id);
    console.log("Task Data:", formData);

    alert("Task created successfully! (Frontend demo)");

    navigate(`/admin/projects/${project.id}`);

  };

  return (

    <div>

      {/* Back */}
      <button
        onClick={() => navigate(`/admin/projects/${id}`)}
        className="flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-5"
      >
        <ArrowLeft size={19} />
        Back to Project
      </button>

      {/* Page Heading */}
      <div className="mb-6">

        <h1 className="text-2xl font-bold text-slate-800">
          Create Task
        </h1>

        <p className="text-slate-500 mt-1">
          Add a new task to {project.name}.
        </p>

      </div>

      {/* Form */}
      <div className="bg-white rounded-xl border shadow-sm p-6 max-w-3xl">

        <form onSubmit={handleSubmit}>

          {/* Task Title */}
          <div className="mb-5">

            <label className="block text-sm font-medium mb-2">
              Task Title *
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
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
              placeholder="Enter task description"
              rows="4"
              className="w-full border rounded-lg p-3 outline-blue-500 resize-none"
            />

          </div>

          {/* Project */}
          <div className="mb-5">

            <label className="block text-sm font-medium mb-2">
              Project
            </label>

            <input
              type="text"
              value={project.name}
              disabled
              className="w-full border rounded-lg p-3 bg-slate-100 text-slate-600"
            />

          </div>

          {/* Status and Priority */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

            <div>

              <label className="block text-sm font-medium mb-2">
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 bg-white"
              >
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Priority
              </label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 bg-white"
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>

            </div>

          </div>

          {/* Due Date */}
          <div className="mb-6">

            <label className="block text-sm font-medium mb-2">
              Due Date *
            </label>

            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              className="w-full border rounded-lg p-3"
              required
            />

          </div>

          {/* Assign Members */}
          <div className="mb-6">

            <label className="block text-sm font-medium mb-3">
              Assign Members *
            </label>

            <div className="border rounded-lg p-4 space-y-3">

              {members.map(member => (

                <label
                  key={member.id}
                  className="flex items-center gap-3 cursor-pointer"
                >

                  <input
                    type="checkbox"
                    checked={formData.assignees.includes(member.id)}
                    onChange={() => handleAssigneeChange(member.id)}
                    className="w-4 h-4 accent-blue-600"
                  />

                  <div>

                    <p className="text-sm font-medium text-slate-800">
                      {member.name}
                    </p>

                    <p className="text-xs text-slate-500">
                      {member.email}
                    </p>

                  </div>

                </label>

              ))}

            </div>

            <p className="text-xs text-slate-500 mt-2">
              Selected members: {formData.assignees.length}
            </p>

          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t pt-5">

            <button
              type="button"
              onClick={() => navigate(`/admin/projects/${id}`)}
              className="px-5 py-2 border rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            >
              <Save size={18} />
              Create Task
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default CreateTask;
