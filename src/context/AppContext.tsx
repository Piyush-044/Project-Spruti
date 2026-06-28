"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Role = "student" | "teacher";
type Theme = "dark" | "light";

export interface Course {
  title: string;
  progress: number;
  icon: string;
  color: string;
  next: string;
}

export interface Mission {
  id: number;
  title: string;
  xp: number;
  progress: number;
  icon: string;
  color: string;
  done: boolean;
}

export interface StudentData {
  name: string;
  email: string;
  level: number;
  xp: number;
  streak: number;
  energy: number;
  focus: number;
  burnoutRisk: number;
  burnout: "Low" | "Medium" | "High" | "Critical";
  status: "excellent" | "good" | "warning" | "critical";
  avatar: string;
  color: string;
  courses: Course[];
  missions: Mission[];
}

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  
  // User states
  isLoggedIn: boolean;
  currentUser: StudentData | null;
  studentsList: StudentData[];
  
  // Actions
  login: (name: string, email: string, role: Role) => void;
  logout: () => void;
  completeMission: (id: number) => void;
  updateStudentProgress: (name: string, updatedFields: Partial<StudentData>) => void;
}

const DEFAULT_COURSES: Course[] = [
  { title: "SQL & Database Design", progress: 10, icon: "🗄️", color: "#3b82f6", next: "Normalization" },
  { title: "React.js Fundamentals", progress: 0, icon: "⚛️", color: "#8b5cf6", next: "Hooks & Context" },
  { title: "Data Structures & Algorithms", progress: 0, icon: "📊", color: "#06b6d4", next: "Binary Trees" },
];

const DEFAULT_MISSIONS: Mission[] = [
  { id: 1, title: "Complete SQL Quiz", xp: 50, progress: 0, icon: "⚡", color: "#3b82f6", done: false },
  { id: 2, title: "Study 30 Minutes", xp: 30, progress: 0, icon: "📚", color: "#8b5cf6", done: false },
  { id: 3, title: "Write Reflection", xp: 20, progress: 0, icon: "📝", color: "#06b6d4", done: false },
  { id: 4, title: "Help One Peer", xp: 40, progress: 0, icon: "🤝", color: "#10b981", done: false },
];

const INITIAL_STUDENTS: StudentData[] = [
  {
    name: "Rahul Sharma",
    email: "rahul@university.edu",
    level: 7,
    xp: 2450,
    streak: 15,
    energy: 86,
    focus: 92,
    burnoutRisk: 12,
    burnout: "Low",
    status: "excellent",
    avatar: "RS",
    color: "#10b981",
    courses: [
      { title: "SQL & Database Design", progress: 78, icon: "🗄️", color: "#3b82f6", next: "Normalization" },
      { title: "React.js Fundamentals", progress: 55, icon: "⚛️", color: "#8b5cf6", next: "Hooks & Context" },
      { title: "Data Structures & Algorithms", progress: 42, icon: "📊", color: "#06b6d4", next: "Binary Trees" },
    ],
    missions: [
      { id: 1, title: "Complete SQL Quiz", xp: 50, progress: 100, icon: "⚡", color: "#3b82f6", done: true },
      { id: 2, title: "Study 30 Minutes", xp: 30, progress: 100, icon: "📚", color: "#8b5cf6", done: true },
      { id: 3, title: "Write Reflection", xp: 20, progress: 0, icon: "📝", color: "#06b6d4", done: false },
      { id: 4, title: "Help One Peer", xp: 40, progress: 0, icon: "🤝", color: "#10b981", done: false },
    ]
  },
  {
    name: "Priya Singh",
    email: "priya@university.edu",
    level: 5,
    xp: 1800,
    streak: 8,
    energy: 72,
    focus: 78,
    burnoutRisk: 45,
    burnout: "Medium",
    status: "good",
    avatar: "PS",
    color: "#3b82f6",
    courses: [
      { title: "SQL & Database Design", progress: 40, icon: "🗄️", color: "#3b82f6", next: "Joins" },
      { title: "React.js Fundamentals", progress: 30, icon: "⚛️", color: "#8b5cf6", next: "Components" },
      { title: "Data Structures & Algorithms", progress: 15, icon: "📊", color: "#06b6d4", next: "Stacks" },
    ],
    missions: DEFAULT_MISSIONS
  },
  {
    name: "Aman Verma",
    email: "aman@university.edu",
    level: 3,
    xp: 900,
    streak: 2,
    energy: 45,
    focus: 52,
    burnoutRisk: 72,
    burnout: "High",
    status: "warning",
    avatar: "AV",
    color: "#f97316",
    courses: [
      { title: "SQL & Database Design", progress: 20, icon: "🗄️", color: "#3b82f6", next: "Insert Statements" },
      { title: "React.js Fundamentals", progress: 10, icon: "⚛️", color: "#8b5cf6", next: "Props" },
      { title: "Data Structures & Algorithms", progress: 5, icon: "📊", color: "#06b6d4", next: "Arrays" },
    ],
    missions: DEFAULT_MISSIONS
  },
  {
    name: "Riya Patel",
    email: "riya@university.edu",
    level: 2,
    xp: 450,
    streak: 0,
    energy: 28,
    focus: 35,
    burnoutRisk: 91,
    burnout: "Critical",
    status: "critical",
    avatar: "RP",
    color: "#f43f5e",
    courses: [
      { title: "SQL & Database Design", progress: 10, icon: "🗄️", color: "#3b82f6", next: "Select Statements" },
      { title: "React.js Fundamentals", progress: 5, icon: "⚛️", color: "#8b5cf6", next: "Setup" },
      { title: "Data Structures & Algorithms", progress: 0, icon: "📊", color: "#06b6d4", next: "Complexity" },
    ],
    missions: DEFAULT_MISSIONS
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<Role>("student");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentsList, setStudentsList] = useState<StudentData[]>(INITIAL_STUDENTS);
  const [currentUser, setCurrentUser] = useState<StudentData | null>(null);

  useEffect(() => {
    // Load persisted theme/role
    const storedTheme = localStorage.getItem("spurti-theme") as Theme;
    if (storedTheme) {
      setThemeState(storedTheme);
      applyTheme(storedTheme);
    } else {
      applyTheme("dark");
    }

    const storedRole = localStorage.getItem("spurti-role") as Role;
    if (storedRole) setRoleState(storedRole);

    // Load persisted student database
    const storedList = localStorage.getItem("spurti-students");
    let currentList = INITIAL_STUDENTS;
    if (storedList) {
      try {
        currentList = JSON.parse(storedList);
        setStudentsList(currentList);
      } catch (e) {
        console.error(e);
      }
    } else {
      localStorage.setItem("spurti-students", JSON.stringify(INITIAL_STUDENTS));
    }

    // Load persisted active session
    const storedActiveUser = localStorage.getItem("spurti-active-user");
    if (storedActiveUser) {
      const active = currentList.find(s => s.name === storedActiveUser);
      if (active) {
        setCurrentUser(active);
        setIsLoggedIn(true);
      }
    }
  }, []);

  const applyTheme = (t: Theme) => {
    const root = window.document.documentElement;
    if (t === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  };

  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem("spurti-theme", t);
    applyTheme(t);
  };

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  };

  const setRole = (r: Role) => {
    setRoleState(r);
    localStorage.setItem("spurti-role", r);
  };

  const login = (name: string, email: string, r: Role) => {
    const defaultName = name.trim() || (r === "student" ? "Rahul Sharma" : "Professor Nair");
    
    setRole(r);
    setIsLoggedIn(true);

    if (r === "student") {
      // Find or create student
      setStudentsList(prevList => {
        let student = prevList.find(s => s.name.toLowerCase() === defaultName.toLowerCase());
        
        if (!student) {
          student = {
            name: defaultName,
            email: email || `${defaultName.replace(/\s+/g, "").toLowerCase()}@university.edu`,
            level: 1,
            xp: 0,
            streak: 0,
            energy: 60,
            focus: 60,
            burnoutRisk: 30,
            burnout: "Low",
            status: "good",
            avatar: defaultName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
            color: "#3b82f6",
            courses: DEFAULT_COURSES,
            missions: DEFAULT_MISSIONS,
          };
          const newList = [...prevList, student];
          localStorage.setItem("spurti-students", JSON.stringify(newList));
          setCurrentUser(student);
          localStorage.setItem("spurti-active-user", defaultName);
          return newList;
        } else {
          setCurrentUser(student);
          localStorage.setItem("spurti-active-user", student.name);
          return prevList;
        }
      });
    } else {
      // Teacher role
      setCurrentUser(null);
      localStorage.removeItem("spurti-active-user");
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setRole("student");
    localStorage.removeItem("spurti-active-user");
    localStorage.removeItem("spurti-role");
  };

  const updateStudentProgress = (studentName: string, updatedFields: Partial<StudentData>) => {
    setStudentsList(prevList => {
      const newList = prevList.map(s => {
        if (s.name.toLowerCase() === studentName.toLowerCase()) {
          const updated = { ...s, ...updatedFields };
          // Sync active user if it is this student
          if (currentUser && currentUser.name.toLowerCase() === studentName.toLowerCase()) {
            setCurrentUser(updated);
          }
          return updated;
        }
        return s;
      });
      localStorage.setItem("spurti-students", JSON.stringify(newList));
      return newList;
    });
  };

  const completeMission = (id: number) => {
    if (!currentUser) return;
    
    const updatedMissions = currentUser.missions.map(m => {
      if (m.id === id && !m.done) {
        return { ...m, done: true, progress: 100 };
      }
      return m;
    });

    const mission = currentUser.missions.find(m => m.id === id);
    const addedXP = mission ? mission.xp : 0;
    const newXP = currentUser.xp + addedXP;
    
    const nextLevelThreshold = currentUser.level * 500;
    let newLevel = currentUser.level;
    if (newXP >= nextLevelThreshold) {
      newLevel += 1;
    }

    updateStudentProgress(currentUser.name, {
      xp: newXP,
      level: newLevel,
      missions: updatedMissions,
    });
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        theme,
        setTheme,
        toggleTheme,
        isLoggedIn,
        currentUser,
        studentsList,
        login,
        logout,
        completeMission,
        updateStudentProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
