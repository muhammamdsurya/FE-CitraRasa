import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonCard,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonIcon,
} from "@ionic/react";
import { filterOutline, add, refresh, arrowBack, search } from "ionicons/icons";
import "../style/dineIn.css";

const DineIn: React.FC = () => {
  const tables = [
    { id: 1, status: "Tersedia", color: "green" },
    { id: 2, status: "Terisi", color: "red" },
    { id: 3, status: "Reservasi", color: "orange" },
    { id: 4, status: "Tersedia", color: "green" },
    { id: 5, status: "Tersedia", color: "green" },
    { id: 6, status: "Cleaning", color: "purple" },
  ];

  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" icon={arrowBack}></IonBackButton>
          </IonButtons>
          <IonTitle>Dine In</IonTitle>
          <IonButtons slot="end">
            <IonButton fill="clear">
              <IonIcon icon={search} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="dinein-content">
        {/* Banner Welcome */}
        <IonCard className="welcome-card">
          <IonCardContent>
            <h2>Selamat Datang!</h2>
            <p>Pilih meja untuk memulai pesanan</p>
          </IonCardContent>
        </IonCard>

        {/* Section Pilih Meja */}
        <div className="section-header">
          <h3>Pilih Meja</h3>
          <IonButton fill="clear" size="small">
            <IonIcon icon={filterOutline} />
          </IonButton>
        </div>

        {/* Grid Meja */}
        <IonGrid>
          <IonRow>
            {tables.map((table) => (
              <IonCol size="6" key={table.id}>
                <IonCard className={`table-card ${table.color}`}>
                  <IonCardContent>
                    <div className="table-number">{table.id}</div>
                    <div className="table-status">{table.status}</div>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>

        {/* Legend Status */}
        <div className="legend">
          <p>
            <span className="dot green"></span> Tersedia
          </p>
          <p>
            <span className="dot red"></span> Terisi
          </p>
          <p>
            <span className="dot orange"></span> Reservasi
          </p>
          <p>
            <span className="dot purple"></span> Cleaning
          </p>
        </div>

        {/* Bottom Buttons */}
        <div className="bottom-buttons">
          <IonButton expand="block" color="danger">
            <IonIcon slot="start" icon={add} />
            Tambah Meja
          </IonButton>
          <IonButton fill="clear">
            <IonIcon icon={refresh} />
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default DineIn;
