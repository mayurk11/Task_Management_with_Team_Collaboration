
/* =====================================
   TEAMTASK - CENTRAL DUMMY DATA
   ===================================== */

// 1. USERS
export const USERS = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@gmail.com",
    password: "admin123",
    role: "ADMIN",
    avatar: ""
  },
  {
    id: 2,
    name: "Mayur Kale",
    email: "mayur@gmail.com",
    password: "member123",
    role: "MEMBER",
    avatar: ""
  },
  {
    id: 3,
    name: "Soham Gurav",
    email: "soham@gmail.com",
    password: "member123",
    role: "MEMBER",
    avatar: ""
  },
  {
    id: 4,
    name: "Tejas Patil",
    email: "tejas@gmail.com",
    password: "member123",
    role: "MEMBER",
    avatar: ""
  },
  {
    id: 5,
    name: "Shanu",
    email: "shanu@gmail.com",
    password: "member123",
    role: "MEMBER",
    avatar: ""
  }
];


// 2. WORKSPACES
export const WORKSPACES = [
  {
    id: 1,
    name: "Development Team",
    description: "All development related projects.",
    ownerId: 1,
    createdAt: "2026-12-10"
  },
  {
    id: 2,
    name: "QA Team",
    description: "Testing and quality assurance.",
    ownerId: 1,
    createdAt: "2026-12-08"
  },
  {
    id: 3,
    name: "Design Team",
    description: "UI/UX and design related work.",
    ownerId: 1,
    createdAt: "2026-12-05"
  },
  {
    id: 4,
    name: "Marketing Team",
    description: "Marketing and promotional activities.",
    ownerId: 1,
    createdAt: "2026-12-04"
  }
];


// 3. WORKSPACE MEMBERS
export const WORKSPACE_MEMBERS = [
  { id: 1, workspaceId: 1, userId: 1, role: "ADMIN", status: "ACTIVE" },
  { id: 2, workspaceId: 1, userId: 2, role: "MEMBER", status: "ACTIVE" },
  { id: 3, workspaceId: 1, userId: 3, role: "MEMBER", status: "ACTIVE" },
  { id: 4, workspaceId: 1, userId: 4, role: "MEMBER", status: "ACTIVE" },
  { id: 5, workspaceId: 1, userId: 5, role: "MEMBER", status: "ACTIVE" },

  { id: 6, workspaceId: 2, userId: 1, role: "ADMIN", status: "ACTIVE" },
  { id: 7, workspaceId: 2, userId: 2, role: "MEMBER", status: "ACTIVE" },
  { id: 8, workspaceId: 2, userId: 3, role: "MEMBER", status: "ACTIVE" },
  { id: 9, workspaceId: 2, userId: 4, role: "MEMBER", status: "ACTIVE" },

  { id: 10, workspaceId: 3, userId: 1, role: "ADMIN", status: "ACTIVE" },
  { id: 11, workspaceId: 3, userId: 2, role: "MEMBER", status: "ACTIVE" },
  { id: 12, workspaceId: 3, userId: 5, role: "MEMBER", status: "ACTIVE" },

  { id: 13, workspaceId: 4, userId: 1, role: "ADMIN", status: "ACTIVE" },
  { id: 14, workspaceId: 4, userId: 2, role: "MEMBER", status: "ACTIVE" },
  { id: 15, workspaceId: 4, userId: 3, role: "MEMBER", status: "ACTIVE" }
];


// 4. PROJECTS
export const PROJECTS = [
  {
    id: 1,
    workspaceId: 1,
    name: "E-Commerce Platform",
    description: "Develop an online shopping application.",
    createdBy: 1,
    createdAt: "2026-12-10",
    progress: 75
  },
  {
    id: 2,
    workspaceId: 1,
    name: "College ERP System",
    description: "Manage student and college operations.",
    createdBy: 1,
    createdAt: "2026-12-09",
    progress: 60
  },
  {
    id: 3,
    workspaceId: 2,
    name: "Website Testing",
    description: "Perform testing of the company website.",
    createdBy: 1,
    createdAt: "2026-12-08",
    progress: 40
  },
  {
    id: 4,
    workspaceId: 4,
    name: "Marketing",
    description: "Perform testing of the company website.",
    createdBy: 1,
    createdAt: "2026-12-07",
    progress: 20
  }
];


// 5. TASK STATUS
export const TASK_STATUSES = [
  { label: "Pending", value: "PENDING" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Completed", value: "COMPLETED" }
];


// 6. TASK PRIORITIES
export const TASK_PRIORITIES = [
  { label: "Low", value: "LOW" },
  { label: "Medium", value: "MEDIUM" },
  { label: "High", value: "HIGH" }
];


// 7. TASKS
export const TASKS = [
  {
    id: 1,
    projectId: 4,
    title: "Design Login Page",
    description: "Create responsive login page UI.",
    priority: "HIGH",
    status: "IN_PROGRESS",
    dueDate: "2026-12-12",
    createdBy: 1
  },
  {
    id: 2,
    projectId: 4,
    title: "Create Database",
    description: "Design database tables for the application.",
    priority: "MEDIUM",
    status: "PENDING",
    dueDate: "2026-12-14",
    createdBy: 1
  },
  {
    id: 3,
    projectId: 4,
    title: "Develop API",
    description: "Develop REST APIs for user management.",
    priority: "HIGH",
    status: "COMPLETED",
    dueDate: "2026-12-10",
    createdBy: 1
  },
  {
    id: 4,
    projectId: 4,
    title: "Test Login Functionality",
    description: "Test login and validation functionality.",
    priority: "LOW",
    status: "PENDING",
    dueDate: "2026-12-16",
    createdBy: 1
  },
  {
    id: 5,
    projectId: 1,
    title: "Develop Product API",
    description: "Create product management APIs.",
    priority: "HIGH",
    status: "IN_PROGRESS",
    dueDate: "2026-12-15",
    createdBy: 1
  },
  {
    id: 6,
    projectId: 1,
    title: "Shopping Cart UI",
    description: "Develop shopping cart interface.",
    priority: "MEDIUM",
    status: "PENDING",
    dueDate: "2026-12-18",
    createdBy: 1
  },
  {
    id: 7,
    projectId: 2,
    title: "Student Registration",
    description: "Develop student registration functionality.",
    priority: "HIGH",
    status: "COMPLETED",
    dueDate: "2026-12-12",
    createdBy: 1
  },
  {
    id: 8,
    projectId: 3,
    title: "Website UI Testing",
    description: "Perform website UI testing.",
    priority: "LOW",
    status: "PENDING",
    dueDate: "2026-12-20",
    createdBy: 1
  }
];


// 8. TASK ASSIGNEES
export const TASK_ASSIGNEES = [
  { id: 1, taskId: 1, userId: 2 },
  { id: 2, taskId: 1, userId: 3 },

  { id: 3, taskId: 2, userId: 2 },
  { id: 4, taskId: 2, userId: 3 },

  { id: 5, taskId: 3, userId: 2 },
  { id: 6, taskId: 3, userId: 4 },

  { id: 7, taskId: 4, userId: 2 },

  { id: 8, taskId: 5, userId: 3 },
  { id: 9, taskId: 6, userId: 4 },
  { id: 10, taskId: 7, userId: 2 },
  { id: 11, taskId: 8, userId: 5 }
];


// 9. WORKSPACE INVITATIONS
export const INVITATIONS = [
  {
    id: 1,
    workspaceId: 1,
    email: "newmember@gmail.com",
    invitedBy: 1,
    status: "PENDING",
    createdAt: "2026-12-10"
  }
];


// 10. NOTIFICATIONS
export const NOTIFICATIONS = [
  {
    id: 1,
    userId: 2,
    type: "INVITATION",
    title: "Workspace Invitation",
    message: "You have been invited to join Development Team.",
    workspaceId: 1,
    invitationId: 1,
    isRead: false,
    status: "PENDING",
    createdAt: "2026-12-10"
  },
  {
    id: 2,
    userId: 2,
    type: "TASK",
    title: "New Task Assigned",
    message: "You have been assigned Design Login Page.",
    taskId: 1,
    isRead: false,
    createdAt: "2026-12-10"
  },
  {
    id: 3,
    userId: 2,
    type: "PROJECT",
    title: "Project Update",
    message: "E-Commerce Platform project has been updated.",
    projectId: 1,
    isRead: true,
    createdAt: "2026-12-09"
  },
  {
    id: 4,
    userId: 2,
    type: "TASK",
    title: "Task Status Updated",
    message: "Develop API task has been marked completed.",
    taskId: 3,
    isRead: true,
    createdAt: "2026-12-09"
  },
  {
    id: 5,
    userId: 1,
    type: "INVITATION",
    title: "Invitation Accepted",
    message: "Mayur Kale accepted the Development Team invitation.",
    workspaceId: 1,
    isRead: false,
    status: "PENDING",
    createdAt: "2026-12-10"
  },
  {
    id: 6,
    userId: 1,
    type: "PROJECT",
    title: "Project Update",
    message: "E-Commerce Platform project has been updated.",
    projectId: 1,
    isRead: true,
    createdAt: "2026-12-09"
  }
];


// =====================================
// 11. HELPER FUNCTIONS
// =====================================

// Get user by ID
export const getUserById = (userId) => {
  return USERS.find(user => user.id === Number(userId));
};


// Get workspace by ID
export const getWorkspaceById = (workspaceId) => {
  return WORKSPACES.find(
    workspace => workspace.id === Number(workspaceId)
  );
};


// Get project by ID
export const getProjectById = (projectId) => {
  return PROJECTS.find(
    project => project.id === Number(projectId)
  );
};


// Get members of a workspace
export const getWorkspaceMembers = (workspaceId) => {

  const memberships = WORKSPACE_MEMBERS.filter(
    member =>
      member.workspaceId === Number(workspaceId) &&
      member.status === "ACTIVE"
  );

  return memberships.map(member => ({
    ...getUserById(member.userId),
    workspaceRole: member.role,
    status: member.status === "ACTIVE" ? "Active" : member.status
  }));

};


// Get projects of a workspace
export const getWorkspaceProjects = (workspaceId) => {
  return PROJECTS.filter(
    project => project.workspaceId === Number(workspaceId)
  );
};


// Get tasks of a project
export const getProjectTasks = (projectId) => {
  return TASKS.filter(
    task => task.projectId === Number(projectId)
  );
};


// Get task assignees
export const getTaskAssignees = (taskId) => {

  const assignments = TASK_ASSIGNEES.filter(
    assignment => assignment.taskId === Number(taskId)
  );

  return assignments.map(
    assignment => getUserById(assignment.userId)
  ).filter(Boolean);

};


// Get tasks assigned to a user
export const getUserTasks = (userId) => {

  const assignments = TASK_ASSIGNEES.filter(
    assignment => assignment.userId === Number(userId)
  );

  return assignments.map(assignment => {

    const task = TASKS.find(
      task => task.id === assignment.taskId
    );

    if (!task) return null;

    const project = getProjectById(task.projectId);

    return {
      ...task,
      projectName: project?.name || "Unknown Project",
      assignees: getTaskAssignees(task.id)
    };

  }).filter(Boolean);

};


// Get notifications of a user
export const getUserNotifications = (userId) => {
  return NOTIFICATIONS.filter(
    notification => notification.userId === Number(userId)
  );
};


// Get dashboard task counts
export const getTaskSummary = (tasks) => {

  return {
    total: tasks.length,

    pending: tasks.filter(
      task => task.status === "PENDING"
    ).length,

    inProgress: tasks.filter(
      task => task.status === "IN_PROGRESS"
    ).length,

    completed: tasks.filter(
      task => task.status === "COMPLETED"
    ).length
  };

};


// =====================================
// 12. UI DATA HELPERS
// =====================================

export const formatDisplayDate = (date) => {
  if (!date) return "";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric"
  });
};

export const getWorkspaceSummaries = () => WORKSPACES.map(workspace => ({
  ...workspace,
  members: WORKSPACE_MEMBERS.filter(
    member => member.workspaceId === workspace.id && member.status === "ACTIVE"
  ).length,
  projects: PROJECTS.filter(project => project.workspaceId === workspace.id).length,
  createdAt: formatDisplayDate(workspace.createdAt)
}));

export const getProjectsForUI = () => PROJECTS.map(project => ({
  ...project,
  workspace: getWorkspaceById(project.workspaceId)?.name || "Unknown Workspace",
  createdAt: formatDisplayDate(project.createdAt)
}));

export const getTasksForUI = () => TASKS.map(task => {
  const project = getProjectById(task.projectId);
  const assignees = getTaskAssignees(task.id);
  return {
    ...task,
    project: project?.name || "Unknown Project",
    projectName: project?.name || "Unknown Project",
    assignee: assignees.map(user => user.name.split(" ")[0]).join(", ") || "Unassigned",
    assignees
  };
});

export const getUserTasksForUI = (userId) => getUserTasks(userId).map(task => ({
  ...task,
  project: task.projectName,
  assignee: task.assignees.map(user => user.name.split(" ")[0]).join(", ")
}));

export const getWorkspaceMembersForUI = (workspaceId) =>
  getWorkspaceMembers(workspaceId).map(member => ({
    ...member,
    status: member.status === "ACTIVE" ? "Active" : member.status
  }));

export const getNotificationsForUI = (userId) =>
  getUserNotifications(userId).map(notification => ({
    ...notification,
    date: formatDisplayDate(notification.createdAt)
  }));

export const getWorkspaceInvitationsForUI = (workspaceId) =>
  INVITATIONS
    .filter(invitation => invitation.workspaceId === Number(workspaceId))
    .map(invitation => ({
      ...invitation,
      status: invitation.status === "PENDING" ? "Pending" : invitation.status
    }));

export const DASHBOARD_PROJECTS = getProjectsForUI();
export const DASHBOARD_TASKS = getTasksForUI();
