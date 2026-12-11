
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProjectById, getWorkspaceById, getProjectTasks, getTaskAssignees } from "../Data/DummyData";
import {
  ArrowLeft,
  FolderKanban,
  ListTodo,
  Clock,
  CheckCircle,
  Plus
} from "lucide-react";

function ProjectDetails({ role = "ADMIN" }) {

  const { id } = useParams();
  const navigate = useNavigate();

  // Project and task details come from the central dummy data.
  const selectedProject = getProjectById(id);
  const project = selectedProject
    ? {
        ...selectedProject,
        workspace: getWorkspaceById(selectedProject.workspaceId)?.name || "Unknown Workspace"
      }
    : null;

  const [tasks] = useState(() =>
    getProjectTasks(id).map(task => ({
      ...task,
      assignee: getTaskAssignees(task.id).map(user => user.name.split(" ")[0]).join(", ") || "Unassigned",
      priority: task.priority.charAt(0) + task.priority.slice(1).toLowerCase(),
      status: task.status === "IN_PROGRESS"
        ? "In Progress"
        : task.status.charAt(0) + task.status.slice(1).toLowerCase(),
      dueDate: new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-GB", {
        day: "2-digit", month: "short", year: "numeric"
      })
    }))
  );

  if (!project) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <h2 className="text-xl font-bold">
          Project not found
        </h2>

        <button
          onClick={() => navigate(role === "ADMIN" ? "/admin/projects" : "/member/projects")}
          className="text-blue-600 mt-4"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  // Task counts
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    task => task.status === "Pending"
  ).length;

  const completedTasks = tasks.filter(
    task => task.status === "Completed"
  ).length;

  return (

    <div>

      {/* Back Button */}
      <button
        onClick={() => navigate(role === "ADMIN" ? "/admin/projects" : "/member/projects")}
        className="flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-5"
      >
        <ArrowLeft size={19} />
        Back to Projects
      </button>

      {/* Project Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">

        <div>

          <h1 className="text-2xl font-bold text-slate-800">
            {project.name}
          </h1>

          <p className="text-slate-500 mt-2">
            {project.description}
          </p>

          <p className="text-sm text-blue-600 mt-2">
            Workspace: {project.workspace}
          </p>

        </div>

        {role === "ADMIN" && (

          <button
            onClick={() => navigate(`/admin/projects/${id}/create-task`)}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg h-fit"
          >
            <Plus size={20} />
            Create Task
          </button>

        )}

      </div>

      {/* Project Progress */}
      <div className="bg-white rounded-xl border shadow-sm p-5 mb-6">

        <div className="flex justify-between mb-3">

          <h2 className="font-bold text-slate-800">
            Project Progress
          </h2>

          <span className="font-bold text-blue-600">
            {project.progress}%
          </span>

        </div>

        <div className="w-full bg-slate-200 rounded-full h-3">

          <div
            className="bg-blue-600 h-3 rounded-full"
            style={{ width: `${project.progress}%` }}
          />

        </div>

      </div>

      {/* Task Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">

        <div className="bg-white border rounded-xl p-5">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-slate-500 text-sm">
                Total Tasks
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {totalTasks}
              </h2>
            </div>

            <ListTodo className="text-blue-600" size={28} />

          </div>

        </div>

        <div className="bg-white border rounded-xl p-5">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-slate-500 text-sm">
                Pending Tasks
              </p>

              <h2 className="text-3xl font-bold text-orange-500 mt-2">
                {pendingTasks}
              </h2>
            </div>

            <Clock className="text-orange-500" size={28} />

          </div>

        </div>

        <div className="bg-white border rounded-xl p-5">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-slate-500 text-sm">
                Completed Tasks
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-2">
                {completedTasks}
              </h2>
            </div>

            <CheckCircle className="text-green-600" size={28} />

          </div>

        </div>

      </div>

      {/* Tasks Table */}
      <div className="bg-white border rounded-xl shadow-sm p-5">

        <div className="flex items-center gap-2 mb-5">

          <FolderKanban className="text-blue-600" />

          <h2 className="text-lg font-bold text-slate-800">
            Project Tasks
          </h2>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left">

            <thead className="bg-slate-50 text-slate-500">

              <tr>
                <th className="p-3">Task Name</th>
                <th className="p-3">Assignee</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Status</th>
                <th className="p-3">Due Date</th>
              </tr>

            </thead>

            <tbody>

              {tasks.map(task => (

                <tr
                  key={task.id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-3 font-medium text-slate-800">
                    {task.title}
                  </td>

                  <td className="p-3 text-slate-600">
                    {task.assignee}
                  </td>

                  <td className="p-3">
                    {task.priority}
                  </td>

                  <td className="p-3">

                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      task.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : task.status === "Pending"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-blue-100 text-blue-700"
                    }`}>
                      {task.status}
                    </span>

                  </td>

                  <td className="p-3 text-slate-500">
                    {task.dueDate}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default ProjectDetails;
