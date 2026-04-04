import { useState, useEffect } from 'react';
import type { Project } from './types';
import { ProjectList, ProjectDetail, ProjectForm } from './components';
import { useAppStorage } from './hooks/useAppStorage';
import { Cpu, Terminal } from 'lucide-react';

type ViewType = 'list' | 'detail';

// Typing effect hook
function useTypingEffect(texts: string[], speed = 60, pause = 2000) {
    const [displayText, setDisplayText] = useState('');
    const [textIndex, setTextIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) {
            const pauseTimer = setTimeout(() => {
                setIsPaused(false);
                setIsDeleting(true);
            }, pause);
            return () => clearTimeout(pauseTimer);
        }

        const currentText = texts[textIndex];
        const timer = setTimeout(() => {
            if (!isDeleting) {
                if (charIndex < currentText.length) {
                    setDisplayText(currentText.slice(0, charIndex + 1));
                    setCharIndex((c) => c + 1);
                } else {
                    setIsPaused(true);
                }
            } else {
                if (charIndex > 0) {
                    setDisplayText(currentText.slice(0, charIndex - 1));
                    setCharIndex((c) => c - 1);
                } else {
                    setIsDeleting(false);
                    setTextIndex((i) => (i + 1) % texts.length);
                }
            }
        }, isDeleting ? speed / 2 : speed);

        return () => clearTimeout(timer);
    }, [charIndex, isDeleting, isPaused, textIndex, texts, speed, pause]);

    return displayText;
}

function App() {
    const { state, isLoading, addProject, updateProject, deleteProject } =
        useAppStorage();
    const [currentView, setCurrentView] = useState<ViewType>('list');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | undefined>(undefined);

    const typingTexts = [
        'Quản lý công việc thông minh',
        'Theo dõi thời gian chính xác',
        'Tối ưu hóa thu nhập của bạn',
        'Phân tích hiệu suất làm việc',
    ];
    const typedTitle = useTypingEffect(typingTexts, 65, 2200);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0f1e' }}>
                {/* Tech Grid Background */}
                <div className="tech-grid-bg"><div className="scanline" /></div>
                <div className="relative z-10 text-center">
                    <div className="flex items-center justify-center mb-6">
                        <div className="w-16 h-16 rounded-full border-2 border-transparent animate-spin"
                            style={{ borderTopColor: '#38bdf8', borderRightColor: 'rgba(56,189,248,0.2)' }}>
                        </div>
                        <Cpu className="absolute" size={24} style={{ color: '#38bdf8' }} />
                    </div>
                    <p className="text-sm font-mono" style={{ color: '#64748b', letterSpacing: '0.1em' }}>
                        INITIALIZING SYSTEM...
                    </p>
                    <div className="mt-4 w-48 mx-auto progress-bar" style={{ height: '2px' }} />
                </div>
            </div>
        );
    }

    const handleSelectProject = (project: Project) => {
        setSelectedProject(project);
        setCurrentView('detail');
    };

    const handleBackToList = () => {
        setCurrentView('list');
        setSelectedProject(null);
    };

    const handleAddProject = () => {
        setEditingProject(undefined);
        setIsProjectFormOpen(true);
    };

    const handleEditProject = (project: Project) => {
        setEditingProject(project);
        setIsProjectFormOpen(true);
    };

    const handleSubmitProject = (data: { name: string; description: string }) => {
        if (editingProject) {
            updateProject(editingProject.id, {
                name: data.name,
                description: data.description,
                tasks: editingProject.tasks,
            });
        } else {
            addProject({
                name: data.name,
                description: data.description,
                tasks: [],
            });
        }
    };

    const handleUpdateProjectTasks = (projectId: string, tasks: any[]) => {
        const project = state.projects.find((p) => p.id === projectId);
        if (project) {
            updateProject(projectId, {
                name: project.name,
                description: project.description,
                tasks,
            });
            if (selectedProject?.id === projectId) {
                setSelectedProject({ ...selectedProject, tasks });
            }
        }
    };

    return (
        <div className="min-h-screen relative" style={{ background: '#0a0f1e' }}>
            {/* Tech Grid Background */}
            <div className="tech-grid-bg">
                <div className="scanline" />
            </div>


            {/* Hero Header (only on list view) */}
            {currentView === 'list' && (
                <div className="relative z-10 border-b" style={{ borderColor: 'rgba(56,189,248,0.08)', background: 'rgba(15,23,42,0.6)' }}>
                    <div className="max-w-7xl mx-auto px-6 py-12">
                        <div className="flex items-start gap-5">
                            <div className="flex-shrink-0 mt-2">
                                <Terminal size={26} style={{ color: '#38bdf8' }} />
                            </div>
                            <div>
                                <p className="text-sm mb-3" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#38bdf8', letterSpacing: '0.15em' }}>
                                    $ ./career-os --run
                                </p>
                                <h1 className="text-5xl font-bold mb-3 typing-cursor"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#f1f5f9', minHeight: '60px' }}>
                                    {typedTitle}
                                </h1>
                                <p className="text-base" style={{ color: '#64748b' }}>
                                    Quản lý dự án &amp; theo dõi thời gian làm việc — Nền tảng công nghệ thế hệ mới
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
                {currentView === 'list' ? (
                    <ProjectList
                        projects={state.projects}
                        onSelectProject={handleSelectProject}
                        onAddProject={handleAddProject}
                        onEditProject={handleEditProject}
                        onDeleteProject={deleteProject}
                    />
                ) : selectedProject ? (
                    <ProjectDetail
                        project={selectedProject}
                        onBack={handleBackToList}
                        onUpdateProject={handleUpdateProjectTasks}
                    />
                ) : null}
            </main>

            {/* Project Form Modal */}
            <ProjectForm
                project={editingProject}
                isOpen={isProjectFormOpen}
                onClose={() => {
                    setIsProjectFormOpen(false);
                    setEditingProject(undefined);
                }}
                onSubmit={handleSubmitProject}
            />

            {/* Footer */}
            <footer className="relative z-10 mt-16 py-6 border-t" style={{ borderColor: 'rgba(56,189,248,0.08)', background: 'rgba(10,15,30,0.8)' }}>
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <p className="text-xs" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#334155' }}>
                        © 2024 CareerOS — Powered by React + Vite
                    </p>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ background: '#22c55e' }} />
                        <span className="text-xs" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#334155' }}>
                            ALL SYSTEMS OPERATIONAL
                        </span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
