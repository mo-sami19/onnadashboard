import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { RootState } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  ChevronDown,
  ChevronRight,
  CircleDot,
  DollarSign,
  Gift,
  Package,
  Palette,
  Percent,
  Settings,
  ShoppingBag,
  Tag,
  Ticket,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  to: string;
  exact?: boolean;
  collapsed: boolean;
}

interface SidebarGroupProps {
  icon: React.ReactNode;
  label: string;
  collapsed: boolean;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const SidebarItem = ({
  icon,
  label,
  to,
  exact = false,
  collapsed,
}: SidebarItemProps) => {
  return (
    <NavLink
      to={to}
      end={exact}
      className={({ isActive }) =>
        cn(
          "flex items-center py-2 px-3 my-1 rounded-md transition-colors",
          "hover:bg-primary/10 hover:text-primary",
          isActive
            ? "bg-primary/10 text-primary font-medium"
            : "text-foreground/80",
          collapsed ? "justify-center px-0" : ""
        )
      }
    >
      <div className={collapsed ? "mx-auto" : "mr-3"}>{icon}</div>
      {!collapsed && <span>{label}</span>}
    </NavLink>
  );
};

const SidebarGroup = ({
  icon,
  label,
  collapsed,
  children,
  defaultOpen = false,
}: SidebarGroupProps) => {
  const [open, setOpen] = useState(defaultOpen);
  const location = useLocation();

  // Check if any child route is active and open the group
  useEffect(() => {
    // This assumes children are SidebarItem components with to prop
    const childLinks = children
      ? Array.isArray(children)
        ? children.map((child) => {
            if (
              child &&
              typeof child === "object" &&
              "props" in child &&
              child.props &&
              "to" in child.props
            ) {
              return child.props.to;
            }
            return null;
          })
        : typeof children === "object" &&
          children &&
          "props" in children &&
          children.props &&
          "to" in children.props
        ? [children.props.to]
        : []
      : [];

    const isAnyChildActive = childLinks.some(
      (link) => link && location.pathname.startsWith(link)
    );

    if (isAnyChildActive) {
      setOpen(true);
    }
  }, [location.pathname, children]);

  // If sidebar is collapsed, just show icon
  if (collapsed) {
    return (
      <div className="relative group">
        <div className="flex justify-center py-2 my-1 cursor-pointer text-foreground/80 hover:text-primary">
          {icon}
        </div>

        {/* Floating menu on hover when sidebar is collapsed */}
        <div className="invisible absolute left-full top-0 ml-2 w-48 rounded-md border bg-popover p-2 shadow-md group-hover:visible">
          <div className="font-medium px-3 py-2">{label}</div>
          <div className="mt-1">{children}</div>
        </div>
      </div>
    );
  }

  // Regular expandable group when sidebar is expanded
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full">
      <CollapsibleTrigger className="flex w-full items-center justify-between py-2 px-3 my-1 rounded-md hover:bg-primary/10 hover:text-primary text-foreground/80">
        <div className="flex items-center">
          <div className="mr-3">{icon}</div>
          <span>{label}</span>
        </div>
        {open ? (
          <ChevronDown className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </CollapsibleTrigger>
      <CollapsibleContent className="ml-8">{children}</CollapsibleContent>
    </Collapsible>
  );
};

const Sidebar = () => {
  const { sidebarCollapsed } = useSelector((state: RootState) => state.ui);

  return (
    <aside
      className={cn(
        "bg-background border-r border-border h-screen overflow-y-auto transition-all duration-300 fixed top-0 left-0 bottom-0 z-20",
        sidebarCollapsed ? "w-sidebar-collapsed" : "w-sidebar"
      )}
    >
      {/* Logo area - hidden on collapsed state */}
      {!sidebarCollapsed && (
        <div className="h-header flex items-center justify-center border-b border-border">
          <span className="font-bold text-xl text-primary">Accessories</span>
          <span className="text-xl">Admin</span>
        </div>
      )}

      {/* Navigation links */}
      <nav className="p-2">
        <SidebarItem
          to="/dashboard"
          icon={<ShoppingBag size={18} />}
          label="Dashboard"
          collapsed={sidebarCollapsed}
          exact
        />

        <SidebarItem
          to="/orders"
          icon={<Package size={18} />}
          label="Orders"
          collapsed={sidebarCollapsed}
        />

        <SidebarGroup
          icon={<Tag size={18} />}
          label="Products"
          collapsed={sidebarCollapsed}
          defaultOpen
        >
          <SidebarItem
            to="/products"
            icon={<Tag size={16} />}
            label="All Products"
            collapsed={sidebarCollapsed}
          />
          <SidebarItem
            to="/products/new"
            icon={<Tag size={16} />}
            label="Add Product"
            collapsed={sidebarCollapsed}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<Tag size={18} />}
          label="Categories"
          collapsed={sidebarCollapsed}
        >
          <SidebarItem
            to="/categories"
            icon={<Tag size={16} />}
            label="All Categories"
            collapsed={sidebarCollapsed}
          />
          <SidebarItem
            to="/categories/new"
            icon={<Tag size={16} />}
            label="Add Category"
            collapsed={sidebarCollapsed}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<Palette size={18} />}
          label="Colors"
          collapsed={sidebarCollapsed}
        >
          <SidebarItem
            to="/colors"
            icon={<Palette size={16} />}
            label="All Colors"
            collapsed={sidebarCollapsed}
          />
          <SidebarItem
            to="/colors/new"
            icon={<Palette size={16} />}
            label="Add Color"
            collapsed={sidebarCollapsed}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<Percent size={18} />}
          label="Promotions"
          collapsed={sidebarCollapsed}
          defaultOpen
        >
          <SidebarItem
            to="/promotions"
            icon={<CircleDot size={16} />}
            label="All Promotions"
            collapsed={sidebarCollapsed}
          />
          <SidebarItem
            to="/promotions?type=buyXGetY"
            icon={<Gift size={16} />}
            label="Buy X Get Y"
            collapsed={sidebarCollapsed}
          />
          <SidebarItem
            to="/promotions?type=promoCode"
            icon={<Ticket size={16} />}
            label="Promo Codes"
            collapsed={sidebarCollapsed}
          />
          <SidebarItem
            to="/promotions?type=percentDiscount"
            icon={<Percent size={16} />}
            label="Percent Discounts"
            collapsed={sidebarCollapsed}
          />
          <SidebarItem
            to="/promotions?type=fixedDiscount"
            icon={<DollarSign size={16} />}
            label="Fixed Discounts"
            collapsed={sidebarCollapsed}
          />
        </SidebarGroup>

        <SidebarGroup
          icon={<Settings size={18} />}
          label="Settings"
          collapsed={sidebarCollapsed}
        >
          <SidebarItem
            to="/settings/password"
            icon={<Settings size={16} />}
            label="Change Password"
            collapsed={sidebarCollapsed}
          />
          <SidebarItem
            to="/settings/users"
            icon={<Users size={16} />}
            label="User Management"
            collapsed={sidebarCollapsed}
          />
        </SidebarGroup>
      </nav>
    </aside>
  );
};

export default Sidebar;
