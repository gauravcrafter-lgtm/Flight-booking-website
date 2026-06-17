import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './_layout';
import Index from './AirSearch/Index';
import Tickets from './AirSearch/Tickets';
import AirResponse from './AirResponse/Index';
import HotelResponse from './Hotel/HotelResponse';
import FareDetails from "./AirSearch/Faredetails";
import FlightReview from "./AirResponse/FlightReview";
import PaymentSuccess from "./AirResponse/PaymentSuccess";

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

// ========== APP ==========

function App() {
  const [activeTab, setActiveTab] = useState("flight");
  const [userSession, setUserSession] = useState(null);

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<HomePage activeTab={activeTab} setActiveTab={setActiveTab} userSession={userSession} />}
        />

        <Route
          path="/tickets"
          element={<TicketsPage userSession={userSession} />}
        />

        <Route
          path="/AirResponse/Index"
          element={<AirResponsePage userSession={userSession} />}
        />

        <Route
          path="/Hotel/HotelResponse"
          element={<HotelResponse userSession={userSession} />}
        />

        <Route
          path="/FareDetails"
          element={<FareDetailsPage userSession={userSession} />}
        />

        <Route
          path="/FlightReview"
          element={<FlightReviewPage userSession={userSession} />}
        />

        <Route
          path="/PaymentSuccess"
          element={<PaymentSuccess />}
        />

        <Route
          path="*"
          element={<div style={{ padding: 40, textAlign: "center" }}>404 — Page not found</div>}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;