import React from 'react';
import type { Project } from '../types';
import { Trash2, Edit2 } from 'lucide-react';

interface ProjectCardProps {
    project: Project;
    onSelect: (project: Project) => void;
    onEdit: (project: Project) => void;
    onDelete: (id: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
    project,
    onSelect,
    onEdit,
    onDelete,
}) => {
    const totalHours = project.tasks.reduce((sum, task) => sum + task.hours, 0);
    const totalEarnings = project.tasks.reduce(
        (sum, task) => sum + task.earnings,
        0
    );
    const taskCount = project.tasks.length;

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (window.confirm('Bạn có chắc muốn xóa dự án này?')) {
            onDelete(project.id);
        }
    };

    const handleEdit = (e: React.MouseEvent) => {
        e.stopPropagation();
        onEdit(project);
    };

    return (
        <div
            onClick={() => onSelect(project)}
            className="bg-gray-800 border border-gray-700 rounded-lg shadow-soft hover:shadow-medium transition-all duration-300 p-6 cursor-pointer hover:translate-y-[-2px] animate-slideUp hover:border-gray-600"
        >
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-white flex-1">
                    {project.name}
                </h3>
                <div className="flex gap-2">
                    <button
                        onClick={handleEdit}
                        className="p-2 hover:bg-blue-900 rounded-lg transition-colors"
                        title="Chỉnh sửa"
                    >
                        <Edit2 size={18} className="text-blue-400" />
                    </button>
                    <button
                        onClick={handleDelete}
                        className="p-2 hover:bg-red-900 rounded-lg transition-colors"
                        title="Xóa"
                    >
                        <Trash2 size={18} className="text-red-400" />
                    </button>
                </div>
            </div>

            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                {project.description}
            </p>

            <div className="grid grid-cols-3 gap-3">
                <div className="bg-blue-900 rounded-lg p-3 border border-blue-800">
                    <p className="text-xs text-blue-300 mb-1">Số công việc</p>
                    <p className="text-xl font-bold text-blue-200">
                        {taskCount}
                    </p>
                </div>
                <div className="bg-green-900 rounded-lg p-3 border border-green-800">
                    <p className="text-xs text-green-300 mb-1">Tổng giờ</p>
                    <p className="text-xl font-bold text-green-200">
                        {totalHours.toFixed(1)}h
                    </p>
                </div>
                <div className="bg-purple-900 rounded-lg p-3 border border-purple-800">
                    <p className="text-xs text-purple-300 mb-1">Tổng tiền</p>
                    <p className="text-xl font-bold text-purple-200">
                        ${totalEarnings.toFixed(2)}
                    </p>
                </div>
            </div>
        </div>
    );
};
