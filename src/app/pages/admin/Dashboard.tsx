import { useNavigate } from "react-router";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import AdminLayout from "../../components/AdminLayout";
import { mockExams, mockStudents, mockResults } from "../../data/mockData";
import { 
  FileText, 
  Users, 
  BarChart3,
  PlusCircle,
  TrendingUp,
  ClipboardList,
  UserCog,
} from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const totalExams = mockExams.length;
  const totalStudents = mockStudents.length;
  const totalAttempts = mockResults.length;
  const averageScore = mockResults.reduce((sum, result) => sum + result.score, 0) / mockResults.length;

  const stats = [
    {
      title: "Tổng số kỳ thi",
      value: totalExams,
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      change: "+2 kỳ mới",
    },
    {
      title: "Sinh viên",
      value: totalStudents,
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-50",
      change: "+12 SV mới",
    },
    {
      title: "Lượt thi",
      value: totalAttempts,
      icon: ClipboardList,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      change: "+8 lượt",
    },
    {
      title: "Điểm TB",
      value: averageScore.toFixed(1),
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      change: "+0.3 điểm",
    },
  ];

  const quickActions = [
    {
      title: "Quản lý kỳ thi",
      description: "Thêm, sửa, xóa các kỳ thi",
      icon: FileText,
      color: "bg-blue-500",
      action: () => navigate("/admin/exams"),
    },
    {
      title: "Quản lý sinh viên",
      description: "Thêm, sửa, xóa tài khoản SV",
      icon: UserCog,
      color: "bg-pink-500",
      action: () => navigate("/admin/manage-students"),
    },
    {
      title: "Thống kê",
      description: "Xem báo cáo và biểu đồ",
      icon: BarChart3,
      color: "bg-green-500",
      action: () => navigate("/admin/statistics"),
    },
    {
      title: "Kết quả sinh viên",
      description: "Xem điểm và chi tiết bài làm",
      icon: Users,
      color: "bg-purple-500",
      action: () => navigate("/admin/students"),
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/admin");
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-3xl font-semibold">{stat.value}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-600">{stat.change}</span>
                      </div>
                    </div>
                    <div className={`w-14 h-14 ${stat.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl mb-4">Thao tác nhanh</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card 
                  key={index}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={action.action}
                >
                  <CardHeader>
                    <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{action.title}</CardTitle>
                    <CardDescription>{action.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Hoạt động gần đây</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockResults.slice(0, 5).map((result) => {
                const exam = mockExams.find(e => e.id === result.examId);
                return (
                  <div key={result.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">{result.studentName}</p>
                        <p className="text-sm text-gray-600">
                          Hoàn thành: {exam?.title}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-primary">{result.score.toFixed(1)} điểm</p>
                      <p className="text-xs text-gray-600">
                        {new Date(result.completedAt).toLocaleString("vi-VN")}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}