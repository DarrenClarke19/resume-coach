'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/globals/auth-context';
import AnimatedCard from '@/components/UI/AnimatedCard';
import AnimatedButton from '@/components/UI/AnimatedButton';
import AnimatedContainer from '@/components/UI/AnimatedContainer';
import { motion } from 'framer-motion';

export default function ResultsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'analysis' | 'matching' | 'questions'>('analysis');

  // Check URL parameters for tab selection
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tabParam = urlParams.get('tab');
    if (tabParam && ['analysis', 'matching', 'questions'].includes(tabParam)) {
      setActiveTab(tabParam as 'analysis' | 'matching' | 'questions');
    }
  }, []);

  // Debug: Log data when component mounts
  useEffect(() => {
    console.log('🔍 Results page mounted');
    const stored = localStorage.getItem('resumeAnalysisResult');
    console.log('🔍 localStorage content:', stored);
    
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        console.log('🔍 Parsed localStorage data:', parsed);
        console.log('🔍 Data type:', typeof parsed);
        console.log('🔍 Is object:', typeof parsed === 'object');
        console.log('🔍 Keys:', Object.keys(parsed));
      } catch (error) {
        console.error('🔍 Error parsing localStorage:', error);
      }
    }
  }, []);

  // Get real data from localStorage
  const getAnalysisResults = () => {
    try {
      const stored = localStorage.getItem('resumeAnalysisResult');
      console.log('🔍 Raw stored data:', stored);
      
      if (stored) {
        const parsed = JSON.parse(stored);
        console.log('🔍 Parsed data:', parsed);
        console.log('🔍 Data structure:', Object.keys(parsed));
        console.log('🔍 Full parsed object:', JSON.stringify(parsed, null, 2));
        
        // Handle the case where the response is already in the correct format
        if (parsed.summary && parsed.suggestions && parsed.score !== undefined) {
          console.log('🔍 Data already in correct format');
          return {
            summary: parsed.summary,
            suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
            score: typeof parsed.score === 'number' ? parsed.score : 0
          };
        }
        
        // Handle the case where the response is wrapped in an 'analysis' object
        if (parsed.analysis && typeof parsed.analysis === 'object') {
          console.log('🔍 Data wrapped in analysis object');
          const analysis = parsed.analysis;
          return {
            summary: analysis.summary || analysis.feedback || analysis.message || analysis.result || "Analysis completed successfully.",
            suggestions: Array.isArray(analysis.suggestions) ? analysis.suggestions : [],
            score: typeof analysis.score === 'number' ? analysis.score : 0
          };
        }
        
        // Fallback: try to extract from any available fields
        const transformed = {
          summary: parsed.summary || parsed.feedback || parsed.message || parsed.analysis || parsed.result || "Analysis completed successfully.",
          suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
          score: typeof parsed.score === 'number' ? parsed.score : 0
        };
        
        console.log('🔍 Transformed data:', transformed);
        console.log('🔍 Summary found:', !!transformed.summary);
        console.log('🔍 Suggestions count:', transformed.suggestions.length);
        console.log('🔍 Score found:', transformed.score);
        
        return transformed;
      }
    } catch (error) {
      console.error('Error parsing stored results:', error);
    }
    
    console.log('🔍 No stored data found');
    // Return empty data if no stored results
    return {
      summary: "No analysis results available. Please upload a resume first.",
      suggestions: [],
      score: 0
    };
  };

  const analysisResults = getAnalysisResults();

  // Get real job matching data from localStorage
  const getMatchingResults = () => {
    try {
      const stored = localStorage.getItem('jobMatchingResult');
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          matchScore: parsed.matchScore || parsed.score || parsed.rating || 0,
          missingSkills: parsed.missingSkills || parsed.missing || parsed.skills || [],
          suggestions: parsed.suggestions || parsed.recommendations || parsed.advice || []
        };
      }
    } catch (error) {
      console.error('Error parsing job matching results:', error);
    }
    
    return {
      matchScore: 0,
      missingSkills: [],
      suggestions: []
    };
  };

  // Get real interview questions data from localStorage
  const getInterviewQuestions = () => {
    try {
      const stored = localStorage.getItem('interviewQuestionsResult');
      if (stored) {
        const parsed = JSON.parse(stored);
        return [
          {
            type: "Technical",
            questions: parsed.technicalQuestions || parsed.technical || parsed.questions?.technical || []
          },
          {
            type: "Behavioral",
            questions: parsed.behavioralQuestions || parsed.behavioral || parsed.questions?.behavioral || []
          }
        ];
      }
    } catch (error) {
      console.error('Error parsing interview questions:', error);
    }
    
    return [
      {
        type: "Technical",
        questions: []
      },
      {
        type: "Behavioral",
        questions: []
      }
    ];
  };

  const matchingResults = getMatchingResults();
  const interviewQuestions = getInterviewQuestions();

  return (
    <div className="min-vh-100 bg-gradient-dark">
      <AnimatedContainer>
        <div className="container-fluid">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="row mb-5"
          >
            <div className="col-12">
              <div className="text-center py-4">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mb-4"
                >
                  <div className="bg-gradient-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                       style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-graph-up text-white" style={{ fontSize: '2rem' }}></i>
                  </div>
                </motion.div>
                
                <h1 className="display-4 text-dark-primary fw-bold mb-3">Analysis Results</h1>
                <p className="lead text-dark-secondary mb-4">
                  AI-powered insights to enhance your career
                </p>
                
                <div className="d-flex justify-content-center">
                  <AnimatedButton variant="outline" ripple className="px-4 py-2">
                    <i className="bi bi-download me-2"></i>
                    Export Report
                  </AnimatedButton>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="row mb-5"
          >
            <div className="col-12">
              <div className="nav nav-pills nav-fill bg-dark-tertiary rounded-3 p-2">
                <button
                  className={`nav-link rounded-2 ${activeTab === 'analysis' ? 'active bg-primary' : 'text-dark-secondary'}`}
                  onClick={() => setActiveTab('analysis')}
                >
                  <i className="bi bi-file-text me-2"></i>
                  Resume Analysis
                </button>
                <button
                  className={`nav-link rounded-2 ${activeTab === 'matching' ? 'active bg-success' : 'text-dark-secondary'}`}
                  onClick={() => setActiveTab('matching')}
                >
                  <i className="bi bi-briefcase me-2"></i>
                  Job Matching
                </button>
                <button
                  className={`nav-link rounded-2 ${activeTab === 'questions' ? 'active bg-warning' : 'text-dark-secondary'}`}
                  onClick={() => setActiveTab('questions')}
                >
                  <i className="bi bi-chat-quote me-2"></i>
                  Interview Questions
                </button>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <div className="row">
            <div className="col-12">
              {activeTab === 'analysis' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <AnimatedCard delay={0.2} className="border-0 shadow-dark-xl">
                    <div className="position-relative overflow-hidden rounded-3">
                      <div className="bg-gradient-primary position-absolute top-0 start-0 w-100 h-100 opacity-10"></div>
                      <div className="position-relative p-5">
                        <div className="d-flex align-items-center mb-5">
                          <div className="bg-primary bg-opacity-20 rounded-circle p-4 me-4">
                            <i className="bi bi-file-earmark-text text-primary" style={{ fontSize: '2.5rem' }}></i>
                          </div>
                          <div className="flex-grow-1">
                            <h2 className="text-dark-primary mb-2 fw-bold">Resume Analysis</h2>
                            <div className="d-flex align-items-center">
                              <div className="progress me-4" style={{ width: '300px', height: '12px' }}>
                                <div className="progress-bar bg-primary" style={{ width: `${analysisResults.score}%` }}></div>
                              </div>
                              <span className="text-dark-primary fw-bold fs-4">{analysisResults.score}% Score</span>
                            </div>
                          </div>
                        </div>

                                                 <div className="mb-5">
                           <h4 className="text-dark-primary mb-3 fw-bold">Summary</h4>
                           <p className="text-dark-secondary fs-5">
                             {typeof analysisResults.summary === 'string' ? analysisResults.summary : String(analysisResults.summary)}
                           </p>
                         </div>

                                                 <div>
                           <h4 className="text-dark-primary mb-4 fw-bold">Suggestions for Improvement</h4>
                           {analysisResults.suggestions.length > 0 ? (
                             <div className="row g-4">
                               {analysisResults.suggestions.map((suggestion: any, index: number) => {
                                 // Ensure suggestion is a string
                                 const suggestionText = typeof suggestion === 'string' ? suggestion : String(suggestion);
                                 return (
                                   <div key={index} className="col-md-6">
                                     <div className="d-flex align-items-start p-4 bg-dark-tertiary rounded-3 border border-dark-primary">
                                       <div className="bg-warning bg-opacity-20 rounded-circle p-2 me-3 mt-1">
                                         <i className="bi bi-lightbulb text-warning"></i>
                                       </div>
                                       <span className="text-dark-secondary">{suggestionText}</span>
                                     </div>
                                   </div>
                                 );
                               })}
                             </div>
                           ) : (
                             <div className="text-center py-4">
                               <p className="text-dark-muted">No suggestions available yet.</p>
                             </div>
                           )}
                         </div>
                      </div>
                    </div>
                  </AnimatedCard>
                </motion.div>
              )}

              {activeTab === 'matching' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <AnimatedCard delay={0.2} className="border-0 shadow-dark-xl">
                    <div className="position-relative overflow-hidden rounded-3">
                      <div className="bg-gradient-success position-absolute top-0 start-0 w-100 h-100 opacity-10"></div>
                      <div className="position-relative p-5">
                        <div className="d-flex align-items-center mb-5">
                          <div className="bg-success bg-opacity-20 rounded-circle p-4 me-4">
                            <i className="bi bi-briefcase text-success" style={{ fontSize: '2.5rem' }}></i>
                          </div>
                          <div className="flex-grow-1">
                            <h2 className="text-dark-primary mb-2 fw-bold">Job Matching Results</h2>
                            <div className="d-flex align-items-center">
                              <div className="progress me-4" style={{ width: '300px', height: '12px' }}>
                                <div className="progress-bar bg-success" style={{ width: `${matchingResults.matchScore}%` }}></div>
                              </div>
                              <span className="text-dark-primary fw-bold fs-4">{matchingResults.matchScore}% Match</span>
                            </div>
                          </div>
                        </div>

                        <div className="row g-5">
                          <div className="col-md-6">
                            <h4 className="text-dark-primary mb-4 fw-bold">Missing Skills</h4>
                                                         {matchingResults.missingSkills.length > 0 ? (
                               <div className="d-flex flex-wrap gap-3">
                                 {matchingResults.missingSkills.map((skill: any, index: number) => {
                                   const skillText = typeof skill === 'string' ? skill : String(skill);
                                   return (
                                     <span key={index} className="badge bg-danger fs-6 px-3 py-2">
                                       {skillText}
                                     </span>
                                   );
                                 })}
                               </div>
                             ) : (
                               <p className="text-dark-muted">No missing skills identified yet.</p>
                             )}
                          </div>
                          <div className="col-md-6">
                            <h4 className="text-dark-primary mb-4 fw-bold">Recommendations</h4>
                                                         {matchingResults.suggestions.length > 0 ? (
                               <div className="space-y-3">
                                 {matchingResults.suggestions.map((suggestion: any, index: number) => {
                                   const suggestionText = typeof suggestion === 'string' ? suggestion : String(suggestion);
                                   return (
                                     <div key={index} className="d-flex align-items-start p-3 bg-dark-tertiary rounded-3 border border-dark-primary">
                                       <div className="bg-primary bg-opacity-20 rounded-circle p-2 me-3 mt-1">
                                         <i className="bi bi-arrow-right text-primary"></i>
                                       </div>
                                       <span className="text-dark-secondary">{suggestionText}</span>
                                     </div>
                                   );
                                 })}
                               </div>
                             ) : (
                               <p className="text-dark-muted">No recommendations available yet.</p>
                             )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </AnimatedCard>
                </motion.div>
              )}

              {activeTab === 'questions' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <AnimatedCard delay={0.2} className="border-0 shadow-dark-xl">
                    <div className="position-relative overflow-hidden rounded-3">
                      <div className="bg-gradient-warning position-absolute top-0 start-0 w-100 h-100 opacity-10"></div>
                      <div className="position-relative p-5">
                        <div className="d-flex align-items-center mb-5">
                          <div className="bg-warning bg-opacity-20 rounded-circle p-4 me-4">
                            <i className="bi bi-chat-quote text-warning" style={{ fontSize: '2.5rem' }}></i>
                          </div>
                          <div>
                            <h2 className="text-dark-primary mb-2 fw-bold">Interview Questions</h2>
                            <p className="text-dark-secondary fs-5 mb-0">Role-specific questions for Software Engineer position</p>
                          </div>
                        </div>

                        <div className="row g-5">
                          {interviewQuestions.map((category, index) => (
                            <div key={index} className="col-md-6">
                              <div className="bg-dark-tertiary rounded-3 p-4 border border-dark-primary">
                                <h4 className="text-dark-primary mb-4 fw-bold">
                                  <i className={`bi ${category.type === 'Technical' ? 'bi-code-slash' : 'bi-people'} me-3`}></i>
                                  {category.type} Questions
                                </h4>
                                                                 {category.questions.length > 0 ? (
                                   <div className="space-y-3">
                                     {category.questions.map((question: any, qIndex: number) => {
                                       const questionText = typeof question === 'string' ? question : String(question);
                                       return (
                                         <div key={qIndex} className="p-4 bg-dark-secondary rounded-3 border border-dark-primary">
                                           <div className="d-flex align-items-start">
                                             <span className="badge bg-primary me-3 mt-1 fs-6">{qIndex + 1}</span>
                                             <p className="text-dark-secondary mb-0 fs-6">{questionText}</p>
                                           </div>
                                         </div>
                                       );
                                     })}
                                   </div>
                                 ) : (
                                   <div className="text-center py-4">
                                     <p className="text-dark-muted">No {category.type.toLowerCase()} questions generated yet.</p>
                                   </div>
                                 )}
                              </div>
                            </div>
                          ))}
                        </div>

                                                 <div className="text-center mt-5">
                           <AnimatedButton variant="primary" ripple size="lg" className="px-5 py-3">
                             <i className="bi bi-play-circle me-2"></i>
                             Start Mock Interview
                           </AnimatedButton>
                         </div>
                         
                         {/* Temporary Debug Section */}
                         <div className="mt-5 p-4 bg-dark-secondary rounded-3 border border-dark-primary">
                           <h5 className="text-dark-primary mb-3">Debug Info</h5>
                           <div className="row">
                             <div className="col-md-6">
                               <h6>Raw localStorage Data:</h6>
                               <pre className="text-dark-secondary small bg-dark-tertiary p-2 rounded">
                                 {localStorage.getItem('resumeAnalysisResult') || 'No data'}
                               </pre>
                             </div>
                             <div className="col-md-6">
                               <h6>Parsed Data:</h6>
                               <pre className="text-dark-secondary small bg-dark-tertiary p-2 rounded">
                                 {JSON.stringify(analysisResults, null, 2)}
                               </pre>
                             </div>
                           </div>
                         </div>
                      </div>
                    </div>
                  </AnimatedCard>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </AnimatedContainer>
    </div>
  );
} 