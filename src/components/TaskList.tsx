import React, { useState, useRef } from 'react';
import type { SubTask } from '../types';
import { Trash2, Edit2, Play, Pause, Clock, DollarSign, Timer, ChevronRight } from 'lucide-react';
import { formatTime, formatCurrency } from '../utils/format';
import { CircularTimer } from './CircularTimer';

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
    const [elapsedTimes, setElapsedTimes] = useState<Record<string, number>>({});
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Refs to capture latest values for stale-closure-safe unmount cleanup
    const runningTaskIdRef = useRef<string | null>(null);
    const elapsedTimesRef = useRef<Record<string, number>>({});
    runningTaskIdRef.current = runningTaskId;
    elapsedTimesRef.current = elapsedTimes;

    // Auto-save running timer when component unmounts (e.g. user navigates back)
    React.useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
            const taskId = runningTaskIdRef.current;
            if (taskId) {
                const elapsedSeconds = elapsedTimesRef.current[taskId] || 0;
                if (elapsedSeconds > 0) {
                    onUpdateHours(taskId, elapsedSeconds / 3600);
                }
            }
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    React.useEffect(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        if (!runningTaskId) return;
        intervalRef.current = setInterval(() => {
            setElapsedTimes((prev) => ({
                ...prev,
                [runningTaskId]: (prev[runningTaskId] || 0) + 1,
            }));
        }, 1000);
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };
    }, [runningTaskId]);

    const handleTimerToggle = (taskId: string) => {
        if (runningTaskId === taskId) {
            const elapsedSeconds = elapsedTimes[taskId] || 0;
            if (elapsedSeconds > 0) {
                const hoursToAdd = elapsedSeconds / 3600;
                onUpdateHours(taskId, hoursToAdd);
                setElapsedTimes((prev) => {
                    const updated = { ...prev };
                    updated[taskId] = 0;
                    return updated;
                });
            }
            setRunningTaskId(null);
        } else {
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
            <div className="text-center py-14">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(56,189,248,0.06)', border: '1px solid rgba(56,189,248,0.15)' }}>
                    <Timer size={22} style={{ color: 'rgba(56,189,248,0.4)' }} />
                </div>
                <p className="font-medium mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#475569' }}>
                    Chưa có công việc nào
                </p>
                <p className="text-xs" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#334155' }}>
                    $ git commit -m "add first task"
                </p>
            </div>
        );
    }

    return (
        <div>
            {/* Summary Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-lg p-4" style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)' }}>
                    <div className="flex items-center gap-2 mb-2">
                        <Clock size={14} style={{ color: '#22c55e' }} />
                        <p className="text-xs" style={{ color: '#64748b' }}>Tổng thời gian</p>
                    </div>
                    <p className="text-2xl font-bold truncate" title={formatTime(Math.round(totalHours * 3600))}
                        style={{ fontFamily: 'JetBrains Mono, monospace', color: '#22c55e' }}>
                        {formatTime(Math.round(totalHours * 3600))}
                    </p>
                </div>
                <div className="rounded-lg p-4" style={{ background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.15)' }}>
                    <div className="flex items-center gap-2 mb-2">
                        <DollarSign size={14} style={{ color: '#a78bfa' }} />
                        <p className="text-xs" style={{ color: '#64748b' }}>Tổng thu nhập</p>
                    </div>
                    <p className="text-2xl font-bold truncate" title={`${formatCurrency(totalEarnings)} VNĐ`}
                        style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#a78bfa' }}>
                        {formatCurrency(totalEarnings)} VNĐ
                    </p>
                </div>
            </div>

            {/* Task Items */}
            <div className="space-y-3">
                {tasks.map((task, index) => {
                    const isRunning = runningTaskId === task.id;
                    const elapsed = elapsedTimes[task.id] || 0;
                    return (
                        <div
                            key={task.id}
                            className="rounded-lg transition-all duration-200 group"
                            style={{
                                background: isRunning
                                    ? 'linear-gradient(135deg, rgba(251,191,36,0.06), rgba(245,158,11,0.03))'
                                    : 'rgba(15,23,42,0.5)',
                                border: isRunning
                                    ? '1px solid rgba(251,191,36,0.25)'
                                    : '1px solid rgba(56,189,248,0.08)',
                                padding: '14px 16px',
                                animationDelay: `${index * 40}ms`,
                            }}
                        >
                            <div className="flex items-center justify-between gap-4">
                                {/* Task Info */}
                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                    <ChevronRight size={14} style={{ color: isRunning ? '#fbbf24' : '#38bdf8', flexShrink: 0 }} />
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold truncate mb-1.5"
                                            style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#e2e8f0', fontSize: '15px' }}>
                                            {task.name}
                                        </h4>
                                        <div className="flex items-center gap-4 flex-wrap">
                                            <div className="flex items-center gap-1.5">
                                                <Clock size={11} style={{ color: '#22c55e' }} />
                                                <span className="text-xs" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#34d399' }}>
                                                    {formatTime(Math.round(task.hours * 3600))}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <DollarSign size={11} style={{ color: '#a78bfa' }} />
                                                <span className="text-xs" style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#a78bfa' }}>
                                                    {formatCurrency(task.earnings)} VNĐ
                                                </span>
                                            </div>

                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                    {/* Edit */}
                                    <button
                                        onClick={() => onEdit(task)}
                                        className="w-7 h-7 rounded flex items-center justify-center cursor-pointer transition-all duration-200 opacity-0 group-hover:opacity-100"
                                        style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.15)' }}
                                        title="Chỉnh sửa"
                                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(56,189,248,0.2)')}
                                        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(56,189,248,0.08)')}
                                    >
                                        <Edit2 size={12} style={{ color: '#38bdf8' }} />
                                    </button>
                                    {/* Delete */}
                                    <button
                                        onClick={() => handleDelete(task.id)}
                                        className="w-7 h-7 rounded flex items-center justify-center cursor-pointer transition-all duration-200 opacity-0 group-hover:opacity-100"
                                        style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)' }}
                                        title="Xóa"
                                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.2)')}
                                        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.08)')}
                                    >
                                        <Trash2 size={12} style={{ color: '#f87171' }} />
                                    </button>

                                    {/* Divider */}
                                    <div className="w-px h-5 mx-1" style={{ background: 'rgba(56,189,248,0.1)' }} />

                                    {/* Timer Toggle */}
                                    <button
                                        onClick={() => handleTimerToggle(task.id)}
                                        className="flex items-center gap-1.5 rounded-lg cursor-pointer transition-all duration-200 text-xs font-medium"
                                        style={{
                                            padding: '6px 12px',
                                            fontFamily: 'Space Grotesk, sans-serif',
                                            background: isRunning
                                                ? 'rgba(251,191,36,0.1)'
                                                : 'rgba(34,197,94,0.1)',
                                            border: isRunning
                                                ? '1px solid rgba(251,191,36,0.3)'
                                                : '1px solid rgba(34,197,94,0.3)',
                                            color: isRunning ? '#fbbf24' : '#22c55e',
                                        }}
                                        title={isRunning ? 'Dừng' : 'Bắt đầu'}
                                        onMouseEnter={e => {
                                            (e.currentTarget as HTMLElement).style.boxShadow = isRunning
                                                ? '0 0 12px rgba(251,191,36,0.2)'
                                                : '0 0 12px rgba(34,197,94,0.2)';
                                        }}
                                        onMouseLeave={e => {
                                            (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                                        }}
                                    >
                                        {isRunning ? (
                                            <><Pause size={13} /><span>Dừng</span></>
                                        ) : (
                                            <><Play size={13} /><span>Bắt đầu</span></>
                                        )}
                                    </button>
                                </div>
                                
                                {/* Circular Timer sliding from right */}
                                <div className="flex-shrink-0 flex items-center">
                                    <CircularTimer seconds={elapsed} isVisible={isRunning} />
                                </div>
                            </div>

                            {/* Running indicator bar (bottom of card) */}
                            {isRunning && (
                                <div className="mt-3 progress-bar" style={{ height: '2px' }} />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
