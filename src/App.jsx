/**
 * Main App Component
 * 
 * Root component that assembles the entire QR Code Generator application.
 * Uses a clean, modern layout with Header, Main content, and Footer.
 */

import React from 'react';
import { Header, Footer, QRCodeGenerator } from './components';

/**
 * App Component
 */
function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50 flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 py-6">
        <QRCodeGenerator />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
