import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './_layout';
import ProtectedRoute from './AirSearch/ProtectedRoute';

// Page Imports
import Index from './AirSearch/Index';
import Tickets from './AirSearch/Tickets';
import AirResponse from './AirResponse/Index';
import HotelIndex from './Hotel/Index';
import FareDetails from "./AirSearch/Faredetails";
import FlightReview from "./AirResponse/FlightReview";
import PaymentSuccess from "./AirResponse/PaymentSuccess";

// Protected Pages (ये dummy components हैं - apne replace karne honge)
const MyProfile = () => <div style={{ padding: '40px', textAlign: 'center' }}><h1>My Profile</h1><p>Profile page - Login required</p></div>;
const MyBookings = () => <div style={{ padding: '40px', textAlign: 'center' }}><h1>My Bookings</h1><p>Bookings page - Login required</p></div>;
const Deposit = () => <div style={{ padding: '40px', textAlign: 'center' }}><h1>Deposit</h1><p>Deposit page - Login required</p></div>;
const BankDetails = () => <div style={{ padding: '40px', textAlign: 'center' }}><h1>Bank Details</h1><p>Bank details page - Login required</p></div>;

// ========== PAGE WRAPPERS ==========

function HomePage({ userSession, activeTab, setActiveTab }) {
  return (
    <Layout
      userSession={userSession}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <Index activeTab={activeTab} setActiveTab={setActiveTab} />
    </Layout>
  );
}

function TicketsPage({ userSession }) {
  return (
    <Layout
      userSession={userSession}
      activeTab="flight"
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <Tickets />
    </Layout>
  );
}

function AirResponsePage({ userSession }) {
  return (
    <Layout
      userSession={userSession}
      activeTab="flight"
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <AirResponse />
    </Layout>
  );
}

function HotelResponsePage({ userSession }) {
  return (
    <Layout
      userSession={userSession}
      activeTab="hotel"
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <HotelIndex userSession={userSession} />
    </Layout>
  );
}

function FareDetailsPage({ userSession }) {
  return (
    <Layout
      userSession={userSession}
      activeTab="flight"
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <FareDetails />
    </Layout>
  );
}

function FlightReviewPage({ userSession }) {
  return (
    <Layout
      userSession={userSession}
      activeTab="flight"
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <FlightReview />
    </Layout>
  );
}

function PaymentSuccessPage({ userSession }) {
  return (
    <Layout
      userSession={userSession}
      activeTab="flight"
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <PaymentSuccess userSession={userSession} />
    </Layout>
  );
}

// ========== PROTECTED PAGES (Login Required) ==========

function MyProfilePage({ userSession }) {
  return (
    <Layout
      userSession={userSession}
      activeTab=""
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <ProtectedRoute userSession={userSession}>
        <MyProfile />
      </ProtectedRoute>
    </Layout>
  );
}

function MyBookingsPage({ userSession }) {
  return (
    <Layout
      userSession={userSession}
      activeTab=""
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <ProtectedRoute userSession={userSession}>
        <MyBookings />
      </ProtectedRoute>
    </Layout>
  );
}

function DepositPage({ userSession }) {
  return (
    <Layout
      userSession={userSession}
      activeTab=""
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <ProtectedRoute userSession={userSession}>
        <Deposit />
      </ProtectedRoute>
    </Layout>
  );
}

function BankDetailsPage({ userSession }) {
  return (
    <Layout
      userSession={userSession}
      activeTab=""
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <ProtectedRoute userSession={userSession}>
        <BankDetails />
      </ProtectedRoute>
    </Layout>
  );
}

// ========== 404 PAGE ==========

function NotFoundPage() {
  return (
    <Layout
      userSession={null}
      activeTab=""
      setActiveTab={() => {}}
      onLoginClick={() => alert("Login modal open karo")}
    >
      <div style={{ 
        padding: "40px", 
        textAlign: "center", 
        minHeight: "60vh", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center" 
      }}>
        <div>
          <h1 style={{ fontSize: "48px", fontWeight: "bold", margin: "0 0 20px 0" }}>404</h1>
          <p style={{ fontSize: "18px", color: "#666", margin: 0 }}>Page not found</p>
          <p style={{ fontSize: "14px", color: "#999", margin: "10px 0 0 0" }}>Sorry, the page you're looking for doesn't exist.</p>
        </div>
      </div>
    </Layout>
  );
}

// ========== APP ==========

function App() {
  const [activeTab, setActiveTab] = useState("flight");
  const [userSession, setUserSession] = useState(null);

  return (
    <BrowserRouter>
      <Routes>

        {/* ========== PUBLIC ROUTES ========== */}
        
        {/* Home Route */}
        <Route
          path="/"
          element={
            <HomePage 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
              userSession={userSession} 
            />
          }
        />

        {/* Flight Routes */}
        <Route
          path="/tickets"
          element={<TicketsPage userSession={userSession} />}
        />

        <Route
          path="/AirResponse/Index"
          element={<AirResponsePage userSession={userSession} />}
        />

        <Route
          path="/FareDetails"
          element={<FareDetailsPage userSession={userSession} />}
        />

        <Route
          path="/FlightReview"
          element={<FlightReviewPage userSession={userSession} />}
        />

        {/* Hotel Route */}
        <Route
          path="/Hotel/HotelResponse"
          element={<HotelResponsePage userSession={userSession} />}
        />

        {/* Payment Route */}
        <Route
          path="/PaymentSuccess"
          element={<PaymentSuccessPage userSession={userSession} />}
        />

        {/* ========== PROTECTED ROUTES (LOGIN REQUIRED) ========== */}
        
        <Route
          path="/myprofile"
          element={<MyProfilePage userSession={userSession} />}
        />

        <Route
          path="/flightbookings"
          element={<MyBookingsPage userSession={userSession} />}
        />

        <Route
          path="/deposit"
          element={<DepositPage userSession={userSession} />}
        />

        <Route
          path="/bank-details"
          element={<BankDetailsPage userSession={userSession} />}
        />

        {/* ========== 404 ROUTE ========== */}
        
        <Route
          path="*"
          element={<NotFoundPage />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;