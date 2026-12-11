
import { useState } from "react";
import { getUserTasksForUI } from "../Data/DummyData";
import {
  ListTodo,
  Clock,
  CheckCircle,
  Search,
  CalendarDays
} from "lucide-react";

function MyTasks() {

  // Load tasks for the currently logged-in member.
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  const [tasks, setTasks] = useState(() => getUserTasksForUI(currentUser?.id));

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("ALL");

  // Update task status
  const handleStatusChange = (taskId, newStatus) => {

    setTasks(
      tasks.map(task =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );

  };

  // Summary calculations
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    task => task.status === "PENDING"
  ).length;

  const inProgressTasks = tasks.filter(
    task => task.status === "IN_PROGRESS"
  ).length;

  const completedTasks = tasks.filter(
    task => task.status === "COMPLETED"
  ).length;

  // Search and status filtering
  const filteredTasks = tasks.filter(task => {

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.project.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      selectedStatus === "ALL" ||
      task.status === selectedStatus;

    return matchesSearch && matchesStatus;

  });

  // Status badge styling
  const getStatusStyle = (status) => {

    if (status === "COMPLETED") {
      return "bg-green-100 text-green-700";
    }

    if (status === "IN_PROGRESS") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-orange-100 text-orange-700";

  };

  // Priority styling
  const getPriorityStyle = (priority) => {

    if (priority === "HIGH") {
      return "text-red-600";
    }

    if (priority === "MEDIUM") {
      return "text-orange-600";
    }

    return "text-green-600";

  };

  return (

    <div>

      {/* Page Header */}
      <div className="mb-6">

        <h1 className="text-2xl font-bold text-slate-800">
          My Tasks
        </h1>

        <p className="text-slate-500 mt-1">
          View and manage your assigned tasks.
        </p>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">

        <div className="bg-white rounded-xl border p-5">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-slate-500 text-sm">
                Total Tasks
              </p>

              <h2 className="text-3xl font-bold mt-3">
                {totalTasks}
              </h2>
            </div>

            <ListTodo size={27} className="text-blue-600" />

          </div>

        </div>

        <div className="bg-white rounded-xl border p-5">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-slate-500 text-sm">
                Pending Tasks
              </p>

              <h2 className="text-3xl font-bold text-orange-500 mt-3">
                {pendingTasks}
              </h2>
            </div>

            <Clock size={27} className="text-orange-500" />

          </div>

        </div>

        <div className="bg-white rounded-xl border p-5">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-slate-500 text-sm">
                In Progress
              </p>

              <h2 className="text-3xl font-bold text-blue-600 mt-3">
                {inProgressTasks}
              </h2>
            </div>

            <Clock size={27} className="text-blue-600" />

          </div>

        </div>

        <div className="bg-white rounded-xl border p-5">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-slate-500 text-sm">
                Completed Tasks
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-3">
                {completedTasks}
              </h2>
            </div>

            <CheckCircle size={27} className="text-green-600" />

          </div>

        </div>

      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl border p-4 mb-6">

        <div className="flex flex-col md:flex-row gap-4">

          <div className="flex items-center gap-3 border rounded-lg px-3 flex-1">

            <Search size={19} className="text-slate-400" />

            <input
              type="text"
              placeholder="Search task or project..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-3 outline-none text-sm"
            />

          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="border rounded-lg px-4 py-3 bg-white text-sm"
          >

            <option value="ALL">All Tasks</option>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>

          </select>

        </div>

      </div>

      {/* Tasks Table */}
      <div className="bg-white rounded-xl border shadow-sm p-5">

        <h2 className="text-lg font-bold text-slate-800 mb-5">
          Assigned Tasks
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left">

            <thead className="bg-slate-50 text-slate-500">

              <tr>
                <th className="p-3">Task Name</th>
                <th className="p-3">Project</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Due Date</th>
                <th className="p-3">Status</th>
                <th className="p-3">Update Status</th>
              </tr>

            </thead>

            <tbody>

              {filteredTasks.map(task => (

                <tr
                  key={task.id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-3">

                    <p className="font-semibold text-slate-800">
                      {task.title}
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      {task.description}
                    </p>

                  </td>

                  <td className="p-3 text-slate-600">
                    {task.project}
                  </td>

                  <td className="p-3">

                    <span className={`font-semibold ${getPriorityStyle(task.priority)}`}>
                      {task.priority}
                    </span>

                  </td>

                  <td className="p-3 text-slate-500 whitespace-nowrap">

                    <div className="flex items-center gap-2">
                      <CalendarDays size={15} />
                      {new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-GB")}
                    </div>

                  </td>

                  <td className="p-3">

                    <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(task.status)}`}>
                      {task.status.replace("_", " ")}
                    </span>

                  </td>

                  <td className="p-3">

                    <select
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(task.id, e.target.value)
                      }
                      className="border rounded-lg p-2 text-xs bg-white"
                    >

                      <option value="PENDING">
                        Pending
                      </option>

                      <option value="IN_PROGRESS">
                        In Progress
                      </option>

                      <option value="COMPLETED">
                        Completed
                      </option>

                    </select>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {filteredTasks.length === 0 && (

            <p className="text-center text-slate-500 py-8">
              No tasks found.
            </p>

          )}

        </div>

      </div>

    </div>
  );
}

export default MyTasks;
