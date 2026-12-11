
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getWorkspaceSummaries, getWorkspaceMembersForUI, getWorkspaceInvitationsForUI } from "../Data/DummyData";
import {
  ArrowLeft,
  Users,
  FolderKanban,
  Plus,
  Mail,
  X
} from "lucide-react";

function WorkspaceDetails() {

  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  // Workspace data passed from previous page
  const selectedWorkspace = location.state?.workspace;

  // Fallback data keeps direct URL refresh working.
  const workspace =
    selectedWorkspace ||
    getWorkspaceSummaries().find(item => item.id === Number(id));

  // Workspace members are loaded from central dummy data.
  const [members, setMembers] = useState(() => getWorkspaceMembersForUI(id));

  // Invitation modal
  const [showInviteModal, setShowInviteModal] = useState(false);

  const [email, setEmail] = useState("");

  // Load existing demo invitations for this workspace.
  const [invitations, setInvitations] = useState(() =>
    getWorkspaceInvitationsForUI(id)
  );

  const handleInvite = (e) => {

    e.preventDefault();

    const newInvitation = {
      id: Date.now(),
      email: email,
      status: "Pending"
    };

    setInvitations([...invitations, newInvitation]);

    setEmail("");
    setShowInviteModal(false);

    alert("Invitation created successfully!");
  };

  if (!workspace) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <h2 className="text-xl font-bold text-slate-800">
          Workspace not found
        </h2>

        <button
          onClick={() => navigate("/admin/workspaces")}
          className="text-blue-600 mt-4"
        >
          Back to Workspaces
        </button>
      </div>
    );
  }

  return (

    <div>

      {/* Back Button */}
      <button
        onClick={() => navigate("/admin/workspaces")}
        className="flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-5"
      >
        <ArrowLeft size={19} />
        Back to Workspaces
      </button>

      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">

        <div>

          <h1 className="text-2xl font-bold text-slate-800">
            {workspace.name}
          </h1>

          <p className="text-slate-500 mt-2">
            {workspace.description}
          </p>

        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          <Plus size={20} />
          Invite Members
        </button>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">

        <div className="bg-white rounded-xl p-5 border shadow-sm">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-slate-500 text-sm">
                Total Members
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {members.length}
              </h2>
            </div>

            <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
              <Users size={25} />
            </div>

          </div>

        </div>

        <div className="bg-white rounded-xl p-5 border shadow-sm">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-slate-500 text-sm">
                Total Projects
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {workspace.projects}
              </h2>
            </div>

            <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
              <FolderKanban size={25} />
            </div>

          </div>

        </div>

      </div>

      {/* Members Table */}
      <div className="bg-white rounded-xl border shadow-sm p-5 mb-6">

        <h2 className="text-lg font-bold text-slate-800 mb-5">
          Workspace Members
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left">

            <thead className="bg-slate-50 text-slate-500">

              <tr>
                <th className="p-3">Member Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
              </tr>

            </thead>

            <tbody>

              {members.map(member => (

                <tr key={member.id} className="border-b">

                  <td className="p-3 font-medium text-slate-800">
                    {member.name}
                  </td>

                  <td className="p-3 text-slate-500">
                    {member.email}
                  </td>

                  <td className="p-3">
                    {member.role}
                  </td>

                  <td className="p-3">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                      {member.status}
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Pending Invitations */}
      <div className="bg-white rounded-xl border shadow-sm p-5">

        <h2 className="text-lg font-bold text-slate-800 mb-5">
          Pending Invitations
        </h2>

        {invitations.length === 0 ? (

          <p className="text-slate-500 text-sm">
            No pending invitations.
          </p>

        ) : (

          invitations.map(invitation => (

            <div
              key={invitation.id}
              className="flex justify-between items-center border-b py-3"
            >

              <span className="text-slate-700">
                {invitation.email}
              </span>

              <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs">
                {invitation.status}
              </span>

            </div>

          ))

        )}

      </div>

      {/* Invite Modal */}
      {showInviteModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-xl p-6 w-full max-w-md">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-xl font-bold">
                Invite Workspace Member
              </h2>

              <button onClick={() => setShowInviteModal(false)}>
                <X size={22} />
              </button>

            </div>

            <form onSubmit={handleInvite}>

              <label className="block text-sm font-medium mb-2">
                Member Email Address
              </label>

              <div className="flex items-center border rounded-lg px-3">

                <Mail size={18} className="text-slate-400" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter member email"
                  className="w-full p-3 outline-none"
                  required
                />

              </div>

              <div className="flex justify-end gap-3 mt-6">

                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Send Invitation
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default WorkspaceDetails;
