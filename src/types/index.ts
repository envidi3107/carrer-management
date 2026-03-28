// Types for the task management app
export interface SubTask {
    id: string;
    name: string;
    hours: number;
    earnings: number;
}

export interface Project {
    id: string;
    name: string;
    description: string;
    tasks: SubTask[];
    createdAt: number;
}

export interface AppState {
    projects: Project[];
}
