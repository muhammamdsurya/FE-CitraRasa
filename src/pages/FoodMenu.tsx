import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonButton,
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonCard,
  IonItem,
  IonBadge,
} from "@ionic/react";
import { cartOutline, addCircle, removeCircle } from "ionicons/icons";
import "../style/foodMenu.css";

const FoodMenu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | number>("all");
  const [cart, setCart] = useState<{ [key: string]: number }>({});

  const menuItems = [
    {
      id: "1",
      name: "Nasi Goreng Spesial",
      desc: "Nasi goreng dengan telur, ayam, dan sayuran segar",
      price: 25000,
    },
    {
      id: "2",
      name: "Ayam Bakar Madu",
      desc: "Ayam bakar dengan bumbu madu dan rempah pilihan",
      price: 35000,
      tag: "POPULER",
    },
    {
      id: "3",
      name: "Gado-Gado Jakarta",
      desc: "Sayuran segar dengan bumbu kacang khas Jakarta",
      price: 20000,
      tag: "VEGAN",
    },
    {
      id: "4",
      name: "Soto Ayam Lamongan",
      desc: "Soto ayam dengan kuah bening dan rempah tradisional",
      price: 18000,
      priceOld: 22000,
    },
    {
      id: "5",
      name: "Rendang Daging",
      desc: "Daging sapi dengan bumbu rendang khas Padang",
      price: 45000,
      tag: "PEDAS",
    },
  ];

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const count = prev[id] || 0;
      if (count <= 1) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: count - 1 };
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = menuItems.find((m) => m.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/home" />
          </IonButtons>
          <IonTitle>Menu Makanan</IonTitle>
          <IonButtons slot="end">
            <IonButton fill="clear">
              <IonIcon icon={cartOutline} />
              {totalItems > 0 && <IonBadge color="danger">{totalItems}</IonBadge>}
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="foodmenu-content">
        {/* Search */}
        <IonSearchbar placeholder="Cari menu..." />

        {/* Tabs */}
        <IonSegment
          value={selectedCategory}
          onIonChange={(e) => setSelectedCategory(e.detail.value!)}
          className="category-tabs"
        >
          <IonSegmentButton value="makanan">
            <IonLabel>Makanan</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="minuman">
            <IonLabel>Minuman</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="dessert">
            <IonLabel>Dessert</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="snack">
            <IonLabel>Snack</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        {/* Menu List */}
        {menuItems.map((item) => (
          <IonCard key={item.id} className="menu-card">
            <IonItem lines="none">
              <div className="menu-icon">🍽️</div>
              <div className="menu-info">
                <h2>{item.name}</h2>
                <p>{item.desc}</p>
                <div className="menu-price">
                  <span className="price">Rp {item.price.toLocaleString()}</span>
                  {item.priceOld && (
                    <span className="price-old">
                      Rp {item.priceOld.toLocaleString()}
                    </span>
                  )}
                  {item.tag && <span className={`tag ${item.tag.toLowerCase()}`}>{item.tag}</span>}
                </div>
              </div>
              <div className="menu-actions">
                {cart[item.id] ? (
                  <div className="qty-controls">
                    <IonIcon icon={removeCircle} onClick={() => removeFromCart(item.id)} />
                    <span>{cart[item.id]}</span>
                    <IonIcon icon={addCircle} onClick={() => addToCart(item.id)} />
                  </div>
                ) : (
                  <IonIcon
                    icon={addCircle}
                    className="add-btn"
                    onClick={() => addToCart(item.id)}
                  />
                )}
              </div>
            </IonItem>
          </IonCard>
        ))}

        {/* Footer Cart */}
        {totalItems > 0 && (
          <div className="cart-footer">
            <span>{totalItems} item dipilih</span>
            <span className="total">Total: Rp {totalPrice.toLocaleString()}</span>
            <IonButton color="danger" size="small" className="lanjut-btn">
              Lanjut →
            </IonButton>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default FoodMenu;
