import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import AdminLayout from "../../components/AdminLayout";
import { mockStudents } from "../../data/mockData";
import { 
  Search, 
  UserPlus, 
  Edit, 
  Trash2,
  Mail,
  User
} from "lucide-react";
import { toast } from "sonner";

export default function ManageStudents() {
  const navigate = useNavigate();
  const [students, setStudents] = useState(mockStudents);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa sinh viên ${name}?`)) {
      setStudents(students.filter(s => s.id !== id));
      toast.success("Đã xóa sinh viên thành công!");
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl mb-1">Quản lý sinh viên</h1>
            <p className="text-gray-600">Thêm, sửa, xóa tài khoản sinh viên</p>
          </div>
          <Button
            onClick={() => navigate("/admin/students/create")}
            className="bg-primary hover:bg-primary/90 whitespace-nowrap"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Thêm sinh viên
          </Button>
        </div>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Search and Add */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Tìm kiếm theo tên, email hoặc mã sinh viên..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white"
              />
            </div>
          </div>

          {/* Students List */}
          <Card>
            <CardHeader>
              <CardTitle>Danh sách sinh viên ({filteredStudents.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Mã SV</th>
                      <th className="text-left py-3 px-4">Họ và tên</th>
                      <th className="text-left py-3 px-4">Email</th>
                      <th className="text-left py-3 px-4">Lớp</th>
                      <th className="text-left py-3 px-4">Ngày tạo</th>
                      <th className="text-right py-3 px-4">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student) => (
                      <tr key={student.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-medium">{student.studentId}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                              <User className="w-4 h-4 text-primary" />
                            </div>
                            {student.name}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Mail className="w-4 h-4" />
                            {student.email}
                          </div>
                        </td>
                        <td className="py-3 px-4">{student.class}</td>
                        <td className="py-3 px-4 text-gray-600">
                          {new Date().toLocaleDateString("vi-VN")}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => navigate(`/admin/students/edit/${student.id}`)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 hover:bg-red-50 border-red-200"
                              onClick={() => handleDelete(student.id, student.name)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredStudents.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <User className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Không tìm thấy sinh viên nào</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </AdminLayout>
  );
}