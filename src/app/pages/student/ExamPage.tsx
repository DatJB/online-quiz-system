import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { Label } from "../../components/ui/label";
import { Progress } from "../../components/ui/progress";
import { getExamById } from "../../data/mockData";
import { Clock, AlertCircle } from "lucide-react";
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

export default function ExamPage() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const exam = examId ? getExamById(examId) : undefined;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [timeLeft, setTimeLeft] = useState(exam ? exam.duration * 60 : 0);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);

  useEffect(() => {
    if (!exam) {
      navigate("/student/home");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [exam]);

  if (!exam) {
    return null;
  }

  const handleAnswerChange = (value: string) => {
    setAnswers({
      ...answers,
      [exam.questions[currentQuestion].id]: parseInt(value)
    });
  };

  const handleSubmit = () => {
    // Calculate results
    let correctCount = 0;
    exam.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    // Store result in localStorage
    const result = {
      examId: exam.id,
      examTitle: exam.title,
      score: (correctCount / exam.questions.length) * 10,
      correctAnswers: correctCount,
      totalQuestions: exam.questions.length,
      answers: answers,
      completedAt: new Date().toISOString()
    };
    
    localStorage.setItem(`result-${exam.id}`, JSON.stringify(result));
    navigate(`/student/result/${exam.id}`);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(answers).length;
  const progressPercentage = (answeredCount / exam.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl">{exam.title}</h1>
              <p className="text-sm opacity-90">
                Câu {currentQuestion + 1} / {exam.questions.length}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5" />
                <span className="text-lg font-mono">{formatTime(timeLeft)}</span>
              </div>
            </div>
          </div>
          <div className="mt-3">
            <Progress value={progressPercentage} className="h-2" />
            <p className="text-xs mt-1 opacity-90">
              Đã trả lời: {answeredCount}/{exam.questions.length} câu
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-start gap-2">
              <span className="text-primary">Câu {currentQuestion + 1}:</span>
              <span>{exam.questions[currentQuestion].question}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup 
              value={answers[exam.questions[currentQuestion].id]?.toString()}
              onValueChange={handleAnswerChange}
            >
              {exam.questions[currentQuestion].options.map((option, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} className="mt-1" />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                    <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="mt-6 flex justify-between items-center">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
          >
            Câu trước
          </Button>

          {currentQuestion === exam.questions.length - 1 ? (
            <Button 
              onClick={() => setShowSubmitDialog(true)}
              className="bg-secondary hover:bg-secondary/90"
            >
              Nộp bài
            </Button>
          ) : (
            <Button
              onClick={() => setCurrentQuestion(Math.min(exam.questions.length - 1, currentQuestion + 1))}
              className="bg-primary hover:bg-primary/90"
            >
              Câu tiếp theo
            </Button>
          )}
        </div>

        {/* Question Navigation Grid */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Danh sách câu hỏi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {exam.questions.map((q, index) => (
                <Button
                  key={q.id}
                  variant={currentQuestion === index ? "default" : "outline"}
                  className={`
                    ${currentQuestion === index ? "bg-primary" : ""}
                    ${answers[q.id] !== undefined && currentQuestion !== index ? "bg-green-100 text-green-800 hover:bg-green-100" : ""}
                  `}
                  onClick={() => setCurrentQuestion(index)}
                >
                  {index + 1}
                </Button>
              ))}
            </div>
            <div className="mt-4 flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded"></div>
                <span>Đang làm</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 border border-green-200 rounded"></div>
                <span>Đã trả lời</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white border border-gray-200 rounded"></div>
                <span>Chưa trả lời</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Submit Confirmation Dialog */}
      <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-secondary" />
              Xác nhận nộp bài
            </AlertDialogTitle>
            <AlertDialogDescription>
              <div className="space-y-2">
                <p>Bạn đã trả lời <strong>{answeredCount}/{exam.questions.length}</strong> câu hỏi.</p>
                {answeredCount < exam.questions.length && (
                  <p className="text-red-600">
                    Còn <strong>{exam.questions.length - answeredCount}</strong> câu chưa trả lời!
                  </p>
                )}
                <p>Bạn có chắc chắn muốn nộp bài không?</p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleSubmit} className="bg-secondary hover:bg-secondary/90">
              Nộp bài
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
