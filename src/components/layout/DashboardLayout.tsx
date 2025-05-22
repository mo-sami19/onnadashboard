
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import { setSidebarState } from '@/lib/store/slices/uiSlice';
import { useIsMobile } from '@/hooks/use-mobile';
import Header from './Header';
import Sidebar from './Sidebar';
import Breadcrumbs from './Breadcrumbs';

const DashboardLayout = () => {
  const dispatch = useDispatch();
  const isMobile = useIsMobile();
  const { sidebarCollapsed } = useSelector((state: RootState) => state.ui);
  const location = useLocation();

  // Close sidebar on mobile when route changes
  useEffect(() => {
    if (isMobile) {
      dispatch(setSidebarState(true));
    }
  }, [location.pathname, isMobile, dispatch]);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div 
        className={`flex flex-col flex-1 overflow-hidden transition-all duration-300 ${
          sidebarCollapsed ? 'ml-sidebar-collapsed' : 'ml-0 md:ml-sidebar'
        }`}
      >
        {/* Header */}
        <Header />

        {/* Breadcrumbs & Main content area */}
        <div className="flex flex-col flex-1 overflow-auto">
          <Breadcrumbs />
          <main className="flex-1 overflow-auto p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
