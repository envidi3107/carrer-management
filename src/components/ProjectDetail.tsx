import React, { useState } from 'react';
import type { Project, SubTask } from '../types';
import { ArrowLeft, Plus, Terminal, Clock, DollarSign, Layers } from 'lucide-react';
import { TaskList } from './TaskList';
import { TaskForm } from './TaskForm';
import { formatTime, formatCurrency } from '../utils/format';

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
    const [editingTask, setEditingTask] = useState<SubTask | undefined>(undefined);
    const [tasks, setTasks] = useState<SubTask[]>(project.tasks);

    const handleAddOrUpdateTask = (data: {
        name: string;
        hours: number;
        earnings: number;
    }) => {
        let newTasks: SubTask[];
        if (editingTask) {
            newTasks = tasks.map((t) =>
                t.id === editingTask.id ? { ...t, ...data } : t
            );
        } else {
            newTasks = [
                ...tasks,
                { id: Date.now().toString(), ...data },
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

    const totalHours = tasks.reduce((s, t) => s + t.hours, 0);
    const totalEarnings = tasks.reduce((s, t) => s + t.earnings, 0);

    return (
        <div className="animate-slideIn">
            {/* Back button */}
            <button
                onClick={onBack}
                className="flex items-center gap-2 mb-6 text-sm font-medium transition-colors duration-200 cursor-pointer"
                style={{ color: '#64748b', fontFamily: 'DM Sans, sans-serif' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#38bdf8')}
                onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}
            >
                <ArrowLeft size={16} />
                Quay lại danh sách
            </button>

            {/* Project Header Banner */}
            <div className="tech-card corner-decorator mb-6 p-6 overflow-hidden relative"
                style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(34,197,94,0.05) 50%, rgba(167,139,250,0.05) 100%)' }}>
                {/* Decorative circuit pattern */}
                <div className="absolute right-0 top-0 bottom-0 w-32 opacity-5 pointer-events-none"
                    style={{ backgroundImage: 'repeating-linear-gradient(0deg, #38bdf8 0, #38bdf8 1px, transparent 1px, transparent 20px), repeating-linear-gradient(90deg, #38bdf8 0, #38bdf8 1px, transparent 1px, transparent 20px)' }}>
                </div>

                <div className="flex items-start justify-between relative z-10">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="tech-badge tech-badge-cyan">
                                <Terminal size={9} />
                                PROJECT
                            </div>
                            <span className="text-xs" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#334155' }}>
                                #{project.id.slice(0, 8)}
                            </span>
                        </div>
                        <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#f1f5f9' }}>
                            {project.name}
                        </h1>
                        <p className="text-sm" style={{ color: '#64748b' }}>
                            {project.description || 'Chưa có mô tả'}
                        </p>
                    </div>

                    {/* Mini stats */}
                    <div className="flex gap-3 ml-6">
                        <div className="text-right">
                            <div className="flex items-center gap-1 justify-end mb-1">
                                <Layers size={11} style={{ color: '#38bdf8' }} />
                                <p className="text-xs" style={{ color: '#64748b', fontSize: '11px' }}>Tasks</p>
                            </div>
                            <p className="font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#38bdf8', fontSize: '22px' }}>
                                {tasks.length}
                            </p>
                        </div>
                        <div className="w-px self-stretch" style={{ background: 'rgba(56,189,248,0.1)' }} />
                        <div className="text-right">
                            <div className="flex items-center gap-1 justify-end mb-1">
                                <Clock size={11} style={{ color: '#22c55e' }} />
                                <p className="text-xs" style={{ color: '#64748b', fontSize: '11px' }}>Giờ</p>
                            </div>
                            <p className="font-bold truncate max-w-[90px]" title={formatTime(Math.round(totalHours * 3600))}
                                style={{ fontFamily: 'JetBrains Mono, monospace', color: '#22c55e', fontSize: '14px' }}>
                                {formatTime(Math.round(totalHours * 3600))}
                            </p>
                        </div>
                        <div className="w-px self-stretch" style={{ background: 'rgba(56,189,248,0.1)' }} />
                        <div className="text-right">
                            <div className="flex items-center gap-1 justify-end mb-1">
                                <DollarSign size={11} style={{ color: '#a78bfa' }} />
                                <p className="text-xs" style={{ color: '#64748b', fontSize: '11px' }}>VNĐ</p>
                            </div>
                            <p className="font-bold truncate max-w-[110px]" title={`${formatCurrency(totalEarnings)} VNĐ`}
                                style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#a78bfa', fontSize: '14px' }}>
                                {formatCurrency(totalEarnings)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Task Button */}
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                    <div className="w-1 h-6 rounded-full" style={{ background: 'linear-gradient(180deg, #38bdf8, #22c55e)' }} />
                    <h2 className="text-lg font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#f1f5f9' }}>
                        Công việc
                    </h2>
                </div>
                <button
                    id="btn-add-task"
                    onClick={() => {
                        setEditingTask(undefined);
                        setIsTaskFormOpen(true);
                    }}
                    className="btn-tech-primary"
                    style={{ padding: '8px 18px', fontSize: '13px' }}
                >
                    <Plus size={15} />
                    Thêm công việc
                </button>
            </div>

            {/* Task List */}
            <div className="tech-card" style={{ padding: '24px' }}>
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
