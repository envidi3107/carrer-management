import React from 'react';
import type { Project } from '../types';
import { ProjectCard } from './ProjectCard';
import { Plus } from 'lucide-react';

interface ProjectListProps {
    projects: Project[];
    onSelectProject: (project: Project) => void;
    onAddProject: () => void;
    onEditProject: (project: Project) => void;
    onDeleteProject: (id: string) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({
    projects,
    onSelectProject,
    onAddProject,
    onEditProject,
    onDeleteProject,
}) => {
    const totalHours = projects.reduce(
        (sum, p) => sum + p.tasks.reduce((s, t) => s + t.hours, 0),
        0
    );
    const totalEarnings = projects.reduce(
        (sum, p) => sum + p.tasks.reduce((s, t) => s + t.earnings, 0),
        0
    );
    const totalTasks = projects.reduce((sum, p) => sum + p.tasks.length, 0);

    return (
        <div className="animate-fadeIn">
            {/* Header Section */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-white mb-6">
                    Quản lý công việc
                </h1>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-6 border border-blue-700">
                        <p className="text-sm text-blue-300 mb-1">Tổng dự án</p>
                        <p className="text-4xl font-bold text-blue-200">
                            {projects.length}
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-lg p-6 border border-green-700">
                        <p className="text-sm text-green-300 mb-1">
                            Tổng công việc
                        </p>
                        <p className="text-4xl font-bold text-green-200">
                            {totalTasks}
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-900 to-yellow-800 rounded-lg p-6 border border-yellow-700">
                        <p className="text-sm text-yellow-300 mb-1">
                            Tổng giờ làm
                        </p>
                        <p className="text-4xl font-bold text-yellow-200">
                            {totalHours.toFixed(1)}h
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-lg p-6 border border-purple-700">
                        <p className="text-sm text-purple-300 mb-1">
                            Tổng tiền
                        </p>
                        <p className="text-4xl font-bold text-purple-200">
                            ${totalEarnings.toFixed(2)}
                        </p>
                    </div>
                </div>

                {/* Add Project Button */}
                <button
                    onClick={onAddProject}
                    className="flex items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium shadow-soft hover:shadow-medium"
                >
                    <Plus size={20} />
                    Tạo dự án mới
                </button>
            </div>

            {/* Projects Grid */}
            {projects.length === 0 ? (
                <div className="text-center py-20 bg-gray-800 rounded-lg border border-gray-700">
                    <p className="text-gray-400 text-lg mb-4">
                        Chưa có dự án nào
                    </p>
                    <p className="text-gray-500">
                        Hãy tạo dự án đầu tiên để bắt đầu
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onSelect={onSelectProject}
                            onEdit={onEditProject}
                            onDelete={onDeleteProject}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
