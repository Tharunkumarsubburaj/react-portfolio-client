interface knowledge {
  feild: string;
}

interface teckStack {
  feild: string;
}

export interface ProjectData {
  id?: number;
  name?: string;
  breifExplanation: string;
  description: string;
  duration: string;
  gifAlt: string;
  gifUrl: string;
  imageAlt: string;
  imageUrl: string;
  link: string;
  liveLink: string;
  newKnowledge: knowledge[];
  technologies: teckStack[];
}

type ProjectStatus = "idle" | "loading" | "succeeded" | "failed";

export interface ProjectState {
  projectData: ProjectData | null;
  status: ProjectStatus;
  error: string | null;
}
