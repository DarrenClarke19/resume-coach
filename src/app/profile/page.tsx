'use client';

import React, { useState } from 'react';
import { useAuth } from '@/globals/auth-context';
import Layout from '@/components/Layout/Layout';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import Input from '@/components/UI/Input';
import styles from './profile.module.scss';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    if (!formData.name.trim()) {
      setErrors({ name: 'Name is required' });
      return;
    }

    setIsLoading(true);
    try {
      const success = await updateProfile({ name: formData.name });
      if (success) {
        setIsEditing(false);
        setErrors({});
      } else {
        setErrors({ general: 'Failed to update profile' });
      }
    } catch (error) {
      setErrors({ general: 'Network error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
    });
    setIsEditing(false);
    setErrors({});
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Layout>
      <div className={styles.profile}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Profile</h1>
          <p className={styles.subtitle}>Manage your account settings and preferences.</p>
        </div>

        <div className={styles.profileGrid}>
          {/* Profile Information */}
          <Card variant="elevated" className={styles.profileCard}>
            <div className={styles.profileHeader}>
              <div className={styles.avatarSection}>
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name} className={styles.avatar} />
                ) : (
                  <div className={styles.avatarPlaceholder}>
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className={styles.avatarInfo}>
                  <h3 className={styles.userName}>{user?.name}</h3>
                  <p className={styles.userEmail}>{user?.email}</p>
                </div>
              </div>
              {!isEditing && (
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(true)}
                  className={styles.editButton}
                >
                  Edit Profile
                </Button>
              )}
            </div>

            {isEditing ? (
              <div className={styles.editForm}>
                {errors.general && (
                  <div className={styles.errorMessage}>
                    {errors.general}
                  </div>
                )}

                <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={(value) => handleInputChange('name', value)}
                  error={errors.name}
                  required
                />

                <Input
                  label="Email"
                  value={formData.email}
                  onChange={(value) => handleInputChange('email', value)}
                  disabled
                  icon="📧"
                />

                <div className={styles.formActions}>
                  <Button
                    variant="primary"
                    onClick={handleSave}
                    loading={isLoading}
                    className={styles.saveButton}
                  >
                    Save Changes
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={handleCancel}
                    className={styles.cancelButton}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className={styles.profileInfo}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Member Since</span>
                  <span className={styles.infoValue}>January 2024</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Account Status</span>
                  <span className={styles.infoValue}>Active</span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Last Login</span>
                  <span className={styles.infoValue}>Today at 2:30 PM</span>
                </div>
              </div>
            )}
          </Card>

          {/* Account Settings */}
          <Card variant="default" className={styles.settingsCard}>
            <h3 className={styles.settingsTitle}>Account Settings</h3>
            <div className={styles.settingsList}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Change Password</h4>
                  <p className={styles.settingDescription}>
                    Update your password to keep your account secure
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  Change
                </Button>
              </div>

              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Email Notifications</h4>
                  <p className={styles.settingDescription}>
                    Manage your email notification preferences
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  Configure
                </Button>
              </div>

              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingName}>Privacy Settings</h4>
                  <p className={styles.settingDescription}>
                    Control your privacy and data sharing preferences
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  Manage
                </Button>
              </div>
            </div>
          </Card>

          {/* Activity Summary */}
          <Card variant="default" className={styles.activityCard}>
            <h3 className={styles.activityTitle}>Activity Summary</h3>
            <div className={styles.activityStats}>
              <div className={styles.activityStat}>
                <span className={styles.statNumber}>5</span>
                <span className={styles.statLabel}>Resumes Created</span>
              </div>
              <div className={styles.activityStat}>
                <span className={styles.statNumber}>127</span>
                <span className={styles.statLabel}>Total Views</span>
              </div>
              <div className={styles.activityStat}>
                <span className={styles.statNumber}>12</span>
                <span className={styles.statLabel}>Applications</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
} 