import React, { useState, useEffect } from 'react';
import type { SubTask } from '../types';
import { X, Save } from 'lucide-react';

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
            return {
                name: task.name,
                hours: task.hours,
                earnings: task.earnings,
            };
        }
        return {
            name: '',
            hours: 0,
            earnings: 0,
        };
    });

    useEffect(() => {
        if (isOpen && task) {
            setFormData({
                name: task.name,
                hours: task.hours,
                earnings: task.earnings,
            });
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
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fadeIn">
            <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-large w-full max-w-md p-6 animate-slideUp">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-white">
                        {task ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-gray-700 rounded-lg transition-colors"
                    >
                        <X size={24} className="text-gray-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tên công việc
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    name: e.target.value,
                                }))
                            }
                            placeholder="Nhập tên công việc..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            autoFocus
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Giờ làm việc
                            </label>
                            <input
                                type="number"
                                value={formData.hours}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        hours: parseFloat(e.target.value) || 0,
                                    }))
                                }
                                placeholder="0"
                                step="0.5"
                                min="0"
                                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-gray-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Chi phí / Lợi nhuận
                            </label>
                            <input
                                type="number"
                                value={formData.earnings}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        earnings:
                                            parseFloat(e.target.value) || 0,
                                    }))
                                }
                                placeholder="0"
                                step="0.01"
                                min="0"
                                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-gray-500"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors font-medium"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
                        >
                            <Save size={18} />
                            {task ? 'Cập nhật' : 'Thêm'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
