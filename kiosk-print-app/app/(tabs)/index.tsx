import React from 'react';
import { KioskWebView } from '@/components/kiosk-webview';

export default function HomeScreen() {
  return (
    <KioskWebView
      defaultUrl="https://example.com"
      adminPassword="admin123"
    />
  );
}
