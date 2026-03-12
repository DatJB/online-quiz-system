import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import { ArrowLeft, User, Mail, GraduationCap, Save, Key, Award, LogOut, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { mockResults, mockExams } from "../../data/mockData";

export default function StudentProfile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  
  const [profileData, setProfileData] = useState({
    username: "student01",
    studentId: "B21DCCN001",
    fullName: "Nguyễn Văn An",
    email: "an.nv@ptit.edu.vn",
    phone: "0987654321",
    class: "D21CQCN01-B"
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  // Statistics
  const studentResults = mockResults.filter(r => r.studentName === profileData.fullName);
  const totalExams = studentResults.length;
  const averageScore = totalExams > 0 
    ? (studentResults.reduce((sum, r) => sum + r.score, 0) / totalExams).toFixed(1)
    : "0";
  const highestScore = totalExams > 0
    ? Math.max(...studentResults.map(r => r.score)).toFixed(1)
    : "0";

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveProfile = () => {
    if (!profileData.fullName || !profileData.email) {
      toast.error("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(profileData.email)) {
      toast.error("Email không hợp lệ!");
      return;
    }

    toast.success("Cập nhật thông tin thành công!");
    setIsEditing(false);
  };

  const handleChangePassword = () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      toast.error("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Mật khẩu mới không khớp!");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    toast.success("Đổi mật khẩu thành công!");
    setIsChangingPassword(false);
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                onClick={() => navigate("/student/home")}
                variant="ghost"
                className="text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl">Hồ sơ của tôi</h1>
                <p className="text-sm opacity-90 mt-1">Quản lý thông tin cá nhân</p>
              </div>
            </div>
            <Button 
              onClick={handleLogout}
              variant="outline"
              className="bg-white text-primary hover:bg-gray-100"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Đăng xuất
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Số bài thi</p>
                    <p className="text-2xl font-semibold">{totalExams}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Điểm trung bình</p>
                    <p className="text-2xl font-semibold">{averageScore}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Điểm cao nhất</p>
                    <p className="text-2xl font-semibold">{highestScore}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Profile Info Card */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Thông tin cá nhân</CardTitle>
                {!isEditing && (
                  <Button
                    size="sm"
                    onClick={() => setIsEditing(true)}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Chỉnh sửa
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-center mb-6">
                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center">
                      <User className="w-12 h-12 text-white" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Mã sinh viên</Label>
                    <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-md">
                      <GraduationCap className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-700 font-medium">{profileData.studentId}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fullName">Họ và tên</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={profileData.fullName}
                      onChange={handleProfileChange}
                      disabled={!isEditing}
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={profileData.email}
                      onChange={handleProfileChange}
                      disabled={!isEditing}
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Số điện thoại</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="text"
                      value={profileData.phone}
                      onChange={handleProfileChange}
                      disabled={!isEditing}
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Lớp</Label>
                    <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-md">
                      <GraduationCap className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-700">{profileData.class}</span>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex gap-3 pt-4">
                      <Button
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                        className="flex-1"
                      >
                        Hủy
                      </Button>
                      <Button
                        onClick={handleSaveProfile}
                        className="flex-1 bg-primary hover:bg-primary/90"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Lưu
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Change Password Card */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Đổi mật khẩu</CardTitle>
                {!isChangingPassword && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsChangingPassword(true)}
                  >
                    <Key className="w-4 h-4 mr-2" />
                    Đổi mật khẩu
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {isChangingPassword ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Mật khẩu hiện tại</Label>
                      <Input
                        id="currentPassword"
                        name="currentPassword"
                        type="password"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        className="bg-white"
                        placeholder="Nhập mật khẩu hiện tại"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="newPassword">Mật khẩu mới</Label>
                      <Input
                        id="newPassword"
                        name="newPassword"
                        type="password"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        className="bg-white"
                        placeholder="Nhập mật khẩu mới"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        className="bg-white"
                        placeholder="Nhập lại mật khẩu mới"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setIsChangingPassword(false);
                          setPasswordData({
                            currentPassword: "",
                            newPassword: "",
                            confirmPassword: ""
                          });
                        }}
                        className="flex-1"
                      >
                        Hủy
                      </Button>
                      <Button
                        onClick={handleChangePassword}
                        className="flex-1 bg-primary hover:bg-primary/90"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Đổi mật khẩu
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Key className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Nhấn nút "Đổi mật khẩu" để thay đổi mật khẩu của bạn</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recent Exams */}
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử thi gần đây</CardTitle>
            </CardHeader>
            <CardContent>
              {studentResults.length > 0 ? (
                <div className="space-y-3">
                  {studentResults.slice(0, 5).map((result) => {
                    const exam = mockExams.find(e => e.id === result.examId);
                    return (
                      <div key={result.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{exam?.title}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(result.completedAt).toLocaleString("vi-VN")}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-semibold text-primary">{result.score.toFixed(1)}</p>
                          <p className="text-xs text-gray-600">{result.correctAnswers}/{result.totalQuestions}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <GraduationCap className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Chưa có lịch sử thi</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}