import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
} from "@ionic/react";
import {
  timeOutline,
  arrowBack,
  addCircle,
  checkmarkCircle,
  syncOutline,
} from "ionicons/icons";
import "../style/takeAway.css";

const TakeAway: React.FC = () => {
  const orders = [
    {
      id: "A12",
      name: "Budi Santoso",
      status: "SIAP",
      items: 3,
      price: "Rp 75.000",
      time: "14:25",
      color: "green",
      icon: checkmarkCircle,
    },
    {
      id: "A13",
      name: "Sari Dewi",
      status: "PROSES",
      items: 5,
      price: "Rp 125.000",
      time: "14:30",
      eta: "12m",
      color: "orange",
      icon: syncOutline,
    },
    {
      id: "A14",
      name: "Ahmad Rizki",
      status: "BARU",
      items: 2,
      price: "Rp 45.000",
      time: "14:35",
      color: "gray",
      icon: timeOutline,
    },
  ];

  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/" icon={arrowBack}></IonBackButton>
          </IonButtons>
          <IonTitle>Take Away</IonTitle>
          <IonButtons slot="end">
            <IonButton fill="clear">
              <IonIcon icon={timeOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="takeaway-content">
        {/* Banner */}
        <IonCard className="banner-card">
          <IonCardContent>
            <h2>Pesan & Ambil</h2>
            <p>Siap dalam 15-20 menit</p>
          </IonCardContent>
        </IonCard>

        {/* Cara Pesan */}
        <div className="section-header">
          <h3>Cara Pesan</h3>
        </div>
        <IonCard className="order-card">
          <IonItem lines="none">
            <IonIcon icon={addCircle} slot="start" className="order-icon" />
            <IonLabel>
              <h2>Pesanan Baru</h2>
              <p>Buat pesanan take away baru</p>
            </IonLabel>
          </IonItem>
        </IonCard>

        {/* Antrian */}
        <div className="section-header">
          <h3>Antrian Saat Ini</h3>
          <IonButton fill="clear" size="small">
            <IonIcon icon={syncOutline} />
          </IonButton>
        </div>
        <IonList lines="none">
          {orders.map((order) => (
            <IonCard key={order.id} className="queue-card">
              <IonItem>
                <div className={`queue-id ${order.color}`}>{order.id}</div>
                <IonLabel>
                  <h2>{order.name}</h2>
                  <p>
                    {order.items} item • {order.price} • {order.time}
                  </p>
                </IonLabel>
                <div className={`status-badge ${order.color}`}>
                  {order.status}
                  {order.eta && <span className="eta">{order.eta}</span>}
                </div>
              </IonItem>
            </IonCard>
          ))}
        </IonList>

        {/* Statistik */}
        <div className="section-header">
          <h3>Statistik Hari Ini</h3>
        </div>
        <div className="stats-grid">
          <div className="stat-box green">
            <h2>28</h2>
            <p>Pesanan Selesai</p>
          </div>
          <div className="stat-box orange">
            <h2>8</h2>
            <p>Dalam Antrian</p>
          </div>
          <div className="stat-box red">
            <h2>2.1M</h2>
            <p>Total Penjualan</p>
          </div>
        </div>

        {/* Footer Button */}
        <div className="bottom-buttons">
          <IonButton expand="block" color="light">
            Semua Pesanan
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default TakeAway;
