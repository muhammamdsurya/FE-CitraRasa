import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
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
  bookOutline,
  personOutline,
} from "ionicons/icons";
import { IonReactRouter } from '@ionic/react-router';
import { images, square, triangle } from 'ionicons/icons';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import './theme/variables.css';
import HomePage from './pages/HomePage';
import DineIn from './pages/DineIn';
import TakeAway from './pages/TakeAway';
import FoodMenu from './pages/FoodMenu';
import Profile from './pages/Profle';
import HistoryOrder from './pages/HistoryOrder';
import ActiveOrder from './pages/ActiveOrder';
import QrScanner from './pages/QrScanner';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
           <Route exact path="/login">
            <LoginPage />
          </Route>
          <Route exact path="/register">
            <RegisterPage />
          </Route>
          <Route exact path="/home">
            <HomePage />
          </Route>
          <Route exact path="/dine-in">
            <DineIn />
          </Route>
          <Route exact path="/takeaway">
            <TakeAway />
          </Route>
          <Route exact path="/food-menu">
            <FoodMenu />
          </Route>
          <Route exact path="/history">
            <HistoryOrder />
          </Route>
          <Route exact path="/order">
            <ActiveOrder />
          </Route>
          <Route exact path="/scan">
            <QrScanner />
          </Route>
          <Route exact path="/profile">
            <Profile />
          </Route>
        </IonRouterOutlet>
        <IonTabBar slot="bottom">
          <IonTabButton tab="home" href="/home">
            <IonIcon aria-hidden="true" icon={homeOutline} />
            <IonLabel>Home</IonLabel>
          </IonTabButton>
          <IonTabButton tab="order" href="/history">
            <IonIcon aria-hidden="true" icon={receiptOutline} />
            <IonLabel>Pesanan</IonLabel>
          </IonTabButton>
          <IonTabButton tab="menu" href="/food-menu">
            <IonIcon aria-hidden="true" icon={bookOutline} />
            <IonLabel>Pesanan</IonLabel>
          </IonTabButton>
           <IonTabButton tab="profile" href="/profile">
            <IonIcon aria-hidden="true" icon={personOutline} />
            <IonLabel>Pesanan</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
