import React from "react";
// import { Html5QrcodeScanner } from "html5-qrcode";
// import { useEffect } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonBackButton,
  IonIcon,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
} from "@ionic/react";
import { arrowBackOutline, helpCircleOutline } from "ionicons/icons";
import "../style/qrScanner.css";

const QrScanner: React.FC = () => {
  return (
    <IonPage>
      {/* Header */}
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton>
              <IonBackButton defaultHref="/home" />
            </IonButton>
          </IonButtons>
          <IonTitle>Scan QR Code</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="qr-content">
        {/* Scanner Frame */}
        <div className="scanner-frame">
          <div className="scanner-border top-left"></div>
          <div className="scanner-border top-right"></div>
          <div className="scanner-border bottom-left"></div>
          <div className="scanner-border bottom-right"></div>
        </div>
        <p className="scanner-text">
          Arahkan kamera ke QR Code <br />
          <small>Posisikan QR code di dalam frame untuk memindai</small>
        </p>

        {/* Input Manual */}
        <div className="manual-input">
          <p>
            Tidak bisa scan? <span className="input-manual">Input Manual</span>
          </p>
        </div>

        {/* Scan Terakhir */}
        <div className="recent-scan">
          <h4>Scan Terakhir</h4>

          <IonCard className="recent-card meja-05">
            <IonCardContent>
              <div className="recent-info">
                <span className="table-badge red">05</span>
                <div>
                  <p className="table-name">Meja 05</p>
                  <small>2 menit yang lalu</small>
                </div>
              </div>
            </IonCardContent>
          </IonCard>

          <IonCard className="recent-card meja-12">
            <IonCardContent>
              <div className="recent-info">
                <span className="table-badge green">12</span>
                <div>
                  <p className="table-name">Meja 12</p>
                  <small>15 menit yang lalu</small>
                </div>
              </div>
            </IonCardContent>
          </IonCard>
          <IonButton expand="block" className="help-btn">
          <IonIcon icon={helpCircleOutline} slot="start" />
          Bantuan Scan QR
        </IonButton>
        </div>

        {/* Bantuan */}
        
      </IonContent>
    </IonPage>
  );
};

export default QrScanner;
