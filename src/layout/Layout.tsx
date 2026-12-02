import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import './Layout.css';

export const Layout: React.FC = () => (
  <div className="app-wrap">
    <Header />
    <main className="container main-area">
      <Outlet />
    </main>
    <Footer />
  </div>
);
