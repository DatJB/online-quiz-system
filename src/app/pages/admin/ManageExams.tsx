import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import AdminLayout from "../../components/AdminLayout";
import { mockExams } from "../../data/mockData";
import { 
  PlusCircle, 
  Pencil, 
  Trash2, 
  Search,
  Calendar,
  Clock,
  FileText 
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { toast } from "sonner";

export default function ManageExams() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteExamId, setDeleteExamId] = useState<string | null>(null);

  const filteredExams = mockExams.filter(exam =>
    exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    exam.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    // Mock delete
    toast.success("Đã xóa kỳ thi thành công!");
    setDeleteExamId(null);
  };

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
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl mb-1">Quản lý kỳ thi</h1>
            <p className="text-gray-600">Tạo, chỉnh sửa và quản lý các kỳ thi</p>
          </div>
          <Button
            onClick={() => navigate("/admin/exams/create")}
            className="bg-primary hover:bg-primary/90 whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4 mr-2" />
            Tạo kỳ thi mới
          </Button>
        </div>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Search and Add */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Tìm kiếm kỳ thi..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Exams List */}
          <div className="space-y-4">
            {filteredExams.map(exam => (
              <Card key={exam.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="flex gap-2">
                          <Badge className={getExamTypeBadgeClass(exam.type)}>
                            {getExamTypeLabel(exam.type)}
                          </Badge>
                          <Badge variant={exam.status === "free" ? "default" : "secondary"} className={exam.status === "free" ? "bg-secondary" : ""}>
                            {exam.status === "free" ? "Tự do" : "Theo lịch"}
                          </Badge>
                        </div>
                      </div>
                      <h3 className="text-lg mb-2">{exam.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{exam.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{exam.duration} phút</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FileText className="w-4 h-4" />
                          <span>{exam.totalQuestions} câu hỏi</span>
                        </div>
                        {exam.scheduledDate && (
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(exam.scheduledDate).toLocaleString("vi-VN")}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => navigate(`/admin/exams/edit/${exam.id}`)}
                        className="flex-1 sm:flex-none"
                      >
                        <Pencil className="w-4 h-4 mr-2" />
                        Sửa
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => setDeleteExamId(exam.id)}
                        className="flex-1 sm:flex-none"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Xóa
                      </Button>
                    </div>
                  </div>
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

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={!!deleteExamId} onOpenChange={() => setDeleteExamId(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
              <AlertDialogDescription>
                Bạn có chắc chắn muốn xóa kỳ thi này? Hành động này không thể hoàn tác.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Hủy</AlertDialogCancel>
              <AlertDialogAction 
                onClick={() => deleteExamId && handleDelete(deleteExamId)}
                className="bg-destructive hover:bg-destructive/90"
              >
                Xóa
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
}