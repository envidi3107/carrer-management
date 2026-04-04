import React, { useState, useEffect } from 'react';
import type { Project } from '../types';
import { X, Save, FolderGit2, Terminal } from 'lucide-react';

interface ProjectFormProps {
    project?: Project;
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: { name: string; description: string }) => void;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({
    project,
    isOpen,
    onClose,
    onSubmit,
}) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
    });

    useEffect(() => {
        if (project) {
            setFormData({ name: project.name, description: project.description });
        } else {
            setFormData({ name: '', description: '' });
        }
    }, [project, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.name.trim()) {
            onSubmit(formData);
            setFormData({ name: '', description: '' });
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-backdrop animate-fadeIn">
            <div
                className="tech-card corner-decorator animate-slideUp w-full relative overflow-hidden"
                style={{ maxWidth: '460px', padding: '28px' }}
            >
                {/* Top glow line */}
                <div className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, #38bdf8, #22c55e, transparent)' }} />

                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.15), rgba(34,197,94,0.1))', border: '1px solid rgba(56,189,248,0.2)' }}>
                                <FolderGit2 size={14} style={{ color: '#38bdf8' }} />
                            </div>
                            <div className="tech-badge tech-badge-cyan">
                                <Terminal size={9} />
                                {project ? 'EDIT PROJECT' : 'NEW PROJECT'}
                            </div>
                        </div>
                        <h2 className="text-xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#f1f5f9' }}>
                            {project ? 'Chỉnh sửa dự án' : 'Khởi tạo dự án mới'}
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-all duration-200"
                        style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)' }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.2)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.08)')}
                    >
                        <X size={16} style={{ color: '#f87171' }} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Project Name */}
                    <div>
                        <label className="block text-xs font-medium mb-2"
                            style={{ fontFamily: 'JetBrains Mono, monospace', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            Tên dự án
                        </label>
                        <input
                            id="input-project-name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                            placeholder="Nhập tên dự án..."
                            className="input-tech"
                            autoFocus
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-xs font-medium mb-2"
                            style={{ fontFamily: 'JetBrains Mono, monospace', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            Mô tả
                        </label>
                        <textarea
                            id="input-project-description"
                            value={formData.description}
                            onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                            placeholder="Mô tả dự án..."
                            className="input-tech resize-none"
                            rows={3}
                        />
                    </div>

                    {/* Separator */}
                    <div className="pt-1" style={{ borderTop: '1px solid rgba(56,189,248,0.08)' }} />

                    {/* Buttons */}
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn-tech-secondary flex-1 justify-center cursor-pointer"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            id="btn-submit-project"
                            className="btn-tech-primary flex-1 justify-center"
                        >
                            <Save size={15} />
                            {project ? 'Cập nhật' : 'Khởi tạo'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
