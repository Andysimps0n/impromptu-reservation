import { AdminGate } from '@/components/admin/AdminGate';

export default function AdminLayout({ children }) {
  return <AdminGate backHref="/">{children}</AdminGate>;
}
