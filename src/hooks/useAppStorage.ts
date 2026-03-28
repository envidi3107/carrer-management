import { useState, useEffect } from 'react';
import type { AppState, Project } from '../types';

const STORAGE_KEY = 'taskManagementApp';

const DEFAULT_STATE: AppState = {
    projects: [],
};

export const useAppStorage = () => {
    const [state, setState] = useState<AppState>(DEFAULT_STATE);
    const [isLoading, setIsLoading] = useState(true);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                setState(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Failed to load from localStorage:', error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Save to localStorage whenever state changes
    useEffect(() => {
        if (!isLoading) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            } catch (error) {
                console.error('Failed to save to localStorage:', error);
            }
        }
    }, [state, isLoading]);

    const addProject = (project: Omit<Project, 'id' | 'createdAt'>) => {
        const newProject: Project = {
            ...project,
            id: Date.now().toString(),
            createdAt: Date.now(),
        };
        setState((prev) => ({
            ...prev,
            projects: [newProject, ...prev.projects],
        }));
        return newProject;
    };

    const updateProject = (
        id: string,
        updates: Partial<Omit<Project, 'id' | 'createdAt'>>
    ) => {
        setState((prev) => ({
            ...prev,
            projects: prev.projects.map((p) =>
                p.id === id ? { ...p, ...updates } : p
            ),
        }));
    };

    const deleteProject = (id: string) => {
        setState((prev) => ({
            ...prev,
            projects: prev.projects.filter((p) => p.id !== id),
        }));
    };

    return {
        state,
        isLoading,
        addProject,
        updateProject,
        deleteProject,
    };
};
