'use client';

import React from 'react';
import { useAuth } from '@/globals/auth-context';
import Layout from '@/components/Layout/Layout';
import Card from '@/components/UI/Card';
import styles from './dashboard.module.scss';

export default function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Total Resumes',
      value: '5',
      change: '+2',
      changeType: 'positive',
      icon: '📄',
    },
    {
      title: 'Views This Month',
      value: '127',
      change: '+23%',
      changeType: 'positive',
      icon: '👁️',
    },
    {
      title: 'Applications',
      value: '12',
      change: '+5',
      changeType: 'positive',
      icon: '📤',
    },
    {
      title: 'Interviews',
      value: '3',
      change: '+1',
      changeType: 'positive',
      icon: '🤝',
    },
  ];

  const recentResumes = [
    {
      id: 1,
      name: 'Software Engineer Resume',
      lastModified: '2 hours ago',
      status: 'active',
      views: 45,
    },
    {
      id: 2,
      name: 'Product Manager Resume',
      lastModified: '1 day ago',
      status: 'draft',
      views: 12,
    },
    {
      id: 3,
      name: 'Data Scientist Resume',
      lastModified: '3 days ago',
      status: 'active',
      views: 78,
    },
  ];

  return (
    <Layout>
      <div className={styles.dashboard}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>
            Welcome back, {user?.name}! Here's your resume performance overview.
          </p>
        </div>

        {/* Stats Grid */}
        <section className={styles.section}>
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <Card key={index} variant="elevated" className={styles.statCard}>
                <div className={styles.statHeader}>
                  <div className={styles.statIcon}>{stat.icon}</div>
                  <div className={`${styles.statChange} ${styles[`statChange--${stat.changeType}`]}`}>
                    {stat.change}
                  </div>
                </div>
                <div className={styles.statContent}>
                  <h3 className={styles.statTitle}>{stat.title}</h3>
                  <div className={styles.statValue}>{stat.value}</div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Recent Resumes */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Recent Resumes</h2>
          <Card variant="default" className={styles.resumesCard}>
            <div className={styles.resumesList}>
              {recentResumes.map((resume) => (
                <div key={resume.id} className={styles.resumeItem}>
                  <div className={styles.resumeInfo}>
                    <h4 className={styles.resumeName}>{resume.name}</h4>
                    <p className={styles.resumeModified}>
                      Last modified: {resume.lastModified}
                    </p>
                  </div>
                  <div className={styles.resumeStats}>
                    <span className={`${styles.resumeStatus} ${styles[`resumeStatus--${resume.status}`]}`}>
                      {resume.status}
                    </span>
                    <span className={styles.resumeViews}>
                      {resume.views} views
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* Performance Chart */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Performance Overview</h2>
          <div className={styles.chartsGrid}>
            <Card variant="default" className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Resume Views</h3>
              <div className={styles.chartPlaceholder}>
                <div className={styles.chartBar} style={{ height: '60%' }}></div>
                <div className={styles.chartBar} style={{ height: '80%' }}></div>
                <div className={styles.chartBar} style={{ height: '45%' }}></div>
                <div className={styles.chartBar} style={{ height: '90%' }}></div>
                <div className={styles.chartBar} style={{ height: '70%' }}></div>
                <div className={styles.chartBar} style={{ height: '85%' }}></div>
                <div className={styles.chartBar} style={{ height: '75%' }}></div>
              </div>
              <p className={styles.chartLabel}>Last 7 days</p>
            </Card>

            <Card variant="default" className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Application Success Rate</h3>
              <div className={styles.pieChart}>
                <div className={styles.pieSlice} style={{ transform: 'rotate(0deg)' }}></div>
                <div className={styles.pieSlice} style={{ transform: 'rotate(180deg)' }}></div>
                <div className={styles.pieCenter}>
                  <span className={styles.piePercentage}>75%</span>
                </div>
              </div>
              <p className={styles.chartLabel}>This month</p>
            </Card>
          </div>
        </section>
      </div>
    </Layout>
  );
} 