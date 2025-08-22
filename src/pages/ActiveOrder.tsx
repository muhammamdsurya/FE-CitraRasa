import React, { useState } from "react";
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
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonCard,
  IonCardContent,
} from "@ionic/react";
import {
  arrowBackOutline,
  settingsOutline,
  timeOutline,
  checkmarkCircleOutline,
  cashOutline,
} from "ionicons/icons";
import "../style/activeOrder.css";

const ActiveOrder: React.FC = () => {
  const [filter, setFilter] = useState<string | number>("all");;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton>
              <IonBackButton defaultHref="/home" />
            </IonButton>
          </IonButtons>
          <IonTitle>Pesanan Aktif</IonTitle>
          <IonButtons slot="end">
            <IonButton>
              <IonIcon icon={settingsOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="active-content">
        {/* Success Banner */}
        <div className="success-banner">
          <p>
            ✅ <b>Pesanan Berhasil Dikirim!</b> <br />
            Order #001235 telah masuk ke dapur
          </p>
        </div>

        {/* Filter Tabs */}
        <IonSegment
          value={filter}
          onIonChange={(e) => setFilter(e.detail.value!)}
          className="order-segment"
        >
          <IonSegmentButton value="Semua">
            <IonLabel>Semua</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="Dine In">
            <IonLabel>Dine In</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="Take Away">
            <IonLabel>Take Away</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        {/* Order List */}
        <div className="order-list">
          {/* Order 1 */}
          <IonCard className="order-card waiting">
            <IonCardContent>
              <div className="order-header">
                <h2>Order #001235 <span className="badge new">BARU</span></h2>
                <span className="status waiting">Menunggu</span>
              </div>
              <p>Meja 05 • Dine In • 14:45</p>
              <small>3 item • Budi Santoso • 2 orang</small>
              <p className="item-preview">
                Nasi Goreng Spesial, Ayam Bakar Madu (2x), Soto Ayam
              </p>
              <p className="order-price">Rp 119.900</p>
            </IonCardContent>
          </IonCard>

          {/* Order 2 */}
          <IonCard className="order-card cooking">
            <IonCardContent>
              <div className="order-header">
                <h2>Order #001234</h2>
                <span className="status cooking">Memasak</span>
              </div>
              <p>A12 • Take Away • 14:25</p>
              <small>3 item • Sari Dewi</small>
              <p className="item-preview">Ayam Geprek, Es Teh Manis (2x)</p>
              <div className="order-footer">
                <span className="time">⏱ 8m</span>
                <p className="order-price">Rp 75.000</p>
              </div>
            </IonCardContent>
          </IonCard>

          {/* Order 3 */}
          <IonCard className="order-card ready">
            <IonCardContent>
              <div className="order-header">
                <h2>Order #001233</h2>
                <span className="status ready">Siap</span>
              </div>
              <p>Meja 12 • Dine In • 14:15</p>
              <small>2 item • Ahmad Rizki • 4 orang</small>
              <p className="item-preview">Rendang Daging, Gado-Gado Jakarta</p>
              <div className="order-footer">
                <span className="badge deliver">🚚 Antar</span>
                <p className="order-price">Rp 65.000</p>
              </div>
            </IonCardContent>
          </IonCard>

          {/* Order 4 */}
          <IonCard className="order-card payment">
            <IonCardContent>
              <div className="order-header">
                <h2>Order #001232</h2>
                <span className="status payment">Bayar</span>
              </div>
              <p>A11 • Take Away • 14:10</p>
              <small>1 item • Lisa Putri</small>
              <p className="item-preview">Paket Hemat, Es Teh Manis (3x)</p>
              <div className="order-footer">
                <span className="badge pay">💰 Bayar</span>
                <p className="order-price">Rp 40.000</p>
              </div>
            </IonCardContent>
          </IonCard>
        </div>

        {/* Statistik Bawah */}
        <div className="summary-footer">
          <div className="summary-box">
            <h3>4</h3>
            <p>Aktif Hari Ini</p>
          </div>
          <div className="summary-box">
            <h3>2.1M</h3>
            <p>Pendapatan</p>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ActiveOrder;
