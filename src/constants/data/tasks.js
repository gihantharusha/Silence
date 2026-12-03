const tasks = [
  {
    uid: "task_001",
    title: "Complete React lessons",
    content: "Learn useMemo and useCallback hooks.",
    createdDate: "2026-11-10",
    createdTime: "08:30 AM",
    isComplete: true,
    dueDate: "2026-11-12",
    dueTime: "06:00 PM"
  },
  {
    uid: "task_002",
    title: "Work on Silence.",
    content: "Improve the task management interface.",
    createdDate: "2026-11-11",
    createdTime: "09:15 AM",
    isComplete: false
  },
  {
    uid: "task_003",
    title: "Read a book",
    content: "Read at least 20 pages today.",
    createdDate: "2026-11-11",
    createdTime: "10:00 AM",
    isComplete: true,
    dueDate: "2026-11-13",
    dueTime: "08:00 PM"
  },
  {
    uid: "task_004",
    title: "Practice JavaScript",
    content: "Practice array methods and object manipulation.",
    createdDate: "2026-11-12",
    createdTime: "08:00 AM",
    isComplete: false
  },
  {
    uid: "task_005",
    title: "Update GitHub profile",
    content: "Add completed projects to GitHub profile.",
    createdDate: "2026-11-12",
    createdTime: "11:20 AM",
    isComplete: true,
    dueDate: "2026-11-14",
    dueTime: "05:30 PM"
  },
  {
    uid: "task_006",
    title: "Design new journal card",
    content: "Create a minimal design with mood-based colors.",
    createdDate: "2026-11-12",
    createdTime: "01:30 PM",
    isComplete: false
  },
  {
    uid: "task_007",
    title: "Learn CSS animations",
    content: "Understand transitions and keyframe animations.",
    createdDate: "2026-11-13",
    createdTime: "09:00 AM",
    isComplete: true,
    dueDate: "2026-11-15",
    dueTime: "04:00 PM"
  },
  {
    uid: "task_008",
    title: "Organize project folders",
    content: "Clean up unused files and organize components.",
    createdDate: "2026-11-13",
    createdTime: "10:45 AM",
    isComplete: false
  },
  {
    uid: "task_009",
    title: "Exercise",
    content: "Complete daily push-up workout.",
    createdDate: "2026-11-13",
    createdTime: "05:00 PM",
    isComplete: true,
    dueDate: "2026-11-13",
    dueTime: "06:00 PM"
  },
  {
    uid: "task_010",
    title: "Learn React Router",
    content: "Practice nested routes and navigation.",
    createdDate: "2026-11-14",
    createdTime: "08:30 AM",
    isComplete: false
  },
  {
    uid: "task_011",
    title: "Create portfolio website",
    content: "Build a personal portfolio using React.",
    createdDate: "2026-11-14",
    createdTime: "09:30 AM",
    isComplete: false
  },
  {
    uid: "task_012",
    title: "Watch programming tutorial",
    content: "Watch a JavaScript design patterns tutorial.",
    createdDate: "2026-11-14",
    createdTime: "02:00 PM",
    isComplete: true,
    dueDate: "2026-11-15",
    dueTime: "03:00 PM"
  },
  {
    uid: "task_013",
    title: "Improve English vocabulary",
    content: "Learn 10 new English words.",
    createdDate: "2026-11-15",
    createdTime: "08:00 AM",
    isComplete: false
  },
  {
    uid: "task_014",
    title: "Fix application bugs",
    content: "Fix issues in the task creation flow.",
    createdDate: "2026-11-15",
    createdTime: "10:30 AM",
    isComplete: false
  },
  {
    uid: "task_015",
    title: "Practice Photoshop",
    content: "Create a cinematic poster design.",
    createdDate: "2026-11-15",
    createdTime: "01:00 PM",
    isComplete: true,
    dueDate: "2026-11-16",
    dueTime: "02:00 PM"
  },
  {
    uid: "task_016",
    title: "Learn Firebase",
    content: "Explore Firestore queries and data filtering.",
    createdDate: "2026-11-15",
    createdTime: "03:15 PM",
    isComplete: false
  },
  {
    uid: "task_017",
    title: "Clean workspace",
    content: "Organize desktop files and development folders.",
    createdDate: "2026-11-16",
    createdTime: "07:30 AM",
    isComplete: true,
    dueDate: "2026-11-16",
    dueTime: "09:00 AM"
  },
  {
    uid: "task_018",
    title: "Build a new React component",
    content: "Create a reusable modal component.",
    createdDate: "2026-11-16",
    createdTime: "09:00 AM",
    isComplete: false
  },
  {
    uid: "task_019",
    title: "Plan weekly goals",
    content: "Write down the main goals for next week.",
    createdDate: "2026-11-16",
    createdTime: "10:00 AM",
    isComplete: false
  },
  {
    uid: "task_020",
    title: "Review completed work",
    content: "Review recent progress and identify improvements.",
    createdDate: "2026-11-16",
    createdTime: "11:30 AM",
    isComplete: true,
    dueDate: "2026-11-16",
    dueTime: "12:00 PM"
  }
];

export default tasks