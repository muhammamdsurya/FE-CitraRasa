import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonInput,
  IonButton,
  IonItem,
  IonText,
  IonIcon,
  IonCheckbox,
  IonBackButton,
  IonButtons
} from '@ionic/react';
import { 
  person, 
  mail, 
  call, 
  lockClosed, 
  eye, 
  eyeOff,
  arrowBack
} from 'ionicons/icons';
import '../style/registerPage.css';

interface RegisterForm {
  fullName: string;
  email: string;
  phoneNumber: string;
  username: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState<RegisterForm>({
    fullName: '',
    email: '',
    phoneNumber: '',
    username: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);

  const handleInputChange = (field: keyof RegisterForm, value: string | boolean): void => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRegister = (): void => {
    if (!formData.fullName || !formData.email || !formData.phoneNumber || 
        !formData.username || !formData.password || !formData.confirmPassword) {
      console.log('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      console.log('Passwords do not match');
      return;
    }

    if (!formData.agreeToTerms) {
      console.log('Please agree to terms and conditions');
      return;
    }

    console.log('Registration attempted with:', formData);
    // Add your registration logic here
  };

  const handleLogin = (): void => {
    console.log('Navigate to login page');
    // Add navigation logic here
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/login" />
          </IonButtons>
          <IonTitle>register</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="register-content">
        <div className="register-container">
          <div className="register-card">
            
            {/* Logo */}
            <div className="logo-container">
              <div className="logo-circle">
                <span className="logo-icon">🍴</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="app-title">Citra Rasa</h1>
            <p className="app-subtitle">Daftar Akun Baru</p>

            {/* Personal Information Section */}
            <div className="section-header">
              <h3>Informasi Pribadi</h3>
            </div>

            {/* Full Name */}
            <div className="form-group">
              <label className="field-label">Nama Lengkap</label>
              <IonItem className="custom-input" lines="none">
                <IonIcon icon={person} slot="start" className="input-icon" />
                <IonInput
                  type="text"
                  placeholder="Masukkan nama lengkap"
                  value={formData.fullName}
                  onIonInput={(e) => handleInputChange('fullName', e.detail.value!)}
                  className="form-input"
                />
              </IonItem>
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="field-label">Email</label>
              <IonItem className="custom-input" lines="none">
                <IonIcon icon={mail} slot="start" className="input-icon" />
                <IonInput
                  type="email"
                  placeholder="contoh@email.com"
                  value={formData.email}
                  onIonInput={(e) => handleInputChange('email', e.detail.value!)}
                  className="form-input"
                />
              </IonItem>
            </div>

            {/* Phone Number */}
            <div className="form-group">
              <label className="field-label">Nomor Telepon</label>
              <IonItem className="custom-input" lines="none">
                <IonIcon icon={call} slot="start" className="input-icon" />
                <IonInput
                  type="tel"
                  placeholder="08xxxxxxxxx"
                  value={formData.phoneNumber}
                  onIonInput={(e) => handleInputChange('phoneNumber', e.detail.value!)}
                  className="form-input"
                />
              </IonItem>
            </div>

            {/* Account Information Section */}
            <div className="section-header">
              <h3>Informasi Akun</h3>
            </div>

            {/* Username */}
            <div className="form-group">
              <label className="field-label">Username</label>
              <IonItem className="custom-input" lines="none">
                <IonIcon icon={person} slot="start" className="input-icon" />
                <IonInput
                  type="text"
                  placeholder="Username unik"
                  value={formData.username}
                  onIonInput={(e) => handleInputChange('username', e.detail.value!)}
                  className="form-input"
                />
              </IonItem>
              <p className="field-hint">Gunakan dan digunakan untuk login</p>
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="field-label">Password</label>
              <IonItem className="custom-input" lines="none">
                <IonIcon icon={lockClosed} slot="start" className="input-icon" />
                <IonInput
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Minimal 8 karakter"
                  value={formData.password}
                  onIonInput={(e) => handleInputChange('password', e.detail.value!)}
                  className="form-input"
                />
                <IonIcon 
                  icon={showPassword ? eyeOff : eye} 
                  slot="end" 
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                />
              </IonItem>
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label className="field-label">Konfirmasi Password</label>
              <IonItem className="custom-input" lines="none">
                <IonIcon icon={lockClosed} slot="start" className="input-icon" />
                <IonInput
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Ulangi password"
                  value={formData.confirmPassword}
                  onIonInput={(e) => handleInputChange('confirmPassword', e.detail.value!)}
                  className="form-input"
                />
                <IonIcon 
                  icon={showConfirmPassword ? eyeOff : eye} 
                  slot="end" 
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                />
              </IonItem>
            </div>

            {/* Terms and Conditions */}
            <div className="terms-container">
              <IonCheckbox
                checked={formData.agreeToTerms}
                onIonChange={(e) => handleInputChange('agreeToTerms', e.detail.checked)}
                className="terms-checkbox"
              />
              <div className="terms-text">
                <p>
                  Saya menyetujui Syarat & Ketentuan dan Kebijakan Privasi
                </p>
                <p className="terms-subtext">
                  Saya ingin menerima update dan promosi menarik email
                </p>
              </div>
            </div>

            {/* Register Button */}
            <IonButton
              expand="block"
              className="register-button"
              onClick={handleRegister}
            >
              Daftar Sekarang
            </IonButton>

            {/* Login Link */}
            <div className="login-link-container">
              <p>
                Sudah punya akun? 
                <IonText 
                  className="login-link"
                  onClick={handleLogin}
                >
                  {' '}Masuk di sini
                </IonText>
              </p>
            </div>

          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default RegisterPage;