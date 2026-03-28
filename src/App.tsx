import { useState } from 'react';
import type { Project } from './types';
import { ProjectList, ProjectDetail, ProjectForm } from './components';
import { useAppStorage } from './hooks/useAppStorage';

type ViewType = 'list' | 'detail';

function App() {
    const { state, isLoading, addProject, updateProject, deleteProject } =
        useAppStorage();
    const [currentView, setCurrentView] = useState<ViewType>('list');
    const [selectedProject, setSelectedProject] = useState<Project | null>(
        null
    );
    const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | undefined>(
        undefined
    );

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-gray-700 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-300 font-medium">
                        Đang tải dữ liệu...
                    </p>
                </div>
            </div>
        );
    }

    const handleSelectProject = (project: Project) => {
        setSelectedProject(project);
        setCurrentView('detail');
    };

    const handleBackToList = () => {
        setCurrentView('list');
        setSelectedProject(null);
    };

    const handleAddProject = () => {
        setEditingProject(undefined);
        setIsProjectFormOpen(true);
    };

    const handleEditProject = (project: Project) => {
        setEditingProject(project);
        setIsProjectFormOpen(true);
    };

    const handleSubmitProject = (data: {
        name: string;
        description: string;
    }) => {
        if (editingProject) {
            updateProject(editingProject.id, {
                name: data.name,
                description: data.description,
                tasks: editingProject.tasks,
            });
        } else {
            addProject({
                name: data.name,
                description: data.description,
                tasks: [],
            });
        }
    };

    const handleUpdateProjectTasks = (projectId: string, tasks: any[]) => {
        const project = state.projects.find((p) => p.id === projectId);
        if (project) {
            updateProject(projectId, {
                name: project.name,
                description: project.description,
                tasks,
            });
            // Update the selected project if it's the one being edited
            if (selectedProject?.id === projectId) {
                setSelectedProject({
                    ...selectedProject,
                    tasks,
                });
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                {currentView === 'list' ? (
                    <ProjectList
                        projects={state.projects}
                        onSelectProject={handleSelectProject}
                        onAddProject={handleAddProject}
                        onEditProject={handleEditProject}
                        onDeleteProject={deleteProject}
                    />
                ) : selectedProject ? (
                    <ProjectDetail
                        project={selectedProject}
                        onBack={handleBackToList}
                        onUpdateProject={handleUpdateProjectTasks}
                    />
                ) : null}
            </main>

            {/* Project Form Modal */}
            <ProjectForm
                project={editingProject}
                isOpen={isProjectFormOpen}
                onClose={() => {
                    setIsProjectFormOpen(false);
                    setEditingProject(undefined);
                }}
                onSubmit={handleSubmitProject}
            />

            {/* Footer */}
            <footer className="mt-12 py-6 border-t border-gray-700 bg-gray-900 text-center text-gray-400">
                <p>
                    © 2024 Quản lý công việc cá nhân - Xây dựng bằng React +
                    TailwindCSS
                </p>
            </footer>
        </div>
    );
}

export default App;
