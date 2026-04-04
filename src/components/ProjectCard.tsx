import React from 'react';
import type { Project } from '../types';
import { Trash2, Edit2, Clock, DollarSign, Layers, ArrowRight, GitBranch } from 'lucide-react';
import { formatTime, formatCurrency } from '../utils/format';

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
            className="tech-card cursor-pointer group"
            style={{ padding: '20px' }}
        >
            {/* Card Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.15), rgba(34,197,94,0.1))', border: '1px solid rgba(56,189,248,0.2)' }}>
                        <GitBranch size={16} style={{ color: '#38bdf8' }} />
                    </div>
                    <div className="min-w-0">
                        <h3 className="font-semibold truncate"
                            style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#f1f5f9', fontSize: '17px' }}>
                            {project.name}
                        </h3>
                        <div className="tech-badge tech-badge-green mt-1" style={{ fontSize: '10px' }}>
                            ACTIVE
                        </div>
                    </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0 ml-2">
                    <button
                        onClick={handleEdit}
                        className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer"
                        style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.15)' }}
                        title="Chỉnh sửa"
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(56,189,248,0.2)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(56,189,248,0.08)')}
                    >
                        <Edit2 size={13} style={{ color: '#38bdf8' }} />
                    </button>
                    <button
                        onClick={handleDelete}
                        className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer"
                        style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)' }}
                        title="Xóa"
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.2)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.08)')}
                    >
                        <Trash2 size={13} style={{ color: '#f87171' }} />
                    </button>
                </div>
            </div>

            {/* Description */}
            <p className="text-sm mb-5 line-clamp-2" style={{ color: '#64748b', lineHeight: '1.5', minHeight: '40px' }}>
                {project.description || <span style={{ fontStyle: 'italic', color: '#334155' }}>Chưa có mô tả...</span>}
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="rounded-lg p-2.5 text-center" style={{ background: 'rgba(56,189,248,0.06)', border: '1px solid rgba(56,189,248,0.12)' }}>
                    <Layers size={12} className="mx-auto mb-1" style={{ color: '#38bdf8' }} />
                    <p className="text-xs text-center" style={{ color: '#64748b', fontSize: '10px' }}>Công việc</p>
                    <p className="font-bold text-center" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#38bdf8', fontSize: '20px' }}>
                        {taskCount}
                    </p>
                </div>
                <div className="rounded-lg p-2.5 text-center" style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.12)' }}>
                    <Clock size={12} className="mx-auto mb-1" style={{ color: '#22c55e' }} />
                    <p className="text-xs text-center" style={{ color: '#64748b', fontSize: '10px' }}>Giờ làm</p>
                    <p className="font-bold text-center truncate" title={formatTime(Math.round(totalHours * 3600))}
                        style={{ fontFamily: 'JetBrains Mono, monospace', color: '#22c55e', fontSize: '12px' }}>
                        {formatTime(Math.round(totalHours * 3600))}
                    </p>
                </div>
                <div className="rounded-lg p-2.5 text-center overflow-hidden" style={{ background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.12)' }}>
                    <DollarSign size={12} className="mx-auto mb-1" style={{ color: '#a78bfa' }} />
                    <p className="text-xs text-center" style={{ color: '#64748b', fontSize: '10px' }}>Thu nhập</p>
                    <p className="font-bold text-center truncate" title={`${formatCurrency(totalEarnings)} VNĐ`}
                        style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#a78bfa', fontSize: '12px' }}>
                        {formatCurrency(totalEarnings)}
                    </p>
                </div>
            </div>

            {/* View Detail CTA */}
            <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid rgba(56,189,248,0.08)' }}>
                <span className="text-xs" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#334155' }}>
                    /project/{project.id.slice(0, 6)}
                </span>
                <div className="flex items-center gap-1 text-xs font-medium transition-colors duration-200 group-hover:text-sky-400"
                    style={{ color: '#475569' }}>
                    Xem chi tiết
                    <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                </div>
            </div>
        </div>
    );
};
