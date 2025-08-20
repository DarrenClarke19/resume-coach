'use client';

import React, { useState } from 'react';
import Layout from '@/components/Layout/Layout';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import styles from './settings.module.scss';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    marketing: false,
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    dataSharing: false,
    analytics: true,
  });

  const [theme, setTheme] = useState('dark');

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handlePrivacyChange = (key: string, value: string | boolean) => {
    setPrivacy(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Layout>
      <div className={styles.settings}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Settings</h1>
          <p className={styles.subtitle}>Customize your experience and manage your preferences.</p>
        </div>

        <div className={styles.settingsGrid}>
          {/* Notifications */}
          <Card variant="elevated" className={styles.settingsCard}>
            <h3 className={styles.cardTitle}>Notifications</h3>
            <div className={styles.settingsList}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Email Notifications</h4>
                  <p className={styles.settingDescription}>
                    Receive email updates about your resume activity
                  </p>
                </div>
                <label className={styles.toggle}>
                  <input
                    type="checkbox"
                    checked={notifications.email}
                    onChange={(e) => handleNotificationChange('email', e.target.checked)}
                  />
                  <span className={styles.slider}></span>
                </label>
              </div>

              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Push Notifications</h4>
                  <p className={styles.settingDescription}>
                    Get real-time notifications in your browser
                  </p>
                </div>
                <label className={styles.toggle}>
                  <input
                    type="checkbox"
                    checked={notifications.push}
                    onChange={(e) => handleNotificationChange('push', e.target.checked)}
                  />
                  <span className={styles.slider}></span>
                </label>
              </div>

              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Marketing Emails</h4>
                  <p className={styles.settingDescription}>
                    Receive updates about new features and tips
                  </p>
                </div>
                <label className={styles.toggle}>
                  <input
                    type="checkbox"
                    checked={notifications.marketing}
                    onChange={(e) => handleNotificationChange('marketing', e.target.checked)}
                  />
                  <span className={styles.slider}></span>
                </label>
              </div>
            </div>
          </Card>

          {/* Privacy */}
          <Card variant="elevated" className={styles.settingsCard}>
            <h3 className={styles.cardTitle}>Privacy</h3>
            <div className={styles.settingsList}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Profile Visibility</h4>
                  <p className={styles.settingDescription}>
                    Control who can see your profile information
                  </p>
                </div>
                <select
                  value={privacy.profileVisibility}
                  onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                  className={styles.select}
                >
                  <option value="public">Public</option>
                  <option value="private">Private</option>
                  <option value="friends">Friends Only</option>
                </select>
              </div>

              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Data Sharing</h4>
                  <p className={styles.settingDescription}>
                    Allow us to use your data to improve our service
                  </p>
                </div>
                <label className={styles.toggle}>
                  <input
                    type="checkbox"
                    checked={privacy.dataSharing}
                    onChange={(e) => handlePrivacyChange('dataSharing', e.target.checked)}
                  />
                  <span className={styles.slider}></span>
                </label>
              </div>

              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Analytics</h4>
                  <p className={styles.settingDescription}>
                    Help us improve by sharing anonymous usage data
                  </p>
                </div>
                <label className={styles.toggle}>
                  <input
                    type="checkbox"
                    checked={privacy.analytics}
                    onChange={(e) => handlePrivacyChange('analytics', e.target.checked)}
                  />
                  <span className={styles.slider}></span>
                </label>
              </div>
            </div>
          </Card>

          {/* Appearance */}
          <Card variant="elevated" className={styles.settingsCard}>
            <h3 className={styles.cardTitle}>Appearance</h3>
            <div className={styles.settingsList}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Theme</h4>
                  <p className={styles.settingDescription}>
                    Choose your preferred color scheme
                  </p>
                </div>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className={styles.select}
                >
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                  <option value="auto">Auto</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Account */}
          <Card variant="elevated" className={styles.settingsCard}>
            <h3 className={styles.cardTitle}>Account</h3>
            <div className={styles.settingsList}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Change Password</h4>
                  <p className={styles.settingDescription}>
                    Update your account password
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Change
                </Button>
              </div>

              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Delete Account</h4>
                  <p className={styles.settingDescription}>
                    Permanently delete your account and data
                  </p>
                </div>
                <Button variant="ghost" size="sm" className={styles.dangerButton}>
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Save Button */}
        <div className={styles.actions}>
          <Button variant="primary" size="lg">
            Save Changes
          </Button>
        </div>
      </div>
    </Layout>
  );
} 