import React, { useState, useMemo } from 'react';
import { 
  Play, 
  CheckCircle, 
  Circle, 
  ChevronDown, 
  ChevronRight, 
  FileText, 
  FileQuestion,
  Search,
  MessageSquare,
  BookOpen,
  MoreVertical,
  Clock,
  ArrowLeft,
  Layout,
  Settings
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---
type LessonType = 'video' | 'reading' | 'quiz';

interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: LessonType;
  isCompleted: boolean;
  overview: string;
  transcript: string;
  notes: string;
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

// --- Seed Data ---
const INITIAL_MODULES: Module[] = [
  {
    id: 'm1',
    title: '1. Getting Started with Design Systems',
    lessons: [
      {
        id: 'l1',
        title: 'Introduction to Design Systems',
        duration: '12:45',
        type: 'video',
        isCompleted: true,
        overview: 'In this lesson, we cover the fundamentals of design systems, why they matter, and how they bridge the gap between design and engineering.',
        transcript: 'Welcome to the course. Today we are going to talk about design systems. A design system is a collection of reusable components, guided by clear standards, that can be assembled together to build any number of applications...',
        notes: 'Key takeaways:\n- Consistency is crucial.\n- Shared language between designers and developers.\n- Single source of truth.'
      },
      {
        id: 'l2',
        title: 'Auditing Your Current UI',
        duration: '18:20',
        type: 'video',
        isCompleted: true,
        overview: 'Learn how to take inventory of your existing interfaces to identify inconsistencies and areas for consolidation.',
        transcript: 'Before building a system, you need to know what you have. We call this a UI audit. You will take screenshots of every button, every dropdown, every color used across your application...',
        notes: 'UI Audit steps:\n1. Collect screenshots.\n2. Categorize by component type.\n3. Identify redundancies.'
      },
      {
        id: 'l3',
        title: 'Defining the Core Principles',
        duration: '08:15',
        type: 'reading',
        isCompleted: false,
        overview: 'A reading assignment on establishing design principles that will guide your system\'s evolution.',
        transcript: 'N/A - Reading Material',
        notes: 'Principles should be:\n- Actionable\n- Specific to our product\n- Easy to remember'
      }
    ]
  },
  {
    id: 'm2',
    title: '2. Foundations & Tokens',
    lessons: [
      {
        id: 'l4',
        title: 'Color Systems and Accessibility',
        duration: '22:10',
        type: 'video',
        isCompleted: false,
        overview: 'Deep dive into creating accessible color palettes, contrast ratios, and naming conventions for color tokens.',
        transcript: 'Let\'s talk about color. Color is often the first thing people notice, but it\'s also where accessibility fails most often. We need to ensure a minimum contrast ratio of 4.5:1 for normal text...',
        notes: 'Contrast requirements:\n- WCAG AA: 4.5:1 for normal text\n- WCAG AA: 3:1 for large text\nUse semantic naming (e.g., color-primary-500) rather than literal (color-blue).'
      },
      {
        id: 'l5',
        title: 'Typography Scaling',
        duration: '15:30',
        type: 'video',
        isCompleted: false,
        overview: 'How to build a responsive typographic scale using modular math.',
        transcript: 'Typography is the foundation of web design. Setting up a scale using a modular ratio like 1.2 or 1.25 ensures harmonic relationships between your font sizes...',
        notes: 'Tools to use:\n- Modular scale calculator\n- Base size: 16px\n- Ratio: Major Third (1.25)'
      },
      {
        id: 'l6',
        title: 'Spacing and Grids',
        duration: '11:05',
        type: 'video',
        isCompleted: false,
        overview: 'Implementing an 8pt grid system for consistent margins and padding.',
        transcript: 'The 8pt grid is an industry standard because it scales perfectly across different screen resolutions. By using multiples of 8 (8, 16, 24, 32, etc.), you remove the guesswork from spacing...',
        notes: 'Always use multiples of 8 or 4 for micro-adjustments. No magic numbers.'
      },
      {
        id: 'l7',
        title: 'Foundations Quiz',
        duration: '10:00',
        type: 'quiz',
        isCompleted: false,
        overview: 'Test your knowledge on color, typography, and spacing systems.',
        transcript: 'N/A - Assessment',
        notes: ''
      }
    ]
  },
  {
    id: 'm3',
    title: '3. Building Components',
    lessons: [
      {
        id: 'l8',
        title: 'Buttons and Interactive Elements',
        duration: '25:45',
        type: 'video',
        isCompleted: false,
        overview: 'Building flexible button components that handle multiple variants and states.',
        transcript: 'Buttons seem simple, but they are deceptively complex. A single button component might need to handle 4 variants (primary, secondary, outline, ghost), 3 sizes, and 5 states (default, hover, active, focus, disabled)...',
        notes: 'Button states:\n- Default\n- Hover\n- Active (pressed)\n- Focus (keyboard accessibility)\n- Disabled'
      },
      {
        id: 'l9',
        title: 'Form Inputs and Validation',
        duration: '28:15',
        type: 'video',
        isCompleted: false,
        overview: 'Designing accessible forms, clear error states, and helpful placeholder text.',
        transcript: 'Forms are where users actually interact with your business logic. An inaccessible form means lost revenue. We must ensure every input has a clear label, an associated description, and unambiguous error states...',
        notes: 'Never rely solely on color to indicate an error. Always include an icon and descriptive text.'
      }
    ]
  }
];

export default function CoursePlatform() {
  const [modules, setModules] = useState<Module[]>(INITIAL_MODULES);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set(['m1', 'm2']));
  const [selectedLessonId, setSelectedLessonId] = useState<string>('l4');
  const [activeTab, setActiveTab] = useState<'overview' | 'transcript' | 'notes'>('overview');

  // Derived state
  const allLessons = useMemo(() => modules.flatMap(m => m.lessons), [modules]);
  const selectedLesson = useMemo(() => allLessons.find(l => l.id === selectedLessonId) || allLessons[0], [allLessons, selectedLessonId]);
  const selectedModule = useMemo(() => modules.find(m => m.lessons.some(l => l.id === selectedLessonId)), [modules, selectedLessonId]);
  
  const progress = useMemo(() => {
    const total = allLessons.length;
    const completed = allLessons.filter(l => l.isCompleted).length;
    return { total, completed, percentage: Math.round((completed / total) * 100) };
  }, [allLessons]);

  // Handlers
  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => {
      const next = new Set(prev);
      if (next.has(moduleId)) {
        next.delete(moduleId);
      } else {
        next.add(moduleId);
      }
      return next;
    });
  };

  const handleSelectLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
  };

  const toggleLessonCompletion = (lessonId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setModules(prev => prev.map(m => ({
      ...m,
      lessons: m.lessons.map(l => l.id === lessonId ? { ...l, isCompleted: !l.isCompleted } : l)
    })));
  };

  const getLessonIcon = (type: LessonType, isCompleted: boolean) => {
    if (isCompleted) return <CheckCircle size={16} className="text-indigo-600 fill-indigo-100" />;
    
    switch (type) {
      case 'video': return <Play size={16} className="text-zinc-400" />;
      case 'reading': return <FileText size={16} className="text-zinc-400" />;
      case 'quiz': return <FileQuestion size={16} className="text-zinc-400" />;
    }
  };

  return (
    <div className="w-full h-full bg-white text-zinc-900 font-sans flex overflow-hidden">
      
      {/* Sidebar */}
      <div className="w-[340px] flex-shrink-0 border-r border-zinc-200 bg-zinc-50 flex flex-col z-10">
        
        {/* Sidebar Header */}
        <div className="p-6 border-b border-zinc-200 bg-white">
          <div className="flex items-center gap-2 text-zinc-500 mb-4 cursor-pointer hover:text-zinc-800 transition-colors w-fit">
            <ArrowLeft size={16} />
            <span className="text-sm font-medium">Back to Dashboard</span>
          </div>
          
          <h1 className="text-xl font-bold text-zinc-900 mb-4 leading-tight">
            Design Systems Masterclass
          </h1>
          
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-zinc-700">{progress.percentage}% Complete</span>
              <span className="text-zinc-500">{progress.completed}/{progress.total} Lessons</span>
            </div>
            <div className="h-2 w-full bg-zinc-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-600 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress.percentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Course Modules List */}
        <div className="flex-1 overflow-y-auto">
          {modules.map((module) => {
            const isExpanded = expandedModules.has(module.id);
            const completedInModule = module.lessons.filter(l => l.isCompleted).length;
            const isModuleComplete = completedInModule === module.lessons.length;
            
            return (
              <div key={module.id} className="border-b border-zinc-200 last:border-b-0">
                {/* Module Header */}
                <button 
                  onClick={() => toggleModule(module.id)}
                  className="w-full flex items-center justify-between p-4 hover:bg-zinc-100/80 transition-colors text-left"
                >
                  <div className="flex-1 pr-4">
                    <h2 className={cn(
                      "font-semibold text-sm leading-tight transition-colors",
                      isModuleComplete ? "text-zinc-500" : "text-zinc-900"
                    )}>
                      {module.title}
                    </h2>
                    <div className="text-xs text-zinc-500 mt-1 flex items-center gap-2">
                      <span>{completedInModule}/{module.lessons.length}</span>
                      <span className="w-1 h-1 rounded-full bg-zinc-300" />
                      <span>{module.lessons.length} lessons</span>
                    </div>
                  </div>
                  <div className="text-zinc-400">
                    {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </div>
                </button>

                {/* Lessons List */}
                {isExpanded && (
                  <div className="bg-white py-1">
                    {module.lessons.map((lesson) => {
                      const isSelected = selectedLessonId === lesson.id;
                      
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => handleSelectLesson(lesson.id)}
                          className={cn(
                            "w-full flex items-start gap-3 p-3 pl-8 text-left transition-colors relative group",
                            isSelected ? "bg-indigo-50" : "hover:bg-zinc-50"
                          )}
                        >
                          {/* Active Indicator Line */}
                          {isSelected && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 rounded-r-md" />
                          )}
                          
                          {/* Completion Toggle Icon */}
                          <div 
                            className="mt-0.5 flex-shrink-0 cursor-pointer"
                            onClick={(e) => toggleLessonCompletion(lesson.id, e)}
                          >
                            {lesson.isCompleted ? (
                              <CheckCircle size={18} className="text-indigo-600 fill-indigo-100" />
                            ) : (
                              <Circle size={18} className="text-zinc-300 group-hover:text-indigo-400 transition-colors" />
                            )}
                          </div>
                          
                          {/* Lesson Info */}
                          <div className="flex-1 min-w-0">
                            <h3 className={cn(
                              "text-sm font-medium truncate",
                              isSelected ? "text-indigo-900" : lesson.isCompleted ? "text-zinc-600" : "text-zinc-900"
                            )}>
                              {lesson.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1 text-xs text-zinc-500">
                              {lesson.type === 'video' && <Play size={12} />}
                              {lesson.type === 'reading' && <FileText size={12} />}
                              {lesson.type === 'quiz' && <FileQuestion size={12} />}
                              <span>{lesson.duration}</span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        {/* User / Settings Footer */}
        <div className="p-4 border-t border-zinc-200 bg-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
              AL
            </div>
            <div className="text-sm font-medium text-zinc-900">Alex Learner</div>
          </div>
          <button className="text-zinc-400 hover:text-zinc-700 transition-colors">
            <Settings size={18} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col bg-white overflow-hidden relative">
        
        {/* Top Navbar */}
        <div className="h-16 border-b border-zinc-200 flex items-center justify-between px-8 flex-shrink-0">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <Layout size={16} />
            <span>{selectedModule?.title}</span>
            <ChevronRight size={14} className="text-zinc-300 mx-1" />
            <span className="font-medium text-zinc-900">{selectedLesson?.title}</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="text-zinc-500 hover:text-zinc-900 p-2">
              <Search size={18} />
            </button>
            <button className="text-zinc-500 hover:text-zinc-900 p-2 relative">
              <MessageSquare size={18} />
              <span className="absolute top-1.5 right-1 w-2 h-2 bg-red-500 rounded-full border border-white" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto py-8 px-8">
            
            {/* Video Player Placeholder */}
            {selectedLesson.type === 'video' ? (
              <div className="w-full aspect-video bg-zinc-900 rounded-xl overflow-hidden relative shadow-lg group mb-8 flex items-center justify-center cursor-pointer">
                {/* Simulated player UI */}
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white/20 transition-all group-hover:scale-105">
                  <Play size={36} className="text-white ml-2" />
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-4">
                  <Play size={20} className="text-white" />
                  <div className="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-indigo-500 rounded-full" />
                  </div>
                  <span className="text-xs text-white font-medium">04:15 / {selectedLesson.duration}</span>
                </div>
              </div>
            ) : selectedLesson.type === 'quiz' ? (
              <div className="w-full h-80 bg-indigo-50 rounded-xl border border-indigo-100 flex flex-col items-center justify-center mb-8">
                <FileQuestion size={48} className="text-indigo-400 mb-4" />
                <h3 className="text-xl font-bold text-indigo-950 mb-2">Knowledge Check</h3>
                <p className="text-indigo-700 mb-6">Test what you've learned in this module.</p>
                <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                  Start Quiz
                </button>
              </div>
            ) : (
              <div className="w-full h-64 bg-zinc-50 rounded-xl border border-zinc-200 flex flex-col items-center justify-center mb-8">
                <BookOpen size={48} className="text-zinc-300 mb-4" />
                <h3 className="text-lg font-bold text-zinc-700">Reading Material</h3>
                <p className="text-zinc-500">{selectedLesson.duration} read</p>
              </div>
            )}

            {/* Lesson Header */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-zinc-900 mb-3">{selectedLesson.title}</h1>
                <div className="flex items-center gap-4 text-sm text-zinc-500 font-medium">
                  <span className="flex items-center gap-1.5">
                    {selectedLesson.type === 'video' ? <Play size={16} /> : selectedLesson.type === 'reading' ? <FileText size={16} /> : <FileQuestion size={16} />}
                    {selectedLesson.type.charAt(0).toUpperCase() + selectedLesson.type.slice(1)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={16} />
                    {selectedLesson.duration}
                  </span>
                </div>
              </div>
              
              <button 
                onClick={() => toggleLessonCompletion(selectedLesson.id)}
                className={cn(
                  "flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold transition-all duration-200 border",
                  selectedLesson.isCompleted 
                    ? "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100" 
                    : "bg-white text-zinc-700 border-zinc-300 hover:bg-zinc-50 shadow-sm"
                )}
              >
                {selectedLesson.isCompleted ? (
                  <>
                    <CheckCircle size={18} className="text-indigo-600" />
                    Completed
                  </>
                ) : (
                  <>
                    <Circle size={18} className="text-zinc-400" />
                    Mark as complete
                  </>
                )}
              </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-zinc-200 flex gap-8 mb-6">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'transcript', label: 'Transcript' },
                { id: 'notes', label: 'My Notes' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "pb-4 font-medium text-sm transition-colors relative",
                    activeTab === tab.id ? "text-indigo-600" : "text-zinc-500 hover:text-zinc-800"
                  )}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-t-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="prose prose-zinc max-w-none pb-20">
              {activeTab === 'overview' && (
                <div className="text-zinc-700 leading-relaxed text-lg">
                  <p>{selectedLesson.overview}</p>
                </div>
              )}
              
              {activeTab === 'transcript' && (
                <div className="text-zinc-700 leading-relaxed whitespace-pre-wrap">
                  {selectedLesson.transcript}
                </div>
              )}
              
              {activeTab === 'notes' && (
                <div className="bg-amber-50/50 border border-amber-200/60 rounded-xl p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-semibold text-amber-900 m-0">Personal Notes</h4>
                    <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">Edit</button>
                  </div>
                  <div className="text-amber-900/80 whitespace-pre-wrap">
                    {selectedLesson.notes || "No notes added for this lesson yet. Click edit to add your thoughts."}
                  </div>
                </div>
              )}
            </div>
            
          </div>
        </div>
      </div>
      
    </div>
  );
}
