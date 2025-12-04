import { ProjectCardProps } from "@/components/ProjectCard";

export const projects: ProjectCardProps[] = [
  {
    projectDemoImage: "/projects/project_one.png",
    projectTitle: "draftdb",
    projectDescription:
      "DraftDB is a modern, visual database schema designer that enables developers to create tables, define properties, and establish relationships through an intuitive interactive interface.",
    projectTags: [
      { name: "Next.js", icon: "IconBrandNextjs" },
      { name: "TypeScript", icon: "IconBrandTypescript" },
      { name: "Tailwind CSS", icon: "IconBrandTailwind" },
      { name: "React Flow", icon: "IconWorkflow" },
      { name: "React", icon: "IconBrandReact" },
      { name: "Zustand", icon: "IconDatabase" },
    ],
    liveLink: "https://draftdb.vercel.app/",
    repoLink: "https://github.com/TheSoumenMondal/draftdb",
  },
  {
    projectDemoImage: "/projects/project_two.png",
    projectTitle: "picode",
    projectDescription: "picode is a beautifully designed, modern code snippet generation tool that allows users to create unlimited code snippets in various programming languages for free.",
    projectTags: [
      { name: "React", icon: "IconBrandReact" },
      { name: "Next.js", icon: "IconBrandNextjs" },
      { name: "TypeScript", icon: "IconBrandTypescript" },
      { name: "Tailwind CSS", icon: "IconBrandTailwind" },
    ],
    liveLink: "https://picode-sand.vercel.app",
    repoLink: "https://github.com/TheSoumenMondal/picode"
  }
];
