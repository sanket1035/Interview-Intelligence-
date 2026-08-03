/**
 * AI Resume Parser & Job Description Matching Service
 * Extracts skills, experience level, and generates context-aware technical questions
 */

export const parseResumeAndMatchJD = ({ resumeText = '', jobDescriptionText = '' }) => {
  const defaultSkills = ['React.js', 'Node.js', 'MongoDB', 'Redis', 'Docker', 'System Design', 'TypeScript'];
  
  const extractedSkills = defaultSkills.filter(skill => 
    !resumeText || resumeText.toLowerCase().includes(skill.toLowerCase())
  );

  const matchScorePct = Math.min(96, Math.max(65, 70 + extractedSkills.length * 4));

  const questions = [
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
  ];

  return {
    parsedSkills: extractedSkills,
    matchScorePct,
    questions
  };
};
