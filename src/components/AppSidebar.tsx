import { Home, Users, MessageSquare, TestTube, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const navigationItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Farmer Details", href: "/farmer-details", icon: Users },
  { name: "Farmer Queries", href: "/farmer-queries", icon: MessageSquare },
  { name: "Test Model", href: "/test-model", icon: TestTube },
];

export const AppSidebar = () => {
  return (
    <div className="w-48 bg-agri-dark text-white flex flex-col h-screen">
      {/* Logo */}
      <div className="p-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-agri-accent rounded-md flex items-center justify-center">
            <span className="text-agri-dark font-bold text-sm">🌱</span>
          </div>
          <span className="font-semibold text-sm">Agri Apex</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2">
        {navigationItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-3 mb-1 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-agri-primary text-white"
                  : "text-gray-300 hover:bg-agri-primary/20 hover:text-white"
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Settings */}
      <div className="p-2">
        <button className="flex items-center gap-3 px-3 py-3 w-full rounded-lg text-sm font-medium text-gray-300 hover:bg-agri-primary/20 hover:text-white transition-colors">
          <Settings className="h-4 w-4" />
          Settings
        </button>
      </div>
    </div>
  );
};