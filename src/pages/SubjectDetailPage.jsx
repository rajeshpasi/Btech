import { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, FileText, Sparkles, Star, Upload, Trash2, Loader2, CheckCircle2 } from 'lucide-react';
import TopicList from '../features/courses/components/TopicList';
import ProgressBar from '../shared/components/ProgressBar';
import { subjects, topics as allTopics } from '../shared/constants/mockData';

const tabs = [
  { id: 'topics', label: 'Important Topics', icon: Star },
  { id: 'notes', label: 'Notes', icon: FileText },
  { id: 'ai-summary', label: 'AI Summary', icon: Sparkles },
];

export default function SubjectDetailPage() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('topics');
  
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsUploading(true);
      // Simulate upload and AI processing delay
      setTimeout(() => {
        setUploadedFiles(prev => [
          ...prev, 
          { 
            id: Date.now(),
            name: file.name, 
            size: (file.size / 1024 / 1024).toFixed(2) + ' MB', 
            date: new Date().toLocaleDateString() 
          }
        ]);
        setIsUploading(false);
      }, 2000);
    }
  };

  const handleDeleteFile = (id) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  const subject = subjects.find(s => s.id === subjectId) || subjects[0];
  const subjectTopics = allTopics[subjectId] || allTopics.dsa;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Back button + Header */}
      <div>
        <button
          onClick={() => navigate('/courses')}
          className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400
            hover:text-slate-900 dark:hover:text-white transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Courses</span>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${subject.color} shadow-lg`}>
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {subject.code}
              </p>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {subject.name}
              </h1>
            </div>
          </div>

          <div className="w-48">
            <ProgressBar value={subject.progress} gradient={subject.color} size="md" showLabel />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/[0.04] w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-200
                ${isActive
                  ? 'bg-white dark:bg-surface-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        {activeTab === 'topics' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {subjectTopics.filter(t => t.completed).length} of {subjectTopics.length} topics completed
              </p>
              <div className="flex items-center gap-2 text-xs text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span className="font-medium">{subjectTopics.filter(t => t.important).length} important</span>
              </div>
            </div>
            <TopicList topics={subjectTopics} />
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="space-y-4">
            {/* Hidden File Input */}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept=".pdf,.doc,.docx,.txt" 
              className="hidden" 
            />

            {/* Upload Area */}
            <div className="bg-white dark:bg-surface-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] p-12 text-center transition-all">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-slate-100 dark:bg-surface-900 flex items-center justify-center border border-slate-200 dark:border-white/[0.04]">
                {isUploading ? (
                  <Loader2 className="w-8 h-8 text-accent-500 animate-spin" />
                ) : (
                  <FileText className="w-8 h-8 text-slate-300 dark:text-slate-500" />
                )}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                {isUploading ? 'Analyzing Document for AI Summary...' : 'Notes & PDFs'}
              </h3>
              <p className="text-sm text-slate-400 dark:text-slate-500 max-w-sm mx-auto">
                {isUploading 
                  ? 'Please wait while our AI extracts key information from your file.' 
                  : 'Upload your notes or PDFs here for AI-powered summarization and quick revision.'}
              </p>
              
              <button 
                onClick={handleUploadClick}
                disabled={isUploading}
                className="mt-6 px-6 py-2.5 rounded-xl gradient-accent text-white text-sm font-semibold
                shadow-md shadow-accent-500/20 hover:shadow-lg hover:shadow-accent-500/30 transition-all
                disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto">
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Processing
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" /> Upload Notes
                  </>
                )}
              </button>
            </div>

            {/* Uploaded Files List */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-3 mt-6">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 
                  Uploaded Documents
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {uploadedFiles.map(file => (
                    <motion.div 
                      key={file.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-surface-800 border border-slate-100 dark:border-white/[0.06] shadow-sm"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="p-2.5 rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-500/10 dark:text-accent-400 shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{file.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{file.size} • {file.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button className="text-xs font-semibold text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300">
                          Summary
                        </button>
                        <button 
                          onClick={() => handleDeleteFile(file.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'ai-summary' && (
          <div className="bg-white dark:bg-surface-800 rounded-2xl border border-slate-100 dark:border-white/[0.06] p-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-accent-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI-Generated Summary</h3>
            </div>
            <div className="prose prose-sm dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
              <p>
                <strong>{subject.name}</strong> is a core subject covering fundamental concepts essential for computer science.
                Here are the key areas to focus on:
              </p>
              <ul className="space-y-1.5">
                {subjectTopics.filter(t => t.important).map(t => (
                  <li key={t.id} className="text-slate-600 dark:text-slate-300">{t.name} — <span className="text-accent-600 dark:text-accent-400 font-medium">High Priority</span></li>
                ))}
              </ul>
              <p>
                Focus on understanding the core concepts rather than memorizing. Practice with real-world problems
                and previous year questions for best results.
              </p>
            </div>
            <button className="mt-5 flex items-center gap-2 text-sm font-semibold text-accent-600 dark:text-accent-400
              hover:text-accent-700 dark:hover:text-accent-300 transition-colors">
              <span>Copy Summary</span>
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
