import React from 'react';
import type { Project } from '../types';
import { ProjectCard } from './ProjectCard';
import { Plus, Cpu, Clock, DollarSign, FolderGit2, Activity } from 'lucide-react';
import { formatTime, formatCurrency } from '../utils/format';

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

    const stats = [
        {
            label: 'Tổng dự án',
            value: projects.length,
            icon: FolderGit2,
            variant: 'cyan',
            suffix: '',
        },
        {
            label: 'Tổng công việc',
            value: totalTasks,
            icon: Activity,
            variant: 'green',
            suffix: '',
        },
        {
            label: 'Tổng thời gian',
            value: formatTime(Math.round(totalHours * 3600)),
            icon: Clock,
            variant: 'amber',
            suffix: '',
        },
        {
            label: 'Tổng thu nhập',
            value: formatCurrency(totalEarnings),
            icon: DollarSign,
            variant: 'purple',
            suffix: ' VNĐ',
        },
    ];

    const variantMap: Record<string, { card: string; icon: string; value: string; badge: string }> = {
        cyan: {
            card: 'stat-card stat-card-cyan',
            icon: '#38bdf8',
            value: '#38bdf8',
            badge: 'tech-badge tech-badge-cyan',
        },
        green: {
            card: 'stat-card stat-card-green',
            icon: '#22c55e',
            value: '#22c55e',
            badge: 'tech-badge tech-badge-green',
        },
        amber: {
            card: 'stat-card stat-card-amber',
            icon: '#fbbf24',
            value: '#fbbf24',
            badge: 'tech-badge tech-badge-amber',
        },
        purple: {
            card: 'stat-card stat-card-purple',
            icon: '#a78bfa',
            value: '#a78bfa',
            badge: 'tech-badge tech-badge-purple',
        },
    };

    return (
        <div className="animate-fadeIn">
            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map((stat) => {
                    const vm = variantMap[stat.variant];
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className={vm.card}>
                            <div className="flex items-start justify-between mb-3">
                                <p className="text-xs font-medium" style={{ color: '#64748b', fontFamily: 'DM Sans, sans-serif' }}>
                                    {stat.label}
                                </p>
                                <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                                    style={{ background: `rgba(${stat.variant === 'cyan' ? '56,189,248' : stat.variant === 'green' ? '34,197,94' : stat.variant === 'amber' ? '251,191,36' : '167,139,250'}, 0.1)` }}>
                                    <Icon size={14} style={{ color: vm.icon }} />
                                </div>
                            </div>
                            <p className="text-3xl font-bold truncate" title={`${stat.value}${stat.suffix}`}
                                style={{ fontFamily: 'Space Grotesk, sans-serif', color: vm.value }}>
                                {stat.value}{stat.suffix}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Header + Actions */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-1 h-6 rounded-full" style={{ background: 'linear-gradient(180deg, #38bdf8, #22c55e)' }} />
                    <h2 className="text-2xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#f1f5f9' }}>
                        Danh sách dự án
                    </h2>
                    <div className="tech-badge tech-badge-cyan">
                        <Cpu size={9} />
                        {projects.length} PROJECTS
                    </div>
                </div>
                <button
                    id="btn-add-project"
                    onClick={onAddProject}
                    className="btn-tech-primary"
                >
                    <Plus size={16} />
                    Tạo dự án mới
                </button>
            </div>

            {/* Projects Grid */}
            {projects.length === 0 ? (
                <div className="tech-card corner-decorator text-center py-20">
                    <div className="flex items-center justify-center mb-6">
                        <div className="w-16 h-16 rounded-full flex items-center justify-center"
                            style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.2)' }}>
                            <FolderGit2 size={28} style={{ color: 'rgba(56,189,248,0.5)' }} />
                        </div>
                    </div>
                    <p className="text-lg font-semibold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#475569' }}>
                        Chưa có dự án nào
                    </p>
                    <p className="text-sm mb-6" style={{ color: '#334155', fontFamily: 'JetBrains Mono, monospace' }}>
                        $ mkdir new-project && cd new-project
                    </p>
                    <button
                        onClick={onAddProject}
                        className="btn-tech-secondary"
                    >
                        <Plus size={16} />
                        Tạo dự án đầu tiên
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
                            className="animate-slideUp"
                        >
                            <ProjectCard
                                project={project}
                                onSelect={onSelectProject}
                                onEdit={onEditProject}
                                onDelete={onDeleteProject}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
