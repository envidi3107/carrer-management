import React, { useState, useRef } from 'react';
import type { SubTask } from '../types';
import { Trash2, Edit2, Play, Pause } from 'lucide-react';

interface TaskListProps {
    tasks: SubTask[];
    onEdit: (task: SubTask) => void;
    onDelete: (id: string) => void;
    onUpdateHours: (taskId: string, hoursToAdd: number) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
    tasks,
    onEdit,
    onDelete,
    onUpdateHours,
}) => {
    const [runningTaskId, setRunningTaskId] = useState<string | null>(null);
    const [elapsedTimes, setElapsedTimes] = useState<Record<string, number>>(
        {}
    );
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    React.useEffect(() => {
        // Clear previous interval if it exists
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

        if (!runningTaskId) return;

        // Set up new interval
        intervalRef.current = setInterval(() => {
            setElapsedTimes((prev) => ({
                ...prev,
                [runningTaskId]: (prev[runningTaskId] || 0) + 1,
            }));
        }, 1000);

        // Cleanup function
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };
    }, [runningTaskId]);

    const handleTimerToggle = (taskId: string) => {
        if (runningTaskId === taskId) {
            // Stop timer and save hours in one operation
            const elapsedSeconds = elapsedTimes[taskId] || 0;

            if (elapsedSeconds > 0) {
                // Save the hours and clear elapsed time together
                const hoursToAdd = elapsedSeconds / 3600;
                onUpdateHours(taskId, hoursToAdd);
                setElapsedTimes((prev) => {
                    const updated = { ...prev };
                    updated[taskId] = 0;
                    return updated;
                });
            }

            // Stop the timer
            setRunningTaskId(null);
        } else {
            // Start the timer
            setRunningTaskId(taskId);
        }
    };
    const totalHours = tasks.reduce((sum, task) => sum + task.hours, 0);
    const totalEarnings = tasks.reduce((sum, task) => sum + task.earnings, 0);

    const handleDelete = (id: string) => {
        if (window.confirm('Bạn có chắc muốn xóa công việc này?')) {
            onDelete(id);
        }
    };

    if (tasks.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-400 text-lg">Chưa có công việc nào</p>
            </div>
        );
    }

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hours.toString().padStart(2, '0')}:${minutes
            .toString()
            .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="space-y-4">
            {/* Summary Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-green-900 border border-green-800 rounded-lg p-4">
                    <p className="text-sm text-green-300 mb-1">Tổng giờ làm</p>
                    <p className="text-3xl font-bold text-green-200">
                        {totalHours.toFixed(1)}h
                    </p>
                </div>
                <div className="bg-purple-900 border border-purple-800 rounded-lg p-4">
                    <p className="text-sm text-purple-300 mb-1">Tổng tiền</p>
                    <p className="text-3xl font-bold text-purple-200">
                        ${totalEarnings.toFixed(2)}
                    </p>
                </div>
            </div>

            {/* Task List */}
            <div className="space-y-3">
                {tasks.map((task) => (
                    <div
                        key={task.id}
                        className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-all duration-300 flex items-center justify-between group"
                    >
                        <div className="flex-1">
                            <h4 className="font-semibold text-white mb-2">
                                {task.name}
                            </h4>
                            <div className="flex gap-6 text-sm">
                                <div>
                                    <span className="text-gray-500">Giờ: </span>
                                    <span className="font-semibold text-gray-300">
                                        {task.hours.toFixed(1)}h
                                    </span>
                                </div>
                                <div>
                                    <span className="text-gray-500">
                                        Chi phí:{' '}
                                    </span>
                                    <span className="font-semibold text-purple-400">
                                        ${task.earnings.toFixed(2)}
                                    </span>
                                </div>
                                {elapsedTimes[task.id] &&
                                    elapsedTimes[task.id] > 0 && (
                                        <div>
                                            <span className="text-gray-500">
                                                Thời gian:{' '}
                                            </span>
                                            <span className="font-semibold text-blue-400">
                                                {formatTime(
                                                    elapsedTimes[task.id]
                                                )}
                                            </span>
                                        </div>
                                    )}
                            </div>
                        </div>

                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => handleTimerToggle(task.id)}
                                className="p-2 hover:bg-green-900 rounded-lg transition-colors"
                                title={
                                    runningTaskId === task.id
                                        ? 'Dừng'
                                        : 'Bắt đầu'
                                }
                            >
                                {runningTaskId === task.id ? (
                                    <Pause
                                        size={18}
                                        className="text-yellow-400"
                                    />
                                ) : (
                                    <Play
                                        size={18}
                                        className="text-green-400"
                                    />
                                )}
                            </button>
                            <button
                                onClick={() => onEdit(task)}
                                className="p-2 hover:bg-blue-900 rounded-lg transition-colors"
                                title="Chỉnh sửa"
                            >
                                <Edit2 size={18} className="text-blue-400" />
                            </button>
                            <button
                                onClick={() => handleDelete(task.id)}
                                className="p-2 hover:bg-red-900 rounded-lg transition-colors"
                                title="Xóa"
                            >
                                <Trash2 size={18} className="text-red-400" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
