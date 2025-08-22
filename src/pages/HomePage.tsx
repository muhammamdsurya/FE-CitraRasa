import React from "react";
import { useIonRouter } from '@ionic/react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
  IonIcon,
  IonText,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonBadge,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
} from "@ionic/react";
import {
  notifications,
  menu,
  qrCodeOutline,
  restaurantOutline,
  bagOutline,
  checkmarkCircle,
  timeOutline,
  alertCircle,
  homeOutline,
  receiptOutline,
  listOutline,
  personOutline,
} from "ionicons/icons";
import "../style/homePage.css";

interface ActivityItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  status: "success" | "warning" | "info" | "danger";
  icon: string;
}

const HomePage: React.FC = () => {
  const router = useIonRouter();
  const activities: ActivityItem[] = [
    {
      id: "1",
      title: "Pesanan #001235 selesai",
      subtitle: "Meja 05 • Andi Santoso • 2 Item(s)",
      time: "2m",
      status: "success",
      icon: checkmarkCircle,
    },
    {
      id: "2",
      title: "Pesanan A12 sedang dimasak",
      subtitle: "Take Away • Sari Indah • 3 Item(s)",
      time: "5m",
      status: "warning",
      icon: timeOutline,
    },
    {
      id: "3",
      title: "Pesanan baru dibatalkan",
      subtitle: "Meja 12 • Budi Hartono • 1 Item(s)",
      time: "8m",
      status: "danger",
      icon: alertCircle,
    },
  ];

  const handleNotifications = () => {
    console.log("Open notifications");
  };

  const handleMenu = () => {
    console.log("Open menu");
  };

  const handleQRScanner = () => {
    console.log("Open QR Scanner");
    router.push('/scan'); // arahkan ke route /home
  };

  const handleDineIn = () => {
    console.log("Open Dine In");
    router.push ('/dine-in');
  };

  const handleTakeAway = () => {
    router.push ('/takeaway');
    console.log("Open Take Away");
  };

  const handleActivityItem = (activityId: string) => {
    console.log("Open activity:", activityId);
  };

  const handleViewAllActivities = () => {
    console.log("View all activities");
    router.push ('/order')
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "success":
        return "#10dc60";
      case "warning":
        return "#ffce00";
      case "info":
        return "#3dc2ff";
      case "danger":
        return "#f04141";
      default:
        return "#92949c";
    }
  };

  return (
    <IonPage>
      <IonHeader className="home-header">
        <IonToolbar>
          <div className="header-content">
            <div className="user-info">
              <IonAvatar className="user-avatar">
                <div className="avatar-placeholder">A</div>
              </IonAvatar>
              <div className="user-details">
                <p className="user-greeting">Selamat Pagi</p>
                <h2 className="user-name">Ahmad Pelayan</h2>
              </div>
            </div>
            <div className="header-actions">
              <IonButton
                fill="clear"
                size="small"
                onClick={handleNotifications}
                className="header-btn"
              >
                <IonIcon icon={notifications} />
                <IonBadge className="notification-badge"></IonBadge>
              </IonButton>
              <IonButton
                fill="clear"
                size="small"
                onClick={handleMenu}
                className="header-btn"
              >
                <IonIcon icon={menu} />
              </IonButton>
            </div>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent className="home-content">
        <div className="home-container">
          {/* Stats Cards */}
          <IonGrid>
            <IonRow>
              <IonCol size="6" className="no-padding">
                <IonCard className="stat-card stat-card-orange">
                  <IonCardContent>
                    <div className="stat-number">8</div>
                    <div className="stat-label" style={{ color: "white" }}>
                      Pesanan aktif
                    </div>
                  </IonCardContent>
                </IonCard>
              </IonCol>
              <IonCol size="6" className="no-padding">
                <IonCard className="stat-card stat-card-green">
                  <IonCardContent>
                    <div className="stat-number">12</div>
                    <div className="stat-label">Order Selesai</div>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            </IonRow>
          </IonGrid>

          {/* Main Services */}
          <div className="section">
            <div className="section-header">
              <h3>Layanan Utama</h3>
              <IonText className="section-link">Lihat Semua</IonText>
            </div>

            <IonGrid className="services-grid">
              {/* QR Scanner - full width */}
              <IonRow>
                <IonCol size="12">
                  <IonCard
                    className="service-card qr-card"
                    onClick={handleQRScanner}
                  >
                    <IonCardContent className="qr-card-content">
                      <div className="service-text">
                        <h4 className="service-title">QR Scanner</h4>
                        <p className="service-subtitle">
                          Scan QR code meja pelanggan
                        </p>
                        <div className="service-action">
                          <span>Mulai Scan →</span>
                        </div>
                      </div>
                      <div className="service-icon-container qr-icon">
                        <img
                          src="../public/barcode.png"
                          alt="QR Icon"
                          className="service-icon"
                        />
                      </div>
                    </IonCardContent>
                  </IonCard>
                </IonCol>
              </IonRow>

              {/* Dine In & Take Away - half width each */}
              <IonRow>
                <IonCol size="6">
                  <IonCard
                    className="service-card dine-card"
                    onClick={handleDineIn}
                  >
                    <IonCardContent>
                      <div className="service-icon-container dine-icon">
                        <IonIcon
                          icon={restaurantOutline}
                          className="service-icon-small"
                        />
                      </div>
                      <h4 className="service-title-small">Dine In</h4>
                      <p className="service-subtitle-small">
                        Pesanan makan di tempat dengan layanan penuh
                      </p>
                      <p className="service-subtitle-active">5 Meja aktif</p>
                    </IonCardContent>
                  </IonCard>
                </IonCol>

                <IonCol size="6">
                  <IonCard
                    className="service-card takeaway-card"
                    onClick={handleTakeAway}
                  >
                    <IonCardContent>
                      <div className="service-icon-container takeaway-icon">
                        <IonIcon
                          icon={bagOutline}
                          className="service-icon-small"
                        />
                      </div>
                      <h4 className="service-title-small">Take Away</h4>
                      <p className="service-subtitle-small">
                        Pesanan dibawa pulang dengan kemasan khusus
                      </p>
                      <p className="service-subtitle-queue">3 Antrian</p>
                    </IonCardContent>
                  </IonCard>
                </IonCol>
              </IonRow>
            </IonGrid>
          </div>

          {/* Recent Activities */}
          <div className="section">
            <div className="section-header">
              <h3>Aktivitas Terbaru</h3>
              <IonText
                className="section-link"
                onClick={handleViewAllActivities}
              >
                Riwayat
              </IonText>
            </div>

            <IonList className="activity-list">
              {activities.map((activity) => (
                <IonItem
                  key={activity.id}
                  className="activity-item"
                  button
                  onClick={() => handleActivityItem(activity.id)}
                >
                  <div
                    className="activity-icon"
                    style={{ backgroundColor: getStatusColor(activity.status) }}
                  >
                    <IonIcon icon={activity.icon} />
                  </div>
                  <IonLabel className="activity-content">
                    <h3 className="activity-title">{activity.title}</h3>
                    <p className="activity-subtitle">{activity.subtitle}</p>
                  </IonLabel>
                  <div className="activity-time">
                    <span>{activity.time}</span>
                  </div>
                </IonItem>
              ))}
            </IonList>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default HomePage;
