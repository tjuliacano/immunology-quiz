import React, { useState, useEffect } from 'react';
import { BarChart3, Brain, Calendar, CheckCircle2, XCircle, TrendingUp, BookOpen, Award, RefreshCw } from 'lucide-react';

// Main App Component
export default function ImmunologyQuizApp() {
  const [currentView, setCurrentView] = useState('home');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [stats, setStats] = useState({
    totalAnswered: 0,
    correctAnswers: 0,
    streak: 0,
    lastQuizDate: null,
    topicPerformance: {},
    answeredQuestions: []
  });
  const [isInitialized, setIsInitialized] = useState(false);

  // Load stats from localStorage on mount
  useEffect(() => {
    const savedStats = localStorage.getItem('immunologyQuizStats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
    setIsInitialized(true);
  }, []);

  // Save stats to localStorage whenever they change
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('immunologyQuizStats', JSON.stringify(stats));
    }
  }, [stats, isInitialized]);

  // Sample questions - In production, these would come from processing your epub
  const sampleQuestions = [
    {
      id: 1,
      topic: "Innate Immunity",
      difficulty: "medium",
      question: "Which cells are considered the 'first responders' of the innate immune system and are capable of phagocytosing pathogens?",
      options: [
        "B lymphocytes",
        "Neutrophils and macrophages",
        "Natural killer cells",
        "T helper cells"
      ],
      correctAnswer: 1,
      explanation: "Neutrophils and macrophages are phagocytic cells that rapidly respond to infection. They engulf and destroy pathogens through phagocytosis, making them critical first-line defenders in innate immunity."
    },
    {
      id: 2,
      topic: "Adaptive Immunity",
      difficulty: "hard",
      question: "What is the primary function of MHC Class II molecules?",
      options: [
        "Present endogenous antigens to CD8+ T cells",
        "Present exogenous antigens to CD4+ T cells",
        "Bind to natural killer cell receptors",
        "Activate complement cascade"
      ],
      correctAnswer: 1,
      explanation: "MHC Class II molecules present exogenous antigens (from extracellular pathogens) to CD4+ T helper cells. This is crucial for initiating adaptive immune responses against bacteria and parasites."
    },
    {
      id: 3,
      topic: "Complement System",
      difficulty: "medium",
      question: "Which complement pathway is activated by antibody-antigen complexes?",
      options: [
        "Alternative pathway",
        "Lectin pathway",
        "Classical pathway",
        "Terminal pathway"
      ],
      correctAnswer: 2,
      explanation: "The classical pathway is activated when C1 complex binds to antibodies (IgG or IgM) that are bound to antigens. This represents a link between innate and adaptive immunity."
    },
    {
      id: 4,
      topic: "Cytokines",
      difficulty: "easy",
      question: "Which cytokine is primarily responsible for inducing fever during an immune response?",
      options: [
        "Interleukin-1 (IL-1)",
        "Interferon-gamma (IFN-γ)",
        "Transforming growth factor-beta (TGF-β)",
        "Interleukin-10 (IL-10)"
      ],
      correctAnswer: 0,
      explanation: "IL-1 is a key pyrogen that acts on the hypothalamus to raise body temperature. It's produced by macrophages and other cells in response to infection, creating an environment less favorable for pathogen growth."
    },
    {
      id: 5,
      topic: "B Cell Development",
      difficulty: "hard",
      question: "During B cell development, what process ensures that each B cell expresses only one type of antibody specificity?",
      options: [
        "Somatic hypermutation",
        "Allelic exclusion",
        "Class switching",
        "Affinity maturation"
      ],
      correctAnswer: 1,
      explanation: "Allelic exclusion ensures that only one heavy chain allele and one light chain allele are productively rearranged and expressed, guaranteeing each B cell produces antibodies of a single specificity."
    },
    {
      id: 6,
      topic: "T Cell Activation",
      difficulty: "medium",
      question: "What are the two signals required for full T cell activation?",
      options: [
        "Cytokines and chemokines",
        "MHC-peptide complex recognition and co-stimulation",
        "Antibody binding and complement activation",
        "Interferon and interleukin signaling"
      ],
      correctAnswer: 1,
      explanation: "Signal 1 is TCR recognition of MHC-peptide complex; Signal 2 is co-stimulation (typically CD28-B7 interaction). Both signals are required to prevent inappropriate T cell activation and maintain tolerance."
    },
    {
      id: 7,
      topic: "Hypersensitivity",
      difficulty: "medium",
      question: "Type I hypersensitivity reactions are mediated by which immunoglobulin?",
      options: [
        "IgG",
        "IgM",
        "IgE",
        "IgA"
      ],
      correctAnswer: 2,
      explanation: "IgE antibodies bind to mast cells and basophils via Fc receptors. Upon re-exposure to allergen, cross-linking of IgE triggers degranulation and immediate allergic reactions."
    },
    {
      id: 8,
      topic: "Antigen Processing",
      difficulty: "hard",
      question: "Where does the peptide loading onto MHC Class I molecules typically occur?",
      options: [
        "Extracellular space",
        "Endosome",
        "Endoplasmic reticulum",
        "Golgi apparatus"
      ],
      correctAnswer: 2,
      explanation: "Peptides from cytosolic proteins are transported into the ER by TAP transporters, where they are loaded onto MHC Class I molecules with help from chaperone proteins like tapasin."
    },
    {
      id: 9,
      topic: "Immunological Memory",
      difficulty: "easy",
      question: "Memory B cells differ from naive B cells in which key aspect?",
      options: [
        "They require higher antigen concentrations for activation",
        "They respond more rapidly upon re-exposure to antigen",
        "They cannot undergo class switching",
        "They lack surface immunoglobulin"
      ],
      correctAnswer: 1,
      explanation: "Memory B cells are long-lived and respond more quickly and vigorously to antigen re-exposure, requiring lower antigen doses and producing higher-affinity antibodies than naive B cells."
    },
    {
      id: 10,
      topic: "Autoimmunity",
      difficulty: "medium",
      question: "Central tolerance in T cells primarily occurs in which organ?",
      options: [
        "Bone marrow",
        "Spleen",
        "Thymus",
        "Lymph nodes"
      ],
      correctAnswer: 2,
      explanation: "The thymus is where developing T cells undergo positive and negative selection. Negative selection eliminates T cells with strong reactivity to self-antigens, establishing central tolerance."
    }
  ];

  const generateDailyQuestions = () => {
    // In production, this would use sophisticated algorithm:
    // - Spaced repetition
    // - Topic rotation
    // - Difficulty balancing
    // - Avoid recent questions
    
    const answered = stats.answeredQuestions || [];
    const unanswered = sampleQuestions.filter(q => !answered.includes(q.id));
    
    // Always try to return 10 questions
    // Prioritize unanswered questions, but fill with answered ones if needed
    let questionPool;
    if (unanswered.length >= 10) {
      // We have enough unanswered questions
      questionPool = unanswered;
    } else if (unanswered.length > 0) {
      // Mix unanswered with some answered questions to get 10 total
      const answeredQuestions = sampleQuestions.filter(q => answered.includes(q.id));
      const shuffledAnswered = [...answeredQuestions].sort(() => Math.random() - 0.5);
      const needed = 10 - unanswered.length;
      questionPool = [...unanswered, ...shuffledAnswered.slice(0, needed)];
    } else {
      // All questions have been answered, use all questions
      questionPool = sampleQuestions;
    }
    
    // Shuffle and take up to 10 (or all if we have fewer)
    const shuffled = [...questionPool].sort(() => Math.random() - 0.5);
    const maxQuestions = Math.min(10, shuffled.length);
    const result = shuffled.slice(0, maxQuestions);
    
    // Debug: log how many questions we're returning
    console.log(`Generated ${result.length} questions (${unanswered.length} unanswered, ${answered.length} answered, ${sampleQuestions.length} total)`);
    
    // Ensure we always return at least some questions
    if (result.length === 0) {
      console.warn('No questions generated! Using all sample questions as fallback.');
      return sampleQuestions.slice(0, 10);
    }
    
    return result;
  };

  const startDailyQuiz = () => {
    const dailyQuestions = generateDailyQuestions();
    setQuestions(dailyQuestions);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setCurrentView('quiz');
  };

  const handleAnswerSelect = (answerIndex) => {
    if (showExplanation) return; // Prevent changing answer after submission
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    // Update stats
    setStats(prev => ({
      ...prev,
      totalAnswered: prev.totalAnswered + 1,
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
      streak: isCorrect ? prev.streak + 1 : 0,
      answeredQuestions: [...(prev.answeredQuestions || []), currentQuestion.id],
      topicPerformance: {
        ...prev.topicPerformance,
        [currentQuestion.topic]: {
          total: (prev.topicPerformance[currentQuestion.topic]?.total || 0) + 1,
          correct: (prev.topicPerformance[currentQuestion.topic]?.correct || 0) + (isCorrect ? 1 : 0)
        }
      }
    }));
    
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // Quiz complete
      setStats(prev => ({ ...prev, lastQuizDate: new Date().toISOString() }));
      setCurrentView('complete');
    }
  };

  const resetStats = () => {
    if (confirm('Are you sure you want to reset all your progress? This cannot be undone.')) {
      setStats({
        totalAnswered: 0,
        correctAnswers: 0,
        streak: 0,
        lastQuizDate: null,
        topicPerformance: {},
        answeredQuestions: []
      });
      setCurrentView('home');
    }
  };

  // Render different views
  const renderHome = () => {
    const accuracy = stats.totalAnswered > 0 
      ? Math.round((stats.correctAnswers / stats.totalAnswered) * 100) 
      : 0;

    return (
      <div className="home-view">
        <div className="hero-section">
          <div className="hero-content">
            <div className="hero-icon">
              <Brain size={64} strokeWidth={1.5} />
            </div>
            <h1>Immunology Daily Quiz</h1>
            <p className="subtitle">Master cellular and molecular immunology through daily practice</p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <BarChart3 size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalAnswered}</div>
              <div className="stat-label">Questions Answered</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <CheckCircle2 size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{accuracy}%</div>
              <div className="stat-label">Accuracy</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <TrendingUp size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.streak}</div>
              <div className="stat-label">Current Streak</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Award size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.correctAnswers}</div>
              <div className="stat-label">Correct Answers</div>
            </div>
          </div>
        </div>

        <div className="action-section">
          <button className="primary-button" onClick={startDailyQuiz}>
            <Calendar size={20} />
            Start Today's Quiz
          </button>
          <button className="secondary-button" onClick={() => setCurrentView('stats')}>
            <BarChart3 size={20} />
            View Detailed Stats
          </button>
        </div>

        {stats.lastQuizDate && (
          <div className="last-quiz">
            Last quiz: {new Date(stats.lastQuizDate).toLocaleDateString()}
          </div>
        )}
      </div>
    );
  };

  const renderQuiz = () => {
    if (questions.length === 0) return null;
    
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    return (
      <div className="quiz-view">
        <div className="quiz-header">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
          <div className="quiz-meta">
            <span className="question-count">Question {currentQuestionIndex + 1} of {questions.length}</span>
            <span className="topic-badge">{currentQuestion.topic}</span>
            <span className="difficulty-badge difficulty-{currentQuestion.difficulty}">
              {currentQuestion.difficulty}
            </span>
          </div>
        </div>

        <div className="question-container">
          <h2 className="question-text">{currentQuestion.question}</h2>

          <div className="options-list">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectAnswer = index === currentQuestion.correctAnswer;
              
              let className = 'option-card';
              if (showExplanation) {
                if (isCorrectAnswer) className += ' correct';
                else if (isSelected) className += ' incorrect';
                else className += ' disabled';
              } else if (isSelected) {
                className += ' selected';
              }

              return (
                <button
                  key={index}
                  className={className}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showExplanation}
                >
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                  <span className="option-text">{option}</span>
                  {showExplanation && isCorrectAnswer && (
                    <CheckCircle2 className="option-icon" size={20} />
                  )}
                  {showExplanation && isSelected && !isCorrectAnswer && (
                    <XCircle className="option-icon" size={20} />
                  )}
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div className={`explanation-box ${isCorrect ? 'correct' : 'incorrect'}`}>
              <div className="explanation-header">
                {isCorrect ? (
                  <>
                    <CheckCircle2 size={24} />
                    <span>Correct!</span>
                  </>
                ) : (
                  <>
                    <XCircle size={24} />
                    <span>Incorrect</span>
                  </>
                )}
              </div>
              <p className="explanation-text">{currentQuestion.explanation}</p>
            </div>
          )}

          <div className="quiz-actions">
            {!showExplanation ? (
              <button 
                className="primary-button"
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
              >
                Submit Answer
              </button>
            ) : (
              <button className="primary-button" onClick={handleNextQuestion}>
                {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Complete Quiz'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderComplete = () => {
    const todayCorrect = questions.filter((q, idx) => 
      stats.answeredQuestions.includes(q.id)
    ).length;
    const todayAccuracy = Math.round((todayCorrect / questions.length) * 100);

    return (
      <div className="complete-view">
        <div className="complete-content">
          <div className="complete-icon">
            <Award size={80} strokeWidth={1.5} />
          </div>
          <h1>Quiz Complete!</h1>
          <p className="complete-subtitle">Great work on today's practice session</p>

          <div className="complete-stats">
            <div className="complete-stat">
              <div className="complete-stat-value">{todayCorrect}/{questions.length}</div>
              <div className="complete-stat-label">Correct Today</div>
            </div>
            <div className="complete-stat">
              <div className="complete-stat-value">{todayAccuracy}%</div>
              <div className="complete-stat-label">Today's Accuracy</div>
            </div>
            <div className="complete-stat">
              <div className="complete-stat-value">{stats.streak}</div>
              <div className="complete-stat-label">Current Streak</div>
            </div>
          </div>

          <div className="complete-actions">
            <button className="primary-button" onClick={() => setCurrentView('home')}>
              <BookOpen size={20} />
              Back to Home
            </button>
            <button className="secondary-button" onClick={() => setCurrentView('stats')}>
              <BarChart3 size={20} />
              View Stats
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderStats = () => {
    const accuracy = stats.totalAnswered > 0 
      ? Math.round((stats.correctAnswers / stats.totalAnswered) * 100) 
      : 0;

    const topicData = Object.entries(stats.topicPerformance || {}).map(([topic, data]) => ({
      topic,
      accuracy: Math.round((data.correct / data.total) * 100),
      total: data.total
    })).sort((a, b) => b.total - a.total);

    return (
      <div className="stats-view">
        <div className="stats-header">
          <h1>Performance Statistics</h1>
          <button className="icon-button" onClick={() => setCurrentView('home')}>
            Back
          </button>
        </div>

        <div className="stats-overview">
          <div className="overview-card">
            <div className="overview-label">Total Questions</div>
            <div className="overview-value">{stats.totalAnswered}</div>
          </div>
          <div className="overview-card">
            <div className="overview-label">Overall Accuracy</div>
            <div className="overview-value">{accuracy}%</div>
          </div>
          <div className="overview-card">
            <div className="overview-label">Best Streak</div>
            <div className="overview-value">{stats.streak}</div>
          </div>
        </div>

        {topicData.length > 0 && (
          <div className="topic-performance">
            <h2>Performance by Topic</h2>
            <div className="topic-list">
              {topicData.map(({ topic, accuracy, total }) => (
                <div key={topic} className="topic-item">
                  <div className="topic-info">
                    <div className="topic-name">{topic}</div>
                    <div className="topic-meta">{total} questions</div>
                  </div>
                  <div className="topic-accuracy">
                    <div className="accuracy-bar">
                      <div 
                        className="accuracy-fill" 
                        style={{ width: `${accuracy}%` }}
                      />
                    </div>
                    <span className="accuracy-value">{accuracy}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="danger-zone">
          <h3>Danger Zone</h3>
          <p>Reset all statistics and start fresh. This action cannot be undone.</p>
          <button className="danger-button" onClick={resetStats}>
            <RefreshCw size={16} />
            Reset All Stats
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app {
          min-height: 100vh;
          background: linear-gradient(135deg, #0a1628 0%, #1a2744 100%);
          font-family: 'Charter', 'Georgia', serif;
          color: #e8f0f8;
          padding: 20px;
        }

        /* Home View */
        .home-view {
          max-width: 1000px;
          margin: 0 auto;
          padding: 40px 20px;
        }

        .hero-section {
          text-align: center;
          margin-bottom: 60px;
          padding: 60px 20px;
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%);
          border-radius: 24px;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .hero-icon {
          color: #60a5fa;
          margin-bottom: 24px;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .hero-content h1 {
          font-size: 3rem;
          font-weight: 300;
          margin-bottom: 16px;
          background: linear-gradient(135deg, #60a5fa, #a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -0.02em;
        }

        .subtitle {
          font-size: 1.25rem;
          color: #94a3b8;
          font-weight: 300;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }

        .stat-card {
          background: rgba(30, 41, 59, 0.6);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 16px;
          padding: 24px;
          display: flex;
          gap: 16px;
          align-items: center;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          border-color: rgba(59, 130, 246, 0.4);
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.15);
        }

        .stat-icon {
          color: #60a5fa;
          opacity: 0.8;
        }

        .stat-content {
          flex: 1;
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 600;
          color: #e8f0f8;
          line-height: 1;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 0.875rem;
          color: #94a3b8;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .action-section {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .primary-button {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          color: white;
          border: none;
          padding: 16px 32px;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          font-family: 'Inter', -apple-system, sans-serif;
          box-shadow: 0 4px 16px rgba(59, 130, 246, 0.3);
        }

        .primary-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.4);
        }

        .primary-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .secondary-button {
          background: rgba(30, 41, 59, 0.6);
          color: #e8f0f8;
          border: 1px solid rgba(59, 130, 246, 0.3);
          padding: 16px 32px;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .secondary-button:hover {
          background: rgba(30, 41, 59, 0.8);
          border-color: rgba(59, 130, 246, 0.5);
          transform: translateY(-2px);
        }

        .last-quiz {
          text-align: center;
          margin-top: 32px;
          color: #64748b;
          font-size: 0.875rem;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        /* Quiz View */
        .quiz-view {
          max-width: 800px;
          margin: 0 auto;
        }

        .quiz-header {
          margin-bottom: 40px;
        }

        .progress-bar {
          height: 4px;
          background: rgba(30, 41, 59, 0.6);
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 16px;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          transition: width 0.5s ease;
        }

        .quiz-meta {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 0.875rem;
        }

        .question-count {
          color: #94a3b8;
        }

        .topic-badge {
          background: rgba(59, 130, 246, 0.2);
          color: #60a5fa;
          padding: 4px 12px;
          border-radius: 6px;
          font-weight: 500;
        }

        .difficulty-badge {
          padding: 4px 12px;
          border-radius: 6px;
          font-weight: 500;
        }

        .difficulty-easy {
          background: rgba(34, 197, 94, 0.2);
          color: #4ade80;
        }

        .difficulty-medium {
          background: rgba(251, 191, 36, 0.2);
          color: #fbbf24;
        }

        .difficulty-hard {
          background: rgba(239, 68, 68, 0.2);
          color: #f87171;
        }

        .question-container {
          background: rgba(30, 41, 59, 0.4);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 20px;
          padding: 40px;
        }

        .question-text {
          font-size: 1.5rem;
          font-weight: 400;
          margin-bottom: 32px;
          line-height: 1.6;
          color: #e8f0f8;
        }

        .options-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 32px;
        }

        .option-card {
          background: rgba(15, 23, 42, 0.6);
          border: 2px solid rgba(71, 85, 105, 0.4);
          border-radius: 12px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 1rem;
        }

        .option-card:hover:not(.disabled) {
          border-color: rgba(59, 130, 246, 0.6);
          background: rgba(30, 41, 59, 0.6);
        }

        .option-card.selected {
          border-color: #3b82f6;
          background: rgba(59, 130, 246, 0.1);
        }

        .option-card.correct {
          border-color: #22c55e;
          background: rgba(34, 197, 94, 0.1);
        }

        .option-card.incorrect {
          border-color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
        }

        .option-card.disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }

        .option-letter {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(59, 130, 246, 0.2);
          color: #60a5fa;
          font-weight: 600;
          flex-shrink: 0;
        }

        .option-card.correct .option-letter {
          background: rgba(34, 197, 94, 0.2);
          color: #22c55e;
        }

        .option-card.incorrect .option-letter {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .option-text {
          flex: 1;
          color: #e8f0f8;
        }

        .option-icon {
          flex-shrink: 0;
        }

        .option-card.correct .option-icon {
          color: #22c55e;
        }

        .option-card.incorrect .option-icon {
          color: #ef4444;
        }

        .explanation-box {
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 24px;
          animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .explanation-box.correct {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.3);
        }

        .explanation-box.incorrect {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .explanation-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          font-weight: 600;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .explanation-box.correct .explanation-header {
          color: #22c55e;
        }

        .explanation-box.incorrect .explanation-header {
          color: #ef4444;
        }

        .explanation-text {
          color: #cbd5e1;
          line-height: 1.6;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .quiz-actions {
          display: flex;
          justify-content: center;
        }

        /* Complete View */
        .complete-view {
          max-width: 600px;
          margin: 0 auto;
          padding: 40px 20px;
        }

        .complete-content {
          background: rgba(30, 41, 59, 0.4);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 24px;
          padding: 60px 40px;
          text-align: center;
        }

        .complete-icon {
          color: #fbbf24;
          margin-bottom: 24px;
          animation: scaleIn 0.5s ease;
        }

        @keyframes scaleIn {
          from {
            transform: scale(0);
          }
          to {
            transform: scale(1);
          }
        }

        .complete-content h1 {
          font-size: 2.5rem;
          font-weight: 300;
          margin-bottom: 12px;
        }

        .complete-subtitle {
          font-size: 1.125rem;
          color: #94a3b8;
          margin-bottom: 40px;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .complete-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 40px;
          padding: 32px 0;
          border-top: 1px solid rgba(71, 85, 105, 0.3);
          border-bottom: 1px solid rgba(71, 85, 105, 0.3);
        }

        .complete-stat-value {
          font-size: 2rem;
          font-weight: 600;
          color: #60a5fa;
          margin-bottom: 8px;
        }

        .complete-stat-label {
          font-size: 0.875rem;
          color: #94a3b8;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .complete-actions {
          display: flex;
          gap: 12px;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* Stats View */
        .stats-view {
          max-width: 900px;
          margin: 0 auto;
          padding: 40px 20px;
        }

        .stats-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }

        .stats-header h1 {
          font-size: 2.5rem;
          font-weight: 300;
        }

        .icon-button {
          background: rgba(30, 41, 59, 0.6);
          color: #e8f0f8;
          border: 1px solid rgba(59, 130, 246, 0.3);
          padding: 12px 24px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .icon-button:hover {
          background: rgba(30, 41, 59, 0.8);
          border-color: rgba(59, 130, 246, 0.5);
        }

        .stats-overview {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }

        .overview-card {
          background: rgba(30, 41, 59, 0.6);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 16px;
          padding: 24px;
          text-align: center;
        }

        .overview-label {
          font-size: 0.875rem;
          color: #94a3b8;
          margin-bottom: 8px;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .overview-value {
          font-size: 2.5rem;
          font-weight: 600;
          color: #60a5fa;
        }

        .topic-performance {
          background: rgba(30, 41, 59, 0.4);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 16px;
          padding: 32px;
          margin-bottom: 40px;
        }

        .topic-performance h2 {
          font-size: 1.5rem;
          font-weight: 300;
          margin-bottom: 24px;
        }

        .topic-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .topic-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          background: rgba(15, 23, 42, 0.6);
          border-radius: 12px;
        }

        .topic-info {
          flex: 1;
        }

        .topic-name {
          font-weight: 500;
          color: #e8f0f8;
          margin-bottom: 4px;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .topic-meta {
          font-size: 0.875rem;
          color: #64748b;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .topic-accuracy {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 200px;
        }

        .accuracy-bar {
          flex: 1;
          height: 8px;
          background: rgba(71, 85, 105, 0.3);
          border-radius: 4px;
          overflow: hidden;
        }

        .accuracy-fill {
          height: 100%;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          border-radius: 4px;
          transition: width 0.5s ease;
        }

        .accuracy-value {
          font-weight: 600;
          color: #60a5fa;
          min-width: 45px;
          text-align: right;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .danger-zone {
          background: rgba(127, 29, 29, 0.2);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 16px;
          padding: 24px;
        }

        .danger-zone h3 {
          font-size: 1.25rem;
          font-weight: 500;
          color: #fca5a5;
          margin-bottom: 8px;
        }

        .danger-zone p {
          color: #cbd5e1;
          margin-bottom: 16px;
          font-family: 'Inter', -apple-system, sans-serif;
          font-size: 0.875rem;
        }

        .danger-button {
          background: rgba(239, 68, 68, 0.2);
          color: #fca5a5;
          border: 1px solid rgba(239, 68, 68, 0.4);
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .danger-button:hover {
          background: rgba(239, 68, 68, 0.3);
          border-color: rgba(239, 68, 68, 0.6);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 2rem;
          }

          .subtitle {
            font-size: 1rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .complete-stats {
            grid-template-columns: 1fr;
          }

          .question-container {
            padding: 24px;
          }

          .question-text {
            font-size: 1.25rem;
          }

          .topic-accuracy {
            min-width: 150px;
          }
        }
      `}</style>

      {currentView === 'home' && renderHome()}
      {currentView === 'quiz' && renderQuiz()}
      {currentView === 'complete' && renderComplete()}
      {currentView === 'stats' && renderStats()}
    </div>
  );
}
