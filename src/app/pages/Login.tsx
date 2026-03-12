import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { toast } from "sonner";
import { GraduationCap } from "lucide-react";
import ptitImage from "../../assets/c0cf4446c7e5c48fd7ce80b2e67ee4990c186ed9.png";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username || !password) {
      toast.error("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    // Mock validation
    if (username.length < 3) {
      toast.error("Tên đăng nhập phải có ít nhất 3 ký tự!");
      return;
    }

    if (password.length < 6) {
      toast.error("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    // Simulate successful login
    localStorage.setItem("user", JSON.stringify({ username, role: "student" }));
    toast.success("Đăng nhập thành công!");
    navigate("/student/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EC3136] to-[#B8232A] flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Login Form */}
        <Card className="w-full">
          <CardHeader className="space-y-4 text-center">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
            </div>
            <div>
              <CardTitle className="text-2xl">Hệ thống thi trắc nghiệm</CardTitle>
              <CardDescription className="text-base mt-2">
                Học viện Công nghệ Bưu chính Viễn thông
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Tên đăng nhập</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Nhập tên đăng nhập"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Mật khẩu</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Nhập mật khẩu"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white"
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                Đăng nhập
              </Button>
            </form>
            <div className="mt-4 text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Chưa có tài khoản?{" "}
                <Link to="/register" className="text-primary hover:underline font-semibold">
                  Đăng ký ngay
                </Link>
              </p>
              <p className="text-sm text-muted-foreground">
                <Link to="/admin" className="text-primary hover:underline font-semibold">
                  Đăng nhập với tư cách Admin
                </Link>
              </p>
              <div className="pt-4 border-t border-gray-200 mt-4">
                <Link 
                  to="/showcase" 
                  className="inline-flex items-center gap-2 text-sm text-primary hover:underline font-semibold"
                >
                  🎨 Xem Showcase - Tất cả giao diện (15 trang)
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right side - PTIT Image */}
        <div className="hidden lg:block">
          <div className="rounded-lg overflow-hidden shadow-2xl">
            <img 
              src={ptitImage}
              alt="Học viện PTIT" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
