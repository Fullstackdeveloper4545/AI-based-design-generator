// store.js
import { create } from "zustand";

interface Project {
  id: string;
  name: string;
  template: string;
  features: string[];
}

interface ProjectsStore {
  projects: Project[];
  currentProjectId: string | null;
  addProject: (template: string) => void;
  updateProject: (projectId: string, updatedProject: Partial<Project>) => void;
  deleteProject: (projectId: string) => void;
  setCurrentProject: (projectId: string) => void;
  addFeatureToProject: (projectId: string, feature: string) => void;
  removeFeatureFromProject: (projectId: string, feature: string) => void;
}

export const useProjectsStore = create<ProjectsStore>((set, get) => ({
  projects: [],
  currentProjectId: null,
  addProject: (template) => {
    const projectCount = get().projects.length + 1;
    const newProject = {
      id: Date.now().toString(),
      name: `Project ${projectCount}`,
      template: template,
      features: [],
    };
    set((state) => ({ projects: [...state.projects, newProject] }));
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "projects",
        JSON.stringify([...get().projects, newProject])
      );
    }
  },
  updateProject: (projectId, updatedProject) =>
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === projectId ? { ...project, ...updatedProject } : project
      ),
    })),
  deleteProject: (projectId) =>
    set((state) => ({
      projects: state.projects.filter((project) => project.id !== projectId),
    })),
  setCurrentProject: (projectId) => set({ currentProjectId: projectId }),
  addFeatureToProject: (projectId, feature) =>
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === projectId
          ? { ...project, features: [...project.features, feature] }
          : project
      ),
    })),
  removeFeatureFromProject: (projectId, feature) =>
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === projectId
          ? {
              ...project,
              features: project.features.filter((f) => f !== feature),
            }
          : project
      ),
    })),
}));
