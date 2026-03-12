import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { ArrowLeft, PlusCircle, Trash2, Upload, Save } from "lucide-react";
import { getExamById } from "../../data/mockData";
import { toast } from "sonner";
import AdminLayout from "../../components/AdminLayout";

export default function CreateEditExam() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const isEdit = !!examId;
  const exam = isEdit && examId ? getExamById(examId) : null;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "practice",
    status: "free",
    duration: 30,
    scheduledDate: "",
  });

  const [questions, setQuestions] = useState<any[]>([]);

  useEffect(() => {
    if (exam) {
      setFormData({
        title: exam.title,
        description: exam.description,
        type: exam.type,
        status: exam.status,
        duration: exam.duration,
        scheduledDate: exam.scheduledDate || "",
      });
      setQuestions(exam.questions);
    }
  }, [exam]);

  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: `q${questions.length + 1}`,
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        explanation: "",
      },
    ]);
  };

  const handleRemoveQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleQuestionChange = (index: number, field: string, value: any) => {
    const newQuestions = [...questions];
    newQuestions[index] = {
      ...newQuestions[index],
      [field]: value,
    };
    setQuestions(newQuestions);
  };

  const handleOptionChange = (qIndex: number, optIndex: number, value: string) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options[optIndex] = value;
    setQuestions(newQuestions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.title || !formData.description) {
      toast.error("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    if (questions.length === 0) {
      toast.error("Vui lòng thêm ít nhất một câu hỏi!");
      return;
    }

    // Validate each question
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.question) {
        toast.error(`Câu hỏi ${i + 1}: Chưa nhập nội dung câu hỏi!`);
        return;
      }
      if (q.options.some((opt: string) => !opt)) {
        toast.error(`Câu hỏi ${i + 1}: Chưa nhập đầy đủ các đáp án!`);
        return;
      }
    }

    toast.success(isEdit ? "Cập nhật kỳ thi thành công!" : "Tạo kỳ thi thành công!");
    navigate("/admin/exams");
  };

  const handleImportFromExcel = () => {
    toast.info("Chức năng import từ Excel sẽ được phát triển!");
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/admin/exams")}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Quay lại
          </Button>
          <div>
            <h1 className="text-2xl">{isEdit ? "Chỉnh sửa kỳ thi" : "Tạo kỳ thi mới"}</h1>
            <p className="text-sm text-gray-600">Điền thông tin và thêm câu hỏi</p>
          </div>
        </div>

        {/* Main Content */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>Thông tin cơ bản</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Tên kỳ thi *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ví dụ: Luyện tập - Lập trình Web"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Mô tả *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Mô tả ngắn gọn về kỳ thi"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Loại kỳ thi *</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="practice">Luyện tập</SelectItem>
                      <SelectItem value="midterm">Giữa kỳ</SelectItem>
                      <SelectItem value="final">Cuối kỳ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Trạng thái *</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="free">Tự do</SelectItem>
                      <SelectItem value="scheduled">Theo lịch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">Thời gian (phút) *</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
                    min="1"
                  />
                </div>

                {formData.status === "scheduled" && (
                  <div className="space-y-2">
                    <Label htmlFor="scheduledDate">Thời gian bắt đầu</Label>
                    <Input
                      id="scheduledDate"
                      type="datetime-local"
                      value={formData.scheduledDate}
                      onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Questions */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Câu hỏi ({questions.length})</CardTitle>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleImportFromExcel}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Import Excel
                  </Button>
                  <Button
                    type="button"
                    onClick={handleAddQuestion}
                    className="bg-secondary hover:bg-secondary/90"
                  >
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Thêm câu hỏi
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {questions.map((q, qIndex) => (
                <Card key={qIndex} className="border-l-4 border-primary">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <Label>Câu hỏi {qIndex + 1}</Label>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveQuestion(qIndex)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      <Textarea
                        value={q.question}
                        onChange={(e) => handleQuestionChange(qIndex, "question", e.target.value)}
                        placeholder="Nhập nội dung câu hỏi"
                        rows={2}
                      />

                      <div className="space-y-2">
                        <Label>Các đáp án</Label>
                        {q.options.map((option: string, optIndex: number) => (
                          <div key={optIndex} className="flex gap-2 items-center">
                            <span className="text-sm font-medium w-8">{String.fromCharCode(65 + optIndex)}.</span>
                            <Input
                              value={option}
                              onChange={(e) => handleOptionChange(qIndex, optIndex, e.target.value)}
                              placeholder={`Đáp án ${String.fromCharCode(65 + optIndex)}`}
                            />
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2">
                        <Label>Đáp án đúng</Label>
                        <Select 
                          value={q.correctAnswer.toString()} 
                          onValueChange={(value) => handleQuestionChange(qIndex, "correctAnswer", parseInt(value))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {q.options.map((_: any, optIndex: number) => (
                              <SelectItem key={optIndex} value={optIndex.toString()}>
                                {String.fromCharCode(65 + optIndex)}. {q.options[optIndex] || `Đáp án ${String.fromCharCode(65 + optIndex)}`}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Giải thích (tùy chọn)</Label>
                        <Textarea
                          value={q.explanation}
                          onChange={(e) => handleQuestionChange(qIndex, "explanation", e.target.value)}
                          placeholder="Giải thích đáp án đúng"
                          rows={2}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {questions.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <p>Chưa có câu hỏi nào. Nhấn "Thêm câu hỏi" để bắt đầu.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/admin/exams")}
              className="flex-1"
            >
              Hủy
            </Button>
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
              <Save className="w-4 h-4 mr-2" />
              {isEdit ? "Cập nhật" : "Tạo kỳ thi"}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}