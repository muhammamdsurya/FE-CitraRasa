import React, { useState } from 'react';
import { useIonRouter } from '@ionic/react';
import {
  IonContent,
  IonPage,
  IonInput,
  IonButton,
  IonItem,
  IonText,
  IonIcon
} from '@ionic/react';
import { person, lockClosed, eye, eyeOff } from 'ionicons/icons';
import '../style/loginPage.css';

interface LoginCredentials {
  username: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const router = useIonRouter();

  const handleLogin = (): void => {
    
    if (!username || !password) {
      console.log('Please fill in both fields');
      return;
    }
    
    const credentials: LoginCredentials = { username, password };
    console.log('Login attempted with:', credentials);
    // Add your authentication logic here
    router.push('/home', 'root'); // arahkan ke route /home
  };

  const handleForgotPassword = (): void => {
    console.log('Forgot password clicked');
    // Add forgot password logic here
  };

  const handleUsernameChange = (e: CustomEvent): void => {
    setUsername(e.detail.value as string);
  };

  const handlePasswordChange = (e: CustomEvent): void => {
    setPassword(e.detail.value as string);
  };

  const togglePasswordVisibility = (): void => {
    setShowPassword(!showPassword);
  };

  return (
    <IonPage>
      <IonContent className="login-content">
        <div className="login-container">
          <div className="login-card">
            
            {/* Logo */}
            <div className="logo-container">
              <div className="logo-circle">
                <span className="logo-icon">🍴</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="app-title">Citra Rasa</h1>
            <p className="app-subtitle">Aplikasi Pelayan</p>

            {/* Username Field */}
            <div className="form-group">
              <IonItem className="custom-input" lines="none">
                <IonIcon icon={person} slot="start" className="input-icon" />
                <IonInput
                  type="text"
                  placeholder="Masukkan username"
                  value={username}
                  onIonInput={handleUsernameChange}
                  className="form-input"
                />
              </IonItem>
            </div>

            {/* Password Field */}
            <div className="form-group">
              <IonItem className="custom-input" lines="none">
                <IonIcon icon={lockClosed} slot="start" className="input-icon" />
                <IonInput
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan password"
                  value={password}
                  onIonInput={handlePasswordChange}
                  className="form-input"
                />
                <IonIcon 
                  icon={showPassword ? eyeOff : eye} 
                  slot="end" 
                  className="password-toggle"
                  onClick={togglePasswordVisibility}
                />
              </IonItem>
            </div>

            {/* Login Button */}
            <IonButton
              expand="block"
              className="login-button"
              onClick={handleLogin}
            >
              Masuk
            </IonButton>

            {/* Forgot Password */}
            <div className="forgot-password-container">
              <IonText 
                className="forgot-password-link"
                onClick={handleForgotPassword}
              >
                Lupa Password?
              </IonText>
            </div>

            {/* Footer */}
            <div className="app-footer">
              <p>Version 1.0.0</p>
              <p>© 2024 RestauPOS</p>
            </div>

          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default LoginPage;