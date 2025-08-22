import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonInput,
} from "@ionic/react";
import {
  arrowBackOutline,
  settingsOutline,
  removeCircleOutline,
  addCircleOutline,
  createOutline,
  saveOutline,
  sendOutline,
} from "ionicons/icons";
import "../style/historyOrder.css";

const HistoryOrder: React.FC = () => {
  const [guests, setGuests] = useState(2);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton>
              <IonBackButton defaultHref="/home" />
            </IonButton>
          </IonButtons>
          <IonTitle>Ringkasan Pesanan</IonTitle>
          <IonButtons slot="end">
            <IonButton>
              <IonIcon icon={createOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="history-content">
        {/* Order Info */}
        <IonCard className="order-info-card">
          <IonCardContent>
            <div className="order-header">
              <div>
                <h2>Order #001234</h2>
                <p>Meja 05 • Dine In</p>
                <small>Senin, 15 Jan 2024 • 14:30</small>
              </div>
              <span className="badge-draft">DRAFT</span>
            </div>
          </IonCardContent>
        </IonCard>

        {/* Informasi Pelanggan */}
        <div className="section">
          <h3>Informasi Pelanggan</h3>
          <IonInput
            placeholder="Masukkan nama pelanggan"
            className="customer-input"
          ></IonInput>
          <div className="guest-counter">
            <span>Jumlah Tamu</span>
            <div className="counter-controls">
              <IonButton
                fill="clear"
                onClick={() => setGuests(Math.max(1, guests - 1))}
              >
                <IonIcon icon={removeCircleOutline} />
              </IonButton>
              <span className="counter-value">{guests}</span>
              <IonButton fill="clear" onClick={() => setGuests(guests + 1)}>
                <IonIcon icon={addCircleOutline} />
              </IonButton>
            </div>
          </div>
        </div>

        {/* Item Pesanan */}
        <div className="section">
          <div className="section-header">
            <h3>Item Pesanan</h3>
            <IonButton fill="clear" size="small" color="danger">
              + Tambah Item
            </IonButton>
          </div>

          <IonCard className="item-card">
            <IonCardContent>
              <div className="item-row">
                <div className="item-left">
                  <div className="item-icon">🍽️</div>
                  <div>
                    <p className="item-name">Nasi Goreng Spesial</p>
                    <small>Rp 25.000 × 1</small>
                  </div>
                </div>
                <div className="item-right">
                  <IonButton size="small" fill="clear">
                    <IonIcon icon={removeCircleOutline} />
                  </IonButton>
                  <span className="counter-value">1</span>
                  <IonButton size="small" fill="clear">
                    <IonIcon icon={addCircleOutline} />
                  </IonButton>
                  <p className="item-price">Rp 25.000</p>
                </div>
              </div>
            </IonCardContent>
          </IonCard>

          <IonCard className="item-card">
            <IonCardContent>
              <div className="item-row">
                <div className="item-left">
                  <div className="item-icon">🍗</div>
                  <div>
                    <p className="item-name">Ayam Bakar Madu</p>
                    <small>Rp 35.000 × 2</small>
                  </div>
                </div>
                <div className="item-right">
                  <IonButton size="small" fill="clear">
                    <IonIcon icon={removeCircleOutline} />
                  </IonButton>
                  <span className="counter-value">2</span>
                  <IonButton size="small" fill="clear">
                    <IonIcon icon={addCircleOutline} />
                  </IonButton>
                  <p className="item-price">Rp 70.000</p>
                </div>
              </div>
            </IonCardContent>
          </IonCard>

          <IonCard className="item-card">
            <IonCardContent>
              <div className="item-row">
                <div className="item-left">
                  <div className="item-icon">🥘</div>
                  <div>
                    <p className="item-name">Soto Ayam Lamongan</p>
                    <small>Rp 18.000 × 1</small>
                  </div>
                </div>
                <div className="item-right">
                  <IonButton size="small" fill="clear">
                    <IonIcon icon={removeCircleOutline} />
                  </IonButton>
                  <span className="counter-value">1</span>
                  <IonButton size="small" fill="clear">
                    <IonIcon icon={addCircleOutline} />
                  </IonButton>
                  <p className="item-price">Rp 18.000</p>
                </div>
              </div>
            </IonCardContent>
          </IonCard>
        </div>

        {/* Ringkasan Pembayaran */}
        <div className="section">
          <h3>Ringkasan Pembayaran</h3>
          <div className="summary-row">
            <span>Subtotal (4 item)</span>
            <span>Rp 113.000</span>
          </div>
          <div className="summary-row">
            <span>Diskon</span>
            <span className="discount">-Rp 4.000</span>
          </div>
          <div className="summary-row">
            <span>Pajak (10%)</span>
            <span>Rp 10.900</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span className="total-value">Rp 119.900</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <IonButton expand="block" fill="outline" color="medium">
            <IonIcon icon={saveOutline} slot="start" />
            Simpan Draft
          </IonButton>
          <IonButton expand="block" color="danger">
            <IonIcon icon={sendOutline} slot="start" />
            Kirim Pesanan
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default HistoryOrder;
