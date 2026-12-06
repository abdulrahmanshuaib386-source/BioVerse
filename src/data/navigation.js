export const navigation = [
  {
    id: "overview",
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        path: "/dashboard",
        icon: "LayoutDashboard",
      },
      {
        label: "Courses",
        path: "/courses",
        icon: "BookOpen",
      },
      {
        label: "Disciplines",
        path: "/disciplines",
        icon: "Microscope",
      },
      {
        label: "Learning Pathways",
        path: "/pathways",
        icon: "Route",
      },
    ],
  },
  {
    id: "science-tools",
    title: "Science Tools",
    items: [
      {
        label: "Virtual Laboratory",
        path: "/laboratory",
        icon: "FlaskConical",
      },
      {
        label: "Sample Identification",
        path: "/identification",
        icon: "Dna",
      },
      {
        label: "Scientific Calculators",
        path: "/calculators",
        icon: "Calculator",
      },
      {
        label: "Assessments",
        path: "/assessments",
        icon: "ClipboardCheck",
      },
    ],
  },
  {
    id: "research",
    title: "Research & Discovery",
    items: [
      {
        label: "Research Centre",
        path: "/research",
        icon: "Search",
      },
      {
        label: "Digital Library",
        path: "/library",
        icon: "Library",
      },
      {
        label: "AI Science Tutor",
        path: "/ai-tutor",
        icon: "BrainCircuit",
      },
    ],
  },
  {
    id: "personal",
    title: "My Learning",
    items: [
      {
        label: "Achievements",
        path: "/achievements",
        icon: "Trophy",
      },
      {
        label: "Notifications",
        path: "/notifications",
        icon: "Bell",
      },
      {
        label: "My Profile",
        path: "/profile",
        icon: "UserRound",
      },
      {
        label: "Settings",
        path: "/settings",
        icon: "Settings",
      },
    ],
  },
];

export const adminNavigation = [
  {
    label: "Admin Dashboard",
    path: "/admin",
    icon: "ShieldCheck",
  },
  {
    label: "Content Management",
    path: "/admin/content",
    icon: "FilePenLine",
  },
  {
    label: "User Management",
    path: "/admin/users",
    icon: "Users",
  },
  {
    label: "Reports",
    path: "/admin/reports",
    icon: "ChartNoAxesCombined",
  },
  {
    label: "Platform Settings",
    path: "/admin/settings",
    icon: "SlidersHorizontal",
  },
];

export default navigation;