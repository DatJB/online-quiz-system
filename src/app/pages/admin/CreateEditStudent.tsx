import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { mockStudents } from "../../data/mockData";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";

export default function CreateEditStudent() {
  const navigate = useNavigate();
  const { studentId } = useParams();
  const isEdit = !!studentId;

  const [formData, setFormData] = useState({
    studentId: "",
    name: "",
    email: "",
    class: "",
    password: "",
    confirmPassword: ""
  });

  useEffect(() => {
    if (isEdit && studentId) {
      const student = mockStudents.find(s => s.id === studentId);
      if (student) {
        setFormData({
          studentId: student.studentId,
          name: student.name,
          email: student.email,
          class: student.class,
          password: "",
          confirmPassword: ""
        });
      }
    }
  }, [isEdit, studentId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.studentId || !formData.class) {
      toast.error("Vui lòng điền đầy đủ thông tin bắt buộc!");
      return;
    }

    if (!isEdit && (!formData.password || !formData.confirmPassword)) {
      toast.error("Vui lòng nhập mật khẩu!");
      return;
    }

    if (!isEdit && formData.password !== formData.confirmPassword) {
      toast.error("Mật khẩu xác nhận không khớp!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Email không hợp lệ!");
      return;
    }

    if (formData.password && formData.password.length < 6) {
      toast.error("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    // Mock save
    if (isEdit) {
      toast.success("Cập nhật sinh viên thành công!");
    } else {
      toast.success("Thêm sinh viên thành công!");
    }
    
    setTimeout(() => {
      navigate("/admin/manage-students");
    }, 1000);
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <Button 
            onClick={() => navigate("/admin/manage-students")}
            variant="ghost"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Quay lại
          </Button>
          <div>
            <h1 className="text-2xl">{isEdit ? "Chỉnh sửa" : "Thêm"} sinh viên</h1>
            <p className="text-sm text-gray-600">
              {isEdit ? "Cập nhật thông tin sinh viên" : "Tạo tài khoản sinh viên mới"}
            </p>
          </div>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Thông tin sinh viên</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="studentId">Mã sinh viên *</Label>
                  <Input
                    id="studentId"
                    name="studentId"
                    type="text"
                    placeholder="VD: B21DCCN001"
                    value={formData.studentId}
                    onChange={handleChange}
                    className="bg-white"
                    disabled={isEdit}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="class">Lớp *</Label>
                  <Input
                    id="class"
                    name="class"
                    type="text"
                    placeholder="VD: D21CQCN01-B"
                    value={formData.class}
                    onChange={handleChange}
                    className="bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">Họ và tên *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Nhập họ và tên đầy đủ"
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@ptit.edu.vn"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-white"
                />
              </div>

              <div className="border-t pt-4 mt-4">
                <h3 className="font-medium mb-4">
                  {isEdit ? "Đổi mật khẩu (để trống nếu không muốn đổi)" : "Mật khẩu *"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Mật khẩu</Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder={isEdit ? "Nhập mật khẩu mới" : "Nhập mật khẩu"}
                      value={formData.password}
                      onChange={handleChange}
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="Nhập lại mật khẩu"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/admin/manage-students")}
                  className="flex-1"
                >
                  Hủy
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {isEdit ? "Cập nhật" : "Thêm sinh viên"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}