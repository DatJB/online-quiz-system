import { ReactNode, useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  LayoutDashboard,
  FileText,
  Users,
  BarChart3,
  UserCog,
  Settings,
  LogOut,
  Shield,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin/dashboard",
    },
    {
      title: "Quản lý kỳ thi",
      icon: FileText,
      path: "/admin/exams",
    },
    {
      title: "Quản lý sinh viên",
      icon: UserCog,
      path: "/admin/manage-students",
    },
    {
      title: "Kết quả sinh viên",
      icon: Users,
      path: "/admin/students",
    },
    {
      title: "Thống kê",
      icon: BarChart3,
      path: "/admin/statistics",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/admin");
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-white shadow-md fixed top-0 left-0 right-0 z-50">
        <div className="px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-white hover:bg-white/10"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              >
                {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
              
              <div>
                <h1 className="text-xl md:text-2xl">Quản trị hệ thống</h1>
                <p className="text-xs md:text-sm opacity-90 mt-1 hidden sm:block">
                  Hệ thống thi trắc nghiệm PTIT
                </p>
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white hover:bg-white/10 gap-2">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left hidden md:block">
                    <p className="text-sm font-medium">Quản trị viên</p>
                    <p className="text-xs opacity-75">Admin</p>
                  </div>
                  <ChevronDown className="w-4 h-4 hidden md:block" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">Quản trị viên</p>
                    <p className="text-xs text-gray-500">admin@ptit.edu.vn</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/admin/profile")}>
                  <Settings className="w-4 h-4 mr-2" />
                  Hồ sơ
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Đăng xuất
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex pt-[72px]">
        {/* Sidebar */}
        <aside
          className={`
            fixed lg:sticky top-[72px] left-0 h-[calc(100vh-72px)] 
            bg-white shadow-lg transition-transform duration-300 z-40
            ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          `}
        >
          <nav className="w-64 h-full overflow-y-auto py-6">
            <div className="space-y-1 px-3">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                
                return (
                  <button
                    key={item.path}
                    onClick={() => {
                      navigate(item.path);
                      setIsSidebarOpen(false);
                    }}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-lg
                      transition-colors duration-200
                      ${
                        active
                          ? "bg-primary text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Divider */}
            <div className="my-6 mx-3 border-t border-gray-200" />

            {/* Bottom Menu */}
            <div className="space-y-1 px-3">
              <button
                onClick={() => {
                  navigate("/admin/profile");
                  setIsSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg
                  transition-colors duration-200
                  ${
                    isActive("/admin/profile")
                      ? "bg-primary text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }
                `}
              >
                <Settings className="w-5 h-5" />
                <span className="font-medium">Hồ sơ</span>
              </button>
            </div>
          </nav>
        </aside>

        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 min-h-[calc(100vh-72px)]">
          {children}
        </main>
      </div>
    </div>
  );
}
