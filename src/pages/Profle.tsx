import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonBackButton,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonList,
  IonItem,
  IonLabel,
  IonBadge,
} from "@ionic/react";
import {
  arrowBackOutline,
  settingsOutline,
  personOutline,
  fileTrayFullOutline,
  notificationsOutline,
  helpCircleOutline,
  keyOutline,
  lockClosedOutline,
  logOutOutline,
} from "ionicons/icons";
import "../style/profile.css";

const Profile: React.FC = () => {
  return (
    <IonPage>
      <IonHeader className="profile-header">
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton>
              <IonBackButton defaultHref="/home" />
            </IonButton>
          </IonButtons>
          <IonTitle>Profil</IonTitle>
          <IonButtons slot="end">
            <IonButton>
              <IonIcon icon={settingsOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="profile-content">
        {/* Profile Card */}
        <IonCard className="profile-card">
          <IonCardContent>
            <div className="profile-avatar">AS</div>
            <h2 className="profile-name">Ahmad Santoso</h2>
            <p className="profile-role">👨‍🍳 Pelayan</p>
            <p className="profile-email">ahmad.santoso@restopos.com</p>
            <IonButton expand="block" shape="round" className="edit-btn">
              Edit Profil
            </IonButton>
          </IonCardContent>
        </IonCard>

        {/* Statistik */}
        <h3 className="stat-header">Ahmad Santoso</h3>
        <IonGrid className="stats">
          <IonRow>
            <IonCol size="4">
              <div className="stat-box">
                <h3 className="stat-value red">24</h3>
                <p className="stat-label">Pesanan Dilayani</p>
              </div>
            </IonCol>
            <IonCol size="4">
              <div className="stat-box">
                <h3 className="stat-value green">8</h3>
                <p className="stat-label">Meja Aktif</p>
              </div>
            </IonCol>
            <IonCol size="4">
              <div className="stat-box">
                <h3 className="stat-value blue">1.8M</h3>
                <p className="stat-label">Total Penjualan</p>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>  

        {/* Menu List */}
        <IonList className="menu-list">
          <IonItem lines="inset">
            <IonIcon icon={personOutline} slot="start" />
            <IonLabel>Edit Profil</IonLabel>
          </IonItem>

          <IonItem lines="inset">
            <IonIcon icon={fileTrayFullOutline} slot="start" />
            <IonLabel>Riwayat Pesanan</IonLabel>
            <IonBadge color="primary">156</IonBadge>
          </IonItem>

          <IonItem lines="inset">
            <IonIcon icon={notificationsOutline} slot="start" />
            <IonLabel>Notifikasi</IonLabel>
          </IonItem>

          <IonItem lines="inset">
            <IonIcon icon={helpCircleOutline} slot="start" />
            <IonLabel>Bantuan & Dukungan</IonLabel>
          </IonItem>
        </IonList>

        {/* Akun */}
        <IonList className="menu-list">
          <IonItem lines="inset">
            <IonIcon icon={keyOutline} slot="start" />
            <IonLabel>Ubah Password</IonLabel>
          </IonItem>

          <IonItem lines="inset">
            <IonIcon icon={lockClosedOutline} slot="start" />
            <IonLabel>Privasi & Keamanan</IonLabel>
          </IonItem>
        </IonList>

        {/* Logout */}
        <div className="logout-container">
          <IonButton expand="block" color="danger" shape="round">
            <IonIcon icon={logOutOutline} slot="start" />
            Keluar
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Profile;
