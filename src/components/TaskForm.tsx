import React, { useState, useEffect } from 'react';
import type { SubTask } from '../types';
import { X, Save, Terminal, Code2 } from 'lucide-react';

interface TaskFormProps {
    task?: SubTask;
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: { name: string; hours: number; earnings: number }) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({
    task,
    isOpen,
    onClose,
    onSubmit,
}) => {
    const [formData, setFormData] = useState(() => {
        if (task) {
            return { name: task.name, hours: task.hours, earnings: task.earnings };
        }
        return { name: '', hours: 0, earnings: 0 };
    });

    useEffect(() => {
        if (isOpen && task) {
            setFormData({ name: task.name, hours: task.hours, earnings: task.earnings });
        } else if (isOpen && !task) {
            setFormData({ name: '', hours: 0, earnings: 0 });
        }
    }, [task, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.name.trim()) {
            onSubmit(formData);
            setFormData({ name: '', hours: 0, earnings: 0 });
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-backdrop animate-fadeIn">
            <div
                className="tech-card corner-decorator animate-slideUp w-full relative overflow-hidden"
                style={{ maxWidth: '440px', padding: '28px' }}
            >
                {/* Decorative top glow */}
                <div className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, #38bdf8, transparent)' }} />

                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                                style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)' }}>
                                <Code2 size={14} style={{ color: '#38bdf8' }} />
                            </div>
                            <div className="tech-badge tech-badge-cyan">
                                <Terminal size={9} />
                                {task ? 'EDIT TASK' : 'NEW TASK'}
                            </div>
                        </div>
                        <h2 className="text-xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#f1f5f9' }}>
                            {task ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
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
                    {/* Task Name */}
                    <div>
                        <label className="block text-xs font-medium mb-2"
                            style={{ fontFamily: 'JetBrains Mono, monospace', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            Tên công việc
                        </label>
                        <input
                            id="input-task-name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                            placeholder="Nhập tên công việc..."
                            className="input-tech"
                            autoFocus
                        />
                    </div>

                    {/* Earnings */}
                    <div>
                        <label className="block text-xs font-medium mb-2"
                            style={{ fontFamily: 'JetBrains Mono, monospace', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            Chi phí / Lợi nhuận (VNĐ)
                        </label>
                        <input
                            id="input-task-earnings"
                            type="number"
                            value={formData.earnings}
                            onChange={(e) => setFormData((prev) => ({ ...prev, earnings: parseFloat(e.target.value) || 0 }))}
                            placeholder="0"
                            step="0.01"
                            min="0"
                            className="input-tech"
                        />
                    </div>

                    {/* Separator */}
                    <div className="pt-1" style={{ borderTop: '1px solid rgba(56,189,248,0.08)' }} />

                    {/* Action Buttons */}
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
                            id="btn-submit-task"
                            className="btn-tech-primary flex-1 justify-center"
                        >
                            <Save size={15} />
                            {task ? 'Cập nhật' : 'Thêm'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
