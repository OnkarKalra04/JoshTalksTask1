'use client';

import { useState } from 'react';
import { AdminLogin } from '@/components/AdminLogin';
import CoveragePage from './coverage/page';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (isAuthenticated) {
    return <CoveragePage />;
  }

  return (
    <AdminLogin onLoginSuccess={() => setIsAuthenticated(true)} />
  );
}
