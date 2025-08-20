'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/globals/auth-context';
import { ENDPOINTS } from '@/globals/endpoints';
import { STRINGS } from '@/globals/strings';
import Button from '@/components/UI/Button';
import AnimatedButton from '@/components/UI/AnimatedButton';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const { login, isAuthenticated } = useAuth();

  const handleQuickLogin = async () => {
    await login('dev@example.com', 'password123');
  };

  const features = [
    {
      icon: '📄',
      title: STRINGS.LANDING.FEATURES.FEATURE_1.TITLE,
      description: STRINGS.LANDING.FEATURES.FEATURE_1.DESCRIPTION,
    },
    {
      icon: '🤖',
      title: STRINGS.LANDING.FEATURES.FEATURE_2.TITLE,
      description: STRINGS.LANDING.FEATURES.FEATURE_2.DESCRIPTION,
    },
    {
      icon: '✅',
      title: STRINGS.LANDING.FEATURES.FEATURE_3.TITLE,
      description: STRINGS.LANDING.FEATURES.FEATURE_3.DESCRIPTION,
    },
  ];

  return (
    <div className="min-vh-100 bg-dark-primary d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="display-4 text-dark-primary fw-bold mb-4">
                {STRINGS.LANDING.HERO_TITLE}
              </h1>
              <p className="lead text-dark-secondary mb-4">
                {STRINGS.LANDING.HERO_SUBTITLE}
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link href={ENDPOINTS.LOGIN}>
                  <AnimatedButton variant="primary" size="lg" ripple>
                    {STRINGS.LANDING.GET_STARTED}
                  </AnimatedButton>
                </Link>
                <Link href={ENDPOINTS.REGISTER}>
                  <AnimatedButton variant="primary" size="lg" ripple>
                    Sign Up
                  </AnimatedButton>
                </Link>
                {process.env.NODE_ENV === 'development' && (
                  <AnimatedButton 
                    variant="secondary" 
                    size="lg" 
                    ripple
                    onClick={handleQuickLogin}
                  >
                    🚀 Quick Dev Login
                  </AnimatedButton>
                )}
              </div>
            </motion.div>
          </div>
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-dark-secondary rounded-3 p-5 shadow-dark-lg">
                <i className="bi bi-file-earmark-text text-primary" style={{ fontSize: '4rem' }}></i>
                <h3 className="text-dark-primary mt-3">AI-Powered Resume Builder</h3>
                <p className="text-dark-secondary">
                  Create professional resumes with intelligent suggestions and real-time feedback.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
