import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, Moon, Sun, LogOut, User, Settings } from 'lucide-react';
import { RootState } from '@/lib/store';
import { toggleSidebar, toggleTheme } from '@/lib/store/slices/uiSlice';
import { logout } from '@/lib/store/slices/authSlice';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator,
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

// Import the typed dispatch at the top of the file
import { useAppDispatch } from '@/lib/store/hooks';

const Header = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { theme } = useSelector((state: RootState) => state.ui);
  const { user } = useSelector((state: RootState) => state.auth);
  
  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };
  
  // Get user initials for avatar
  const getUserInitials = () => {
    if (!user?.name) return '?';
    return user.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <header className="h-header bg-background border-b border-border flex items-center justify-between px-4 py-2">
      {/* Left side - Menu toggle & Logo */}
      <div className="flex items-center">
        <Button variant="ghost" size="icon" onClick={() => dispatch(toggleSidebar())}>
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle sidebar</span>
        </Button>
        
        <div className="ml-4 flex items-center">
          <span className="font-semibold text-xl text-primary">Accessories</span>
          <span className="text-xl ml-1">Admin</span>
        </div>
      </div>
      
      {/* Right side - Notifications, theme, user menu */}
      <div className="flex items-center space-x-2">
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-secondary rounded-full"></span>
              <span className="sr-only">Notifications</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="flex items-center justify-between p-2">
              <span className="font-medium">Notifications</span>
              <Button variant="ghost" size="sm">Mark all as read</Button>
            </div>
            <DropdownMenuSeparator />
            <div className="max-h-80 overflow-y-auto">
              <div className="py-2 px-3 hover:bg-accent cursor-pointer">
                <div className="font-medium">New order received</div>
                <div className="text-sm text-muted-foreground">Order #12345 needs processing</div>
                <div className="text-xs text-muted-foreground mt-1">10 minutes ago</div>
              </div>
              <div className="py-2 px-3 hover:bg-accent cursor-pointer">
                <div className="font-medium">Low stock alert</div>
                <div className="text-sm text-muted-foreground">Product "Gold Chain" low on stock</div>
                <div className="text-xs text-muted-foreground mt-1">1 hour ago</div>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        {/* Theme toggle */}
        <Button variant="ghost" size="icon" onClick={() => dispatch(toggleTheme())}>
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          <span className="sr-only">Toggle theme</span>
        </Button>
        
        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {getUserInitials()}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <div className="flex items-center justify-start gap-2 p-2">
              <div className="flex flex-col space-y-1 leading-none">
                {user?.name && <p className="font-medium">{user.name}</p>}
                {user?.email && (
                  <p className="w-[200px] truncate text-sm text-muted-foreground">
                    {user.email}
                  </p>
                )}
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate('/profile')}>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate('/settings')}>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;
