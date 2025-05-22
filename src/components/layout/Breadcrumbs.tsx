
import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import { setBreadcrumbs } from '@/lib/store/slices/uiSlice';
import { ChevronRight } from 'lucide-react';

// Map of paths to readable names
const breadcrumbNameMap: { [key: string]: string } = {
  '/dashboard': 'Dashboard',
  '/orders': 'Orders',
  '/products': 'Products',
  '/products/new': 'Add Product',
  '/categories': 'Categories',
  '/colors': 'Colors',
  '/promotions': 'Promotions',
  '/settings': 'Settings',
  '/settings/password': 'Change Password',
  '/settings/users': 'User Management',
  '/profile': 'Profile',
};

const Breadcrumbs = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const breadcrumbs = useSelector((state: RootState) => state.ui.breadcrumbs);

  // Generate breadcrumbs based on current location
  useEffect(() => {
    const pathnames = location.pathname.split('/').filter((x) => x);
    
    // Start with home
    const breadcrumbItems = [{ text: 'Dashboard', href: '/dashboard' }];
    
    // Build up breadcrumb path for each segment
    let currentPath = '';
    
    pathnames.forEach((segment, index) => {
      currentPath += `/${segment}`;
      
      // Check if this is a dynamic segment (like product ID)
      const isDynamicSegment = !breadcrumbNameMap[currentPath] && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(segment);
      
      // Skip 'dashboard' as it's already included
      if (currentPath === '/dashboard') return;
      
      // For dynamic segments, try to provide more context
      if (isDynamicSegment) {
        const previousPath = `/${pathnames.slice(0, index).join('/')}`;
        
        if (previousPath === '/products') {
          breadcrumbItems.push({
            text: 'Edit Product',
            href: currentPath,
          });
        } else if (previousPath === '/orders') {
          breadcrumbItems.push({
            text: `Order #${segment.substring(0, 8)}`,
            href: currentPath,
          });
        } else {
          breadcrumbItems.push({
            text: 'Detail',
            href: currentPath,
          });
        }
      } else {
        breadcrumbItems.push({
          text: breadcrumbNameMap[currentPath] || segment.charAt(0).toUpperCase() + segment.slice(1),
          href: currentPath,
        });
      }
    });
    
    dispatch(setBreadcrumbs(breadcrumbItems));
  }, [location, dispatch]);

  if (breadcrumbs.length <= 1) {
    return null;
  }

  return (
    <nav aria-label="breadcrumbs" className="bg-background px-6 py-2 border-b border-border">
      <ol className="flex items-center text-sm">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          
          return (
            <li key={crumb.href} className="flex items-center">
              {index > 0 && <ChevronRight className="mx-2 h-4 w-4 text-muted-foreground" />}
              
              {isLast ? (
                <span className="font-medium">{crumb.text}</span>
              ) : (
                <Link
                  to={crumb.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {crumb.text}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
