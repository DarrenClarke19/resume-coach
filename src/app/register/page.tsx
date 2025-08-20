'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/globals/auth-context';
import { ENDPOINTS } from '@/globals/endpoints';
import { STRINGS } from '@/globals/strings';
import Button from '@/components/UI/Button';
import Input from '@/components/UI/Input';
import Card from '@/components/UI/Card';
import styles from './register.module.scss';

export default function RegisterPage() {
  const router = useRouter();
  const { register, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      router.push(ENDPOINTS.HOME);
    }
  }, [isAuthenticated, router]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name) {
      newErrors.name = STRINGS.ERRORS.REQUIRED_FIELD;
    }

    if (!formData.email) {
      newErrors.email = STRINGS.ERRORS.REQUIRED_FIELD;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = STRINGS.ERRORS.INVALID_EMAIL;
    }

    if (!formData.password) {
      newErrors.password = STRINGS.ERRORS.REQUIRED_FIELD;
    } else if (formData.password.length < 8) {
      newErrors.password = STRINGS.ERRORS.PASSWORD_TOO_SHORT;
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = STRINGS.ERRORS.REQUIRED_FIELD;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = STRINGS.ERRORS.PASSWORDS_DONT_MATCH;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      const success = await register(formData.email, formData.password, formData.name);
      if (success) {
        router.push(ENDPOINTS.HOME);
      } else {
        setErrors({ general: 'Registration failed. Please try again.' });
      }
    } catch (error) {
      setErrors({ general: STRINGS.ERRORS.NETWORK_ERROR });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className={styles.registerPage}>
      <div className={styles.container}>
        <div className={styles.formContainer}>
          <Card variant="elevated" className={styles.registerCard}>
            <div className={styles.header}>
              <div className={styles.logo}>
                <span className={styles.logoIcon}>📝</span>
                <span className={styles.logoText}>Resume Coach</span>
              </div>
              <h1 className={styles.title}>{STRINGS.AUTH.REGISTER_TITLE}</h1>
              <p className={styles.subtitle}>{STRINGS.AUTH.REGISTER_SUBTITLE}</p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              {errors.general && (
                <div className={styles.errorMessage}>
                  {errors.general}
                </div>
              )}

              <Input
                label="Full Name"
                type="text"
                value={formData.name}
                onChange={handleInputChange('name')}
                error={errors.name}
                required
                icon={<i className="bi bi-person"></i>}
              />

              <Input
                label={STRINGS.AUTH.EMAIL}
                type="email"
                value={formData.email}
                onChange={handleInputChange('email')}
                error={errors.email}
                required
                icon={<i className="bi bi-envelope"></i>}
              />

              <Input
                label={STRINGS.AUTH.PASSWORD}
                type="password"
                value={formData.password}
                onChange={handleInputChange('password')}
                error={errors.password}
                required
                icon={<i className="bi bi-lock"></i>}
              />

              <Input
                label={STRINGS.AUTH.CONFIRM_PASSWORD}
                type="password"
                value={formData.confirmPassword}
                onChange={handleInputChange('confirmPassword')}
                error={errors.confirmPassword}
                required
                icon={<i className="bi bi-lock-fill"></i>}
              />

              <div className={styles.formActions}>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={isLoading}
                  className={styles.submitButton}
                >
                  {STRINGS.AUTH.SIGN_UP}
                </Button>
              </div>
            </form>

            <div className={styles.footer}>
              <p className={styles.footerText}>
                {STRINGS.AUTH.HAS_ACCOUNT}{' '}
                <Link href={ENDPOINTS.LOGIN} className={styles.link}>
                  {STRINGS.AUTH.SIGN_IN}
                </Link>
              </p>
            </div>
          </Card>
        </div>

        <div className={styles.illustration}>
          <div className={styles.illustrationContent}>
            <div className={styles.illustrationIcon}>🚀</div>
            <h2 className={styles.illustrationTitle}>Start Your Journey!</h2>
            <p className={styles.illustrationText}>
              Join thousands of professionals who trust Resume Coach to build their careers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 