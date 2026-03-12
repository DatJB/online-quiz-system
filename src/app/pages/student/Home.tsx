import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import { mockExams } from "../../data/mockData";
import { Search, Clock, FileText, LogOut, Calendar, User, ChevronDown } from "lucide-react";

export default function StudentHome() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const filteredExams = mockExams.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || exam.type === filterType;
    return matchesSearch && matchesType;
  });

  const getExamTypeLabel = (type: string) => {
    switch (type) {
      case "practice": return "Luyện tập";
      case "midterm": return "Giữa kỳ";
      case "final": return "Cuối kỳ";
      default: return type;
    }
  };

  const getExamTypeBadgeClass = (type: string) => {
    switch (type) {
      case "practice": return "bg-green-100 text-green-800 hover:bg-green-100";
      case "midterm": return "bg-blue-100 text-blue-800 hover:bg-blue-100";
      case "final": return "bg-red-100 text-red-800 hover:bg-red-100";
      default: return "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl">Hệ thống thi trắc nghiệm PTIT</h1>
              <p className="text-sm opacity-90 mt-1">Học viện Công nghệ Bưu chính Viễn thông</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white hover:bg-white/10 gap-2">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left hidden md:block">
                    <p className="text-sm font-medium">Nguyễn Văn An</p>
                    <p className="text-xs opacity-75">B21DCCN001</p>
                  </div>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">Nguyễn Văn An</p>
                    <p className="text-xs text-gray-500">an.nv@ptit.edu.vn</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/student/profile")}>
                  <User className="w-4 h-4 mr-2" />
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

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Tìm kiếm kỳ thi..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filterType === "all" ? "default" : "outline"}
                  onClick={() => setFilterType("all")}
                  className={filterType === "all" ? "bg-primary" : ""}
                >
                  Tất cả
                </Button>
                <Button
                  variant={filterType === "practice" ? "default" : "outline"}
                  onClick={() => setFilterType("practice")}
                  className={filterType === "practice" ? "bg-primary" : ""}
                >
                  Luyện tập
                </Button>
                <Button
                  variant={filterType === "midterm" ? "default" : "outline"}
                  onClick={() => setFilterType("midterm")}
                  className={filterType === "midterm" ? "bg-primary" : ""}
                >
                  Giữa kỳ
                </Button>
                <Button
                  variant={filterType === "final" ? "default" : "outline"}
                  onClick={() => setFilterType("final")}
                  className={filterType === "final" ? "bg-primary" : ""}
                >
                  Cuối kỳ
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Exams List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExams.map(exam => (
            <Card key={exam.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge className={getExamTypeBadgeClass(exam.type)}>
                    {getExamTypeLabel(exam.type)}
                  </Badge>
                  <Badge variant={exam.status === "free" ? "default" : "secondary"} className={exam.status === "free" ? "bg-secondary" : ""}>
                    {exam.status === "free" ? "Tự do" : "Theo lịch"}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{exam.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">{exam.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    Thời gian: {exam.duration} phút
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FileText className="w-4 h-4 mr-2" />
                    Số câu hỏi: {exam.totalQuestions}
                  </div>
                  {exam.scheduledDate && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(exam.scheduledDate).toLocaleString("vi-VN")}
                    </div>
                  )}
                </div>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => navigate(`/student/exam/${exam.id}`)}
                  disabled={exam.status === "scheduled" && exam.scheduledDate && new Date(exam.scheduledDate) > new Date()}
                >
                  {exam.status === "scheduled" && exam.scheduledDate && new Date(exam.scheduledDate) > new Date() 
                    ? "Chưa đến giờ thi" 
                    : "Bắt đầu làm bài"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredExams.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Không tìm thấy kỳ thi nào</p>
          </div>
        )}
      </main>
    </div>
  );
}