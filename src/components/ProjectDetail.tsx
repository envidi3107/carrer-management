import React, { useState } from 'react';
import type { Project, SubTask } from '../types';
import { ArrowLeft, Plus } from 'lucide-react';
import { TaskList } from './TaskList';
import { TaskForm } from './TaskForm';

interface ProjectDetailProps {
    project: Project;
    onBack: () => void;
    onUpdateProject: (id: string, tasks: SubTask[]) => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({
    project,
    onBack,
    onUpdateProject,
}) => {
    const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<SubTask | undefined>(
        undefined
    );
    const [tasks, setTasks] = useState<SubTask[]>(project.tasks);

    const handleAddOrUpdateTask = (data: {
        name: string;
        hours: number;
        earnings: number;
    }) => {
        let newTasks: SubTask[];

        if (editingTask) {
            // Update existing task
            newTasks = tasks.map((t) =>
                t.id === editingTask.id ? { ...t, ...data } : t
            );
        } else {
            // Add new task
            newTasks = [
                ...tasks,
                {
                    id: Date.now().toString(),
                    ...data,
                },
            ];
        }

        setTasks(newTasks);
        onUpdateProject(project.id, newTasks);
        setEditingTask(undefined);
        setIsTaskFormOpen(false);
    };

    const handleEditTask = (task: SubTask) => {
        setEditingTask(task);
        setIsTaskFormOpen(true);
    };

    const handleDeleteTask = (taskId: string) => {
        const newTasks = tasks.filter((t) => t.id !== taskId);
        setTasks(newTasks);
        onUpdateProject(project.id, newTasks);
    };

    const handleUpdateTaskHours = (taskId: string, hoursToAdd: number) => {
        const newTasks = tasks.map((t) =>
            t.id === taskId ? { ...t, hours: t.hours + hoursToAdd } : t
        );
        setTasks(newTasks);
        onUpdateProject(project.id, newTasks);
    };

    const handleCloseForm = () => {
        setIsTaskFormOpen(false);
        setEditingTask(undefined);
    };

    return (
        <div className="animate-slideIn">
            {/* Header */}
            <div className="mb-6">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-4 transition-colors"
                >
                    <ArrowLeft size={20} />
                    Quay lại
                </button>

                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 border border-blue-500 text-white rounded-lg p-6">
                    <h1 className="text-3xl font-bold mb-2">{project.name}</h1>
                    <p className="text-blue-200">{project.description}</p>
                </div>
            </div>

            {/* Action Button */}
            <div className="mb-6">
                <button
                    onClick={() => {
                        setEditingTask(undefined);
                        setIsTaskFormOpen(true);
                    }}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                    <Plus size={20} />
                    Thêm công việc
                </button>
            </div>

            {/* Task List */}
            <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-soft p-6">
                <h2 className="text-2xl font-bold text-white mb-6">
                    Danh sách công việc
                </h2>
                <TaskList
                    tasks={tasks}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                    onUpdateHours={handleUpdateTaskHours}
                />
            </div>

            {/* Task Form Modal */}
            <TaskForm
                task={editingTask}
                isOpen={isTaskFormOpen}
                onClose={handleCloseForm}
                onSubmit={handleAddOrUpdateTask}
            />
        </div>
    );
};
