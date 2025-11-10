import { ReactNode } from 'react';
import DashboardLayout from '../../components/DashboardLayout';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <DashboardLayout userRole="admin">{children}</DashboardLayout>;
}