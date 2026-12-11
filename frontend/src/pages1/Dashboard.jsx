
import { DASHBOARD_PROJECTS as projects, DASHBOARD_TASKS as tasks, WORKSPACES, TASKS } from "../Data/DummyData";

import {
  FolderKanban,
  ListTodo,
  Clock,
  CheckCircle,
  CalendarDays,
  Users
} from "lucide-react";

// Reusable summary card
function SummaryCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">

      <div className="flex items-center justify-between">

        <p className="text-slate-500 text-sm font-medium">
          {title}
        </p>

        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={22} />
        </div>

      </div>

      <h2 className="text-3xl font-bold text-slate-800 mt-4">
        {value}
      </h2>

    </div>
  );
}

// Reusable status badge
function StatusBadge({ status }) {

  const styles = {
    "PENDING": "bg-orange-100 text-orange-700",
    "IN_PROGRESS": "bg-blue-100 text-blue-700",
    "COMPLETED": "bg-green-100 text-green-700"
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      {status.replace("_", " ")}
    </span>
  );
}

// Reusable task table
function RecentTasksTable({ data }) {

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 mt-6">

      <h2 className="text-lg font-bold text-slate-800 mb-5">
        Recent Tasks
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full text-sm text-left">

          <thead className="text-slate-500 bg-slate-50">
            <tr>
              <th className="p-3">Task Name</th>
              <th className="p-3">Project</th>
              <th className="p-3">Assignee</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Status</th>
              <th className="p-3">Due Date</th>
            </tr>
          </thead>

          <tbody>

            {data.map((task) => (

              <tr key={task.id} className="border-b border-slate-100">

                <td className="p-3 font-medium text-slate-800">
                  {task.title}
                </td>

                <td className="p-3 text-slate-500">
                  {task.project}
                </td>

                <td className="p-3 text-slate-600">
                  {task.assignee}
                </td>

                <td className="p-3">
                  {task.priority}
                </td>

                <td className="p-3">
                  <StatusBadge status={task.status} />
                </td>

                <td className="p-3 text-slate-500 whitespace-nowrap">
                  {new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-GB")}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

// Admin Dashboard
function AdminDashboard() {

  return (

    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Admin Dashboard
      </h1>

      <p className="text-slate-500 mt-1 mb-6">
        Welcome back! Here's your project overview.
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <SummaryCard
          title="Total Workspaces"
          value={WORKSPACES.length}
          icon={Users}
          color="bg-blue-100 text-blue-600"
        />

        <SummaryCard
          title="Total Projects"
          value={projects.length}
          icon={FolderKanban}
          color="bg-purple-100 text-purple-600"
        />

        <SummaryCard
          title="Total Tasks"
          value={TASKS.length}
          icon={ListTodo}
          color="bg-orange-100 text-orange-600"
        />

        <SummaryCard
          title="Pending Tasks"
          value={TASKS.filter(task => task.status === "PENDING").length}
          icon={Clock}
          color="bg-red-100 text-red-600"
        />

      </div>

      {/* Project Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 mt-6">

        <h2 className="text-lg font-bold mb-5">
          Project Progress
        </h2>

        <div className="space-y-6">

          {projects.map((project) => (

            <div key={project.id}>

              <div className="flex justify-between mb-2">

                <div>
                  <p className="font-semibold text-slate-800">
                    {project.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {project.workspace}
                  </p>
                </div>

                <span className="font-semibold text-sm">
                  {project.progress}%
                </span>

              </div>

              <div className="w-full bg-slate-200 rounded-full h-2">

                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${project.progress}%` }}
                />

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Recent Tasks */}
      <RecentTasksTable data={tasks} />

    </div>
  );
}

// Member Dashboard
function MemberDashboard() {

  // In the real application, these tasks will belong
  // to the currently logged-in member.
  const myTasks = tasks.filter(task =>
    task.assignees?.some(member => member.id === 2)
  );

  const myProjects = projects.filter(project =>
    myTasks.some(task => task.projectId === project.id)
  );

  const pending = myTasks.filter(
    task => task.status === "PENDING"
  ).length;

  const completed = myTasks.filter(
    task => task.status === "COMPLETED"
  ).length;

  return (

    <div>

      <h1 className="text-2xl font-bold text-slate-800">
        Member Dashboard
      </h1>

      <p className="text-slate-500 mt-1 mb-6">
        Welcome back! Here's your task overview.
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <SummaryCard
          title="My Projects"
          value={myProjects.length}
          icon={FolderKanban}
          color="bg-blue-100 text-blue-600"
        />

        <SummaryCard
          title="My Tasks"
          value={myTasks.length}
          icon={ListTodo}
          color="bg-purple-100 text-purple-600"
        />

        <SummaryCard
          title="Pending Tasks"
          value={pending}
          icon={Clock}
          color="bg-orange-100 text-orange-600"
        />

        <SummaryCard
          title="Completed Tasks"
          value={completed}
          icon={CheckCircle}
          color="bg-green-100 text-green-600"
        />

      </div>

      {/* My Projects */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 mt-6">

        <h2 className="text-lg font-bold mb-5">
          My Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {myProjects.map((project) => (

            <div
              key={project.id}
              className="border rounded-lg p-4"
            >

              <h3 className="font-semibold text-slate-800">
                {project.name}
              </h3>

              <div className="flex justify-between text-sm mt-4 mb-2">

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

          ))}

        </div>

      </div>

      {/* My Tasks */}
      <RecentTasksTable data={myTasks} />

      {/* Upcoming Tasks */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 mt-6">

        <h2 className="text-lg font-bold mb-4">
          Upcoming Tasks
        </h2>

        {myTasks.filter(task => task.status !== "COMPLETED").map(task => (

          <div
            key={task.id}
            className="flex items-center justify-between border-b py-3"
          >

            <div className="flex items-center gap-3">

              <CalendarDays className="text-blue-600" />

              <div>
                <p className="font-medium text-slate-800">
                  {task.title}
                </p>

                <p className="text-xs text-slate-500">
                  {task.project}
                </p>
              </div>

            </div>

            <span className="text-sm text-slate-500">
              {new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-GB")}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

// Main Dashboard Component
function Dashboard({ role }) {

  return role === "ADMIN"
    ? <AdminDashboard />
    : <MemberDashboard />;
}

export default Dashboard;
