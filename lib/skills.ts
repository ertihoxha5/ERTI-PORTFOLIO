export type SkillGroup =
  | "Frontend"
  | "Backend"
  | "Data"
  | "3D"
  | "Mobile"
  | "Tools"
  | "Design"
  | "Language";

export interface SkillItem {
  name: string;
  group: SkillGroup;
}

/** Skills evidenced by the CV, internships, and the projects in this portfolio. */
export const skills: SkillItem[] = [
  { name: "React", group: "Frontend" },
  { name: "Next.js", group: "Frontend" },
  { name: "TypeScript", group: "Language" },
  { name: "JavaScript", group: "Language" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "Zustand", group: "Frontend" },
  { name: "Three.js", group: "3D" },
  { name: "React Three Fiber", group: "3D" },
  { name: "Node.js", group: "Backend" },
  { name: "Express", group: "Backend" },
  { name: "REST APIs", group: "Backend" },
  { name: "Socket.IO", group: "Backend" },
  { name: "PHP", group: "Backend" },
  { name: "MySQL", group: "Data" },
  { name: "PostgreSQL", group: "Data" },
  { name: "MongoDB", group: "Data" },
  { name: "React Native", group: "Mobile" },
  { name: "Java", group: "Language" },
  { name: "C#", group: "Language" },
  { name: "Git & GitHub", group: "Tools" },
  { name: "Docker", group: "Tools" },
  { name: "WordPress", group: "Tools" },
  { name: "Photoshop", group: "Design" },
  { name: "Illustrator", group: "Design" },
  { name: "UI / UX", group: "Design" },
];
