'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/globals/auth-context';
import AnimatedCard from '@/components/UI/AnimatedCard';
import AnimatedButton from '@/components/UI/AnimatedButton';
import AnimatedContainer from '@/components/UI/AnimatedContainer';
import { motion } from 'framer-motion';
import apiService from '@/services/api';

export default function HomePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && (file.type === 'application/pdf' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
      setSelectedFile(file);
    }
  };

  const handleResumeAnalysis = async () => {
    if (!selectedFile) return;
    
    setIsAnalyzing(true);
    
    try {
      const result = await apiService.uploadResume(selectedFile);
      console.log('Resume analysis result:', result);
      
      // Store the result in localStorage
      localStorage.setItem('resumeAnalysisResult', JSON.stringify(result));
      

      
      // Navigate to results page
      router.push('/results');
    } catch (error) {
      console.error('Resume analysis failed:', error);
      // Show more detailed error message
      const errorMessage = error instanceof Error ? error.message : 'Failed to analyze resume. Please try again.';
      alert(`Error: ${errorMessage}`);
    } finally {
      setIsAnalyzing(false);
    }
  };



  const handleJobMatching = async () => {
    if (!jobDescription.trim()) return;
    
    try {
      // Get the resume text from localStorage if available
      const storedResume = localStorage.getItem('resumeAnalysisResult');
      let resumeText = '';
      
      if (storedResume) {
        const parsed = JSON.parse(storedResume);
        resumeText = parsed.resumeText || '';
      }
      
      if (!resumeText) {
        alert('Please upload and analyze a resume first before comparing with job descriptions.');
        return;
      }
      
      const result = await apiService.compareJob(resumeText, jobDescription);
      
      // Store the job matching result
      localStorage.setItem('jobMatchingResult', JSON.stringify(result));
      
      // Navigate to results page with matching tab
      router.push('/results?tab=matching');
    } catch (error) {
      console.error('Job matching failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to compare resume with job description. Please try again.';
      alert(`Error: ${errorMessage}`);
    }
  };

  const handleInterviewQuestions = async () => {
    try {
      // Get the resume text from localStorage if available
      const storedResume = localStorage.getItem('resumeAnalysisResult');
      let resumeText = '';
      
      if (storedResume) {
        const parsed = JSON.parse(storedResume);
        resumeText = parsed.resumeText || '';
      }
      
      if (!resumeText) {
        alert('Please upload and analyze a resume first before generating interview questions.');
        return;
      }
      
      // Get the selected role from the dropdown
      const roleSelect = document.querySelector('select') as HTMLSelectElement;
      const targetRole = roleSelect?.value || 'Software Engineer';
      
      const result = await apiService.generateInterviewQuestions(resumeText, targetRole);
      
      // Store the interview questions result
      localStorage.setItem('interviewQuestionsResult', JSON.stringify(result));
      
      // Navigate to results page with questions tab
      router.push('/results?tab=questions');
    } catch (error) {
      console.error('Interview questions generation failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate interview questions. Please try again.';
      alert(`Error: ${errorMessage}`);
    }
  };

  return (
    <div className="min-vh-100 bg-gradient-dark">
      <AnimatedContainer>
        <div className="container-fluid">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="row mb-5"
          >
            <div className="col-12">
              <div className="text-center py-5">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mb-4"
                >
                  <div className="bg-gradient-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                       style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-stars text-white" style={{ fontSize: '2rem' }}></i>
                  </div>
                </motion.div>
                
                <h1 className="display-4 text-dark-primary fw-bold mb-3">
                  Welcome back, {user?.name}! 👋
                </h1>
                <p className="lead text-dark-secondary mb-4" style={{ fontSize: '1.25rem' }}>
                  Transform your career with AI-powered resume analysis and interview preparation
                </p>
                
                                 <div className="d-flex justify-content-center gap-3 flex-wrap mb-3">
                   <div className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 fs-6">
                     <i className="bi bi-robot me-2"></i>
                     AI-Powered Analysis
                   </div>
                   <div className="badge bg-success bg-opacity-10 text-success px-3 py-2 fs-6">
                     <i className="bi bi-lightning me-2"></i>
                     Instant Results
                   </div>
                   <div className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 fs-6">
                     <i className="bi bi-shield-check me-2"></i>
                     Secure & Private
                   </div>
                 </div>
                 

              </div>
            </div>
          </motion.div>

          {/* Main Features Grid */}
          <div className="row g-4 mb-5">
            {/* Resume Upload & Analysis */}
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <AnimatedCard delay={0.1} hoverable className="h-100 border-0 shadow-dark-xl">
                  <div className="position-relative overflow-hidden rounded-3">
                    <div className="bg-gradient-primary position-absolute top-0 start-0 w-100 h-100 opacity-10"></div>
                    <div className="position-relative p-4">
                      <div className="d-flex align-items-center mb-4">
                        <div className="bg-primary bg-opacity-20 rounded-circle p-3 me-3">
                          <i className="bi bi-file-earmark-text text-primary" style={{ fontSize: '2rem' }}></i>
                        </div>
                        <div>
                          <h3 className="text-dark-primary mb-1 fw-bold">Resume Analysis</h3>
                          <p className="text-dark-secondary mb-0">Get AI-powered feedback on your resume</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="form-label text-dark-primary fw-medium">Upload Resume (PDF/DOCX)</label>
                        <div className="border-2 border-dashed border-dark-primary rounded-3 p-4 text-center position-relative">
                          <input
                            type="file"
                            className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                            accept=".pdf,.docx"
                            onChange={handleFileChange}
                          />
                          {selectedFile ? (
                            <div>
                              <i className="bi bi-check-circle-fill text-success mb-2" style={{ fontSize: '2rem' }}></i>
                              <p className="text-dark-primary fw-medium mb-0">{selectedFile.name}</p>
                            </div>
                          ) : (
                            <div>
                              <i className="bi bi-cloud-upload text-dark-secondary mb-2" style={{ fontSize: '2rem' }}></i>
                              <p className="text-dark-secondary mb-0">Click to upload or drag and drop</p>
                              <small className="text-dark-muted">PDF or DOCX files only</small>
                            </div>
                          )}
                        </div>
                      </div>

                      <AnimatedButton
                        variant="primary"
                        size="lg"
                        ripple
                        onClick={handleResumeAnalysis}
                        loading={isAnalyzing}
                        disabled={!selectedFile}
                        className="w-100 py-3"
                      >
                        {isAnalyzing ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Analyzing Resume...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-magic me-2"></i>
                            Analyze Resume
                          </>
                        )}
                      </AnimatedButton>
                    </div>
                  </div>
                </AnimatedCard>
              </motion.div>
            </div>

            {/* Job Description Matching */}
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <AnimatedCard delay={0.2} hoverable className="h-100 border-0 shadow-dark-xl">
                  <div className="position-relative overflow-hidden rounded-3">
                    <div className="bg-gradient-success position-absolute top-0 start-0 w-100 h-100 opacity-10"></div>
                    <div className="position-relative p-4">
                      <div className="d-flex align-items-center mb-4">
                        <div className="bg-success bg-opacity-20 rounded-circle p-3 me-3">
                          <i className="bi bi-briefcase text-success" style={{ fontSize: '2rem' }}></i>
                        </div>
                        <div>
                          <h3 className="text-dark-primary mb-1 fw-bold">Job Matching</h3>
                          <p className="text-dark-secondary mb-0">Compare your resume with job descriptions</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="form-label text-dark-primary fw-medium">Paste Job Description</label>
                        <textarea
                          className="form-control border-0 bg-dark-tertiary"
                          rows={6}
                          placeholder="Paste the job description here to see how well your resume matches..."
                          value={jobDescription}
                          onChange={(e) => setJobDescription(e.target.value)}
                          style={{ resize: 'none' }}
                        ></textarea>
                      </div>

                      <AnimatedButton
                        variant="primary"
                        size="lg"
                        ripple
                        onClick={handleJobMatching}
                        disabled={!jobDescription.trim()}
                        className="w-100 py-3"
                      >
                        <i className="bi bi-search me-2"></i>
                        Get Match Score
                      </AnimatedButton>
                    </div>
                  </div>
                </AnimatedCard>
              </motion.div>
            </div>

            {/* Interview Questions */}
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <AnimatedCard delay={0.3} hoverable className="h-100 border-0 shadow-dark-xl">
                  <div className="position-relative overflow-hidden rounded-3">
                    <div className="bg-gradient-warning position-absolute top-0 start-0 w-100 h-100 opacity-10"></div>
                    <div className="position-relative p-4">
                      <div className="d-flex align-items-center mb-4">
                        <div className="bg-warning bg-opacity-20 rounded-circle p-3 me-3">
                          <i className="bi bi-chat-quote text-warning" style={{ fontSize: '2rem' }}></i>
                        </div>
                        <div>
                          <h3 className="text-dark-primary mb-1 fw-bold">Interview Prep</h3>
                          <p className="text-dark-secondary mb-0">Generate role-specific interview questions</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="form-label text-dark-primary fw-medium">Target Role</label>
                        <select className="form-select border-0 bg-dark-tertiary">
                          <option>Software Engineer</option>
                          <option>Data Scientist</option>
                          <option>Product Manager</option>
                          <option>UX Designer</option>
                          <option>DevOps Engineer</option>
                        </select>
                      </div>

                      <AnimatedButton
                        variant="secondary"
                        size="lg"
                        ripple
                        onClick={handleInterviewQuestions}
                        className="w-100 py-3"
                      >
                        <i className="bi bi-lightbulb me-2"></i>
                        Generate Questions
                      </AnimatedButton>
                    </div>
                  </div>
                </AnimatedCard>
              </motion.div>
            </div>

            {/* Quick Stats */}
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <AnimatedCard delay={0.4} hoverable className="h-100 border-0 shadow-dark-xl">
                  <div className="position-relative overflow-hidden rounded-3">
                    <div className="bg-gradient-info position-absolute top-0 start-0 w-100 h-100 opacity-10"></div>
                    <div className="position-relative p-4">
                      <div className="d-flex align-items-center mb-4">
                        <div className="bg-info bg-opacity-20 rounded-circle p-3 me-3">
                          <i className="bi bi-graph-up text-info" style={{ fontSize: '2rem' }}></i>
                        </div>
                        <div>
                          <h3 className="text-dark-primary mb-1 fw-bold">Your Progress</h3>
                          <p className="text-dark-secondary mb-0">Track your career development journey</p>
                        </div>
                      </div>

                      <div className="row g-3">
                        <div className="col-6">
                          <div className="text-center p-4 bg-dark-tertiary rounded-3 border border-dark-primary">
                            <div className="h2 text-primary mb-2 fw-bold">3</div>
                            <div className="small text-dark-secondary">Resumes Analyzed</div>
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="text-center p-4 bg-dark-tertiary rounded-3 border border-dark-primary">
                            <div className="h2 text-success mb-2 fw-bold">85%</div>
                            <div className="small text-dark-secondary">Avg Match Score</div>
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="text-center p-4 bg-dark-tertiary rounded-3 border border-dark-primary">
                            <div className="h2 text-warning mb-2 fw-bold">12</div>
                            <div className="small text-dark-secondary">Questions Generated</div>
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="text-center p-4 bg-dark-tertiary rounded-3 border border-dark-primary">
                            <div className="h2 text-info mb-2 fw-bold">2</div>
                            <div className="small text-dark-secondary">Interviews Prepped</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedCard>
              </motion.div>
            </div>
          </div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="row"
          >
            <div className="col-12">
              <AnimatedCard delay={0.8} className="border-0 shadow-dark-xl">
                <div className="d-flex align-items-center mb-4">
                  <div className="bg-primary bg-opacity-20 rounded-circle p-3 me-3">
                    <i className="bi bi-clock-history text-primary" style={{ fontSize: '1.5rem' }}></i>
                  </div>
                  <h4 className="text-dark-primary mb-0 fw-bold">Recent Activity</h4>
                </div>
                
                <div className="row g-4">
                  <div className="col-md-4">
                    <div className="d-flex align-items-center p-3 bg-dark-tertiary rounded-3 border border-dark-primary">
                      <div className="bg-success bg-opacity-20 rounded-circle p-2 me-3">
                        <i className="bi bi-file-check text-success"></i>
                      </div>
                      <div className="flex-grow-1">
                        <div className="text-dark-primary fw-medium">Resume analyzed</div>
                        <div className="text-dark-secondary small">Software Engineer - 85% score</div>
                        <div className="text-dark-muted small">2 hours ago</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-4">
                    <div className="d-flex align-items-center p-3 bg-dark-tertiary rounded-3 border border-dark-primary">
                      <div className="bg-warning bg-opacity-20 rounded-circle p-2 me-3">
                        <i className="bi bi-chat-dots text-warning"></i>
                      </div>
                      <div className="flex-grow-1">
                        <div className="text-dark-primary fw-medium">Questions generated</div>
                        <div className="text-dark-secondary small">Data Scientist role - 10 questions</div>
                        <div className="text-dark-muted small">1 day ago</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-4">
                    <div className="d-flex align-items-center p-3 bg-dark-tertiary rounded-3 border border-dark-primary">
                      <div className="bg-info bg-opacity-20 rounded-circle p-2 me-3">
                        <i className="bi bi-briefcase text-info"></i>
                      </div>
                      <div className="flex-grow-1">
                        <div className="text-dark-primary fw-medium">Job matching completed</div>
                        <div className="text-dark-secondary small">Senior Developer - 92% match</div>
                        <div className="text-dark-muted small">3 days ago</div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            </div>
          </motion.div>
        </div>
      </AnimatedContainer>
    </div>
  );
} 