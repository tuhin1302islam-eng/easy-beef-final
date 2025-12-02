import { AuthProvider } from './auth-context';
import AdminLayoutContent from './components/admin-layout-content';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </AuthProvider>
  );
}
