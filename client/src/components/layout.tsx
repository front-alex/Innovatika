import { useAuth } from "@/hooks/use-auth";
import { Link, useLocation } from "wouter";
import { 
  LogOut, 
  LayoutDashboard, 
  Package, 
  Settings, 
  UserCircle 
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 flex flex-col fixed inset-y-0 z-50 shadow-sm hidden md:flex">
        <div className="p-6 border-b border-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl font-display">
              D
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">
              DataFlow
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link href="/" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
            location === "/" 
              ? "bg-primary/5 text-primary" 
              : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
          }`}>
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
          
          <Link href="/products" className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
            location === "/products" 
              ? "bg-primary/5 text-primary" 
              : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
          }`}>
            <Package className="w-5 h-5" />
            Products
          </Link>

          <Link href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
            <Settings className="w-5 h-5" />
            Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-50">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
              <UserCircle className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user.username}
              </p>
              <p className="text-xs text-gray-500 truncate">
                Admin
              </p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50"
            onClick={() => logout()}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-6 md:p-8 lg:p-12 overflow-y-auto min-h-screen">
        <div className="max-w-7xl mx-auto animate-enter">
          {children}
        </div>
      </main>
    </div>
  );
}
