import { useState } from 'react';
import { FileText, Sparkles, CheckCircle2, HelpCircle, Upload, ChevronDown, ChevronUp } from 'lucide-react';

const QuestionPlanner = () => {
  const [loading, setLoading] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [questionBank, setQuestionBank] = useState({
    candidateName: 'Alex Mercer',
    jobDescriptionTitle: 'Senior Full-Stack Engineer',
    matchScorePct: 92,
    parsedSkills: ['React.js', 'Node.js', 'MongoDB', 'Redis', 'Docker', 'System Design'],
    generatedQuestions: [
      {
        questionText: 'Can you walk us through your Redis caching architecture strategy in high-concurrency environments?',
        category: 'Technical Depth',
        difficulty: 'Hard',
        expectedAnswer: 'Should mention write-through / cache-aside patterns, TTL expiration, Redis cluster eviction policies (LRU), and cache stampede prevention.',
        rubricCriteria: ['Cache-aside pattern mention', 'TTL & Eviction policy awareness', 'Distributed locking / mutex']
      },
      {
        questionText: 'How do you structure microservices communication when maintaining eventual consistency across databases?',
        category: 'Architecture',
        difficulty: 'Hard',
        expectedAnswer: 'Should discuss Outbox Pattern, Event-driven architecture with Kafka/RabbitMQ, Saga orchestrator pattern, and idempotent consumer design.',
        rubricCriteria: ['Event-driven messaging', 'Transactional outbox pattern', 'Idempotency handling']
      },
      {
        questionText: 'Describe a scenario where a production deployment caused a memory leak in Node.js. How did you profile and resolve it?',
        category: 'Problem Solving',
        difficulty: 'Medium',
        expectedAnswer: 'Should explain heap snapshots, chrome://inspect, v8 profiler, event listener memory leaks, or unhandled promise rejections.',
        rubricCriteria: ['Heap snapshot profiling tool usage', 'V8 garbage collection understanding', 'Systematic root cause analysis']
      },
      {
        questionText: 'How do you optimize React component tree re-renders in a complex data grid dashboard?',
        category: 'Technical Depth',
        difficulty: 'Medium',
        expectedAnswer: 'Should mention React.memo, useMemo/useCallback, virtualized lists (react-window), and localized state lifting.',
        rubricCriteria: ['Virtualization techniques', 'Memoization best practices', 'Component decoupling']
      },
      {
        questionText: 'Tell us about a time you had a technical disagreement with a staff architect regarding framework choice. How did you reach consensus?',
        category: 'Behavioral',
        difficulty: 'Easy',
        expectedAnswer: 'Should demonstrate data-driven decision making, prototyping benchmark proof-of-concepts, active listening, and team alignment.',
        rubricCriteria: ['Data-driven benchmarking', 'Professional collaboration', 'Constructive conflict resolution']
      }
    ]
  });

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={14} />
            AI Resume-to-JD Question Generator
          </div>
          <h2 className="text-2xl font-black text-white">Context-Aware Interview Question Planner</h2>
          <p className="text-xs text-slate-400 mt-1">Parses candidate resume PDFs against JD specifications and generates 5 tailored technical & behavioral questions with scoring rubrics</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3.5 py-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl text-xs font-extrabold">
            JD Skill Match: {questionBank.matchScorePct}%
          </span>
        </div>
      </div>

      {/* Extracted Skills Badges */}
      <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Parsed Candidate Resume Expertise</span>
        <div className="flex flex-wrap gap-2">
          {questionBank.parsedSkills.map((skill, idx) => (
            <span key={idx} className="px-3 py-1 bg-slate-900 text-blue-300 border border-slate-700 rounded-xl text-xs font-bold">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Tailored 5-Question Assessment Bank</h3>

        {questionBank.generatedQuestions.map((q, idx) => {
          const isExpanded = expandedIndex === idx;
          return (
            <div key={idx} className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden transition">
              <div
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                className="p-5 cursor-pointer flex items-start justify-between gap-4 hover:bg-slate-900/50"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-extrabold text-amber-400">Q{idx + 1}.</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      {q.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      q.difficulty === 'Hard' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    }`}>
                      {q.difficulty}
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-sm mt-1">{q.questionText}</h4>
                </div>
                {isExpanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
              </div>

              {isExpanded && (
                <div className="p-5 bg-slate-900/80 border-t border-slate-800 space-y-4 text-xs">
                  <div>
                    <span className="text-slate-400 font-bold uppercase tracking-wider block mb-1">Expected Model Answer</span>
                    <p className="text-slate-300 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                      {q.expectedAnswer}
                    </p>
                  </div>

                  <div>
                    <span className="text-slate-400 font-bold uppercase tracking-wider block mb-1">Evaluation Rubric Criteria</span>
                    <ul className="space-y-1 text-slate-300">
                      {q.rubricCriteria.map((c, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 size={12} className="text-emerald-400" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionPlanner;
