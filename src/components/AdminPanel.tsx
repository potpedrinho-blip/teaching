import React, { useState } from 'react';
import {
  Student,
  Employee,
  Course,
  SchoolClass,
  Subject,
  Assessment,
  Grade,
  Announcement,
  AuditLog,
  SiteSettings,
} from '../types/database';
import { dataService } from '../services/dataService';
import { excelService, StudentImportRow, GradeImportRow } from '../services/excelService';
import { formatCPF, validateCPF, formatPhone, cleanDigits, formatDateBR } from '../utils/cpf';
import {
  Users,
  BookOpen,
  Calendar,
  Award,
  Upload,
  Download,
  Shield,
  FileText,
  Settings,
  Bell,
  Search,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Lock,
  Database,
  ArrowRight,
  RefreshCw,
  LogOut,
  Save,
  Check,
  FileSpreadsheet,
} from 'lucide-react';

interface AdminPanelProps {
  onClose: () => void;
  onRefreshData?: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose, onRefreshData }) => {
  // Authentication state
  const [currentUser, setCurrentUser] = useState<Employee | null>(null);
  const [authEmail, setAuthEmail] = useState('admin@teaching.com.br');
  const [authPassword, setAuthPassword] = useState('admin123');
  const [authError, setAuthError] = useState('');

  // Main Tabs:
  // 'dashboard' | 'students' | 'courses' | 'classes_subjects' | 'grades' | 'excel' | 'announcements' | 'employees' | 'audit' | 'supabase_settings'
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Operational State
  const [students, setStudents] = useState<Student[]>(() => dataService.getStudents());
  const [courses, setCourses] = useState<Course[]>(() => dataService.getCourses());
  const [classes, setClasses] = useState<SchoolClass[]>(() => dataService.getClasses());
  const [subjects, setSubjects] = useState<Subject[]>(() => dataService.getSubjects());
  const [assessments, setAssessments] = useState<Assessment[]>(() => dataService.getAssessments());
  const [grades, setGrades] = useState<Grade[]>(() => dataService.getGrades());
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => dataService.getAnnouncements());
  const [employees, setEmployees] = useState<Employee[]>(() => dataService.getEmployees());
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => dataService.getAuditLogs());
  const [settings, setSettings] = useState<SiteSettings>(() => dataService.getSettings());

  // Search & Filters
  const [studentSearch, setStudentSearch] = useState('');
  const [studentClassFilter, setStudentClassFilter] = useState('');
  const [studentStatusFilter, setStudentStatusFilter] = useState('');

  // Modals
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [studentFormError, setStudentFormError] = useState('');

  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const [isClassModalOpen, setIsClassModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<SchoolClass | null>(null);

  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false);
  const [editingAssessment, setEditingAssessment] = useState<Assessment | null>(null);

  // Grade Launching State
  const [selectedGradeClassId, setSelectedGradeClassId] = useState<string>(classes[0]?.id || '');
  const [selectedGradeSubjectId, setSelectedGradeSubjectId] = useState<string>(subjects[0]?.id || '');
  const [selectedGradeAssessmentId, setSelectedGradeAssessmentId] = useState<string>(assessments[0]?.id || '');
  const [gradeInputScores, setGradeInputScores] = useState<Record<string, { score: number; comments: string }>>({});
  const [gradeSaveFeedback, setGradeSaveFeedback] = useState('');

  // Excel Import State
  const [excelImportType, setExcelImportType] = useState<'students' | 'grades'>('students');
  const [excelPreviewStudents, setExcelPreviewStudents] = useState<StudentImportRow[]>([]);
  const [excelPreviewGrades, setExcelPreviewGrades] = useState<GradeImportRow[]>([]);
  const [excelFileName, setExcelFileName] = useState('');
  const [excelStats, setExcelStats] = useState<{ total: number; valid: number; errors: number } | null>(null);
  const [excelImportFeedback, setExcelImportFeedback] = useState<{ success: boolean; msg: string } | null>(null);

  // Supabase test state
  const [supabaseTestStatus, setSupabaseTestStatus] = useState<{ testing: boolean; result?: string; success?: boolean }>({
    testing: false,
  });
  const [customSupabaseUrl, setCustomSupabaseUrl] = useState(() => localStorage.getItem('teaching_supabase_url') || '');
  const [customSupabaseKey, setCustomSupabaseKey] = useState(() => localStorage.getItem('teaching_supabase_key') || '');
  const [supabaseSaveMsg, setSupabaseSaveMsg] = useState('');

  // Handle Login
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    const emp = employees.find((u) => u.email.toLowerCase() === authEmail.toLowerCase());
    if (!emp) {
      setAuthError('Usuário não encontrado na base de funcionárias/administração.');
      return;
    }

    if (emp.password_hash !== authPassword) {
      setAuthError('Senha incorreta.');
      return;
    }

    setCurrentUser(emp);
  };

  const handleAdminLogout = () => {
    setCurrentUser(null);
  };

  // Reload local state from service
  const refreshLocalState = () => {
    setStudents(dataService.getStudents());
    setCourses(dataService.getCourses());
    setClasses(dataService.getClasses());
    setSubjects(dataService.getSubjects());
    setAssessments(dataService.getAssessments());
    setGrades(dataService.getGrades());
    setAnnouncements(dataService.getAnnouncements());
    setEmployees(dataService.getEmployees());
    setAuditLogs(dataService.getAuditLogs());
    setSettings(dataService.getSettings());
    if (onRefreshData) onRefreshData();
  };

  // -------------------------------------------------------------
  // STUDENT MANAGEMENT HANDLERS
  // -------------------------------------------------------------
  const handleOpenNewStudent = () => {
    setEditingStudent({
      id: '',
      full_name: '',
      birth_date: '2005-01-01',
      rg: '',
      cpf: '',
      phone: '(16) ',
      whatsapp: '(16) ',
      email: '',
      address: 'São Carlos - SP',
      course_id: courses[0]?.id || '',
      class_id: classes[0]?.id || '',
      enrollment_code: '',
      enrollment_date: new Date().toISOString().split('T')[0],
      status: 'Ativo',
      password_initialized: false,
      created_at: new Date().toISOString(),
    });
    setStudentFormError('');
    setIsStudentModalOpen(true);
  };

  const handleOpenEditStudent = (s: Student) => {
    setEditingStudent({ ...s });
    setStudentFormError('');
    setIsStudentModalOpen(true);
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;
    setStudentFormError('');

    const clean = cleanDigits(editingStudent.cpf);
    if (!validateCPF(clean)) {
      setStudentFormError('CPF inválido. Certifique-se de que os 11 dígitos estão corretos.');
      return;
    }

    const res = dataService.saveStudent(editingStudent, currentUser?.email || 'admin@teaching.com.br');
    if (!res.success) {
      setStudentFormError(res.error || 'Erro ao salvar aluno.');
      return;
    }

    setIsStudentModalOpen(false);
    setEditingStudent(null);
    refreshLocalState();
  };

  const handleDeleteStudent = (studentId: string) => {
    if (window.confirm('Confirma a exclusão deste aluno e de todas as suas notas associadas?')) {
      dataService.deleteStudent(studentId, currentUser?.email || 'admin@teaching.com.br');
      refreshLocalState();
    }
  };

  // Filter students
  const filteredStudents = students.filter((s) => {
    const cleanSearch = studentSearch.toLowerCase();
    const matchSearch =
      s.full_name.toLowerCase().includes(cleanSearch) ||
      s.cpf.includes(studentSearch) ||
      cleanDigits(s.cpf).includes(cleanDigits(studentSearch)) ||
      s.enrollment_code.toLowerCase().includes(cleanSearch);

    const matchClass = !studentClassFilter || s.class_id === studentClassFilter;
    const matchStatus = !studentStatusFilter || s.status === studentStatusFilter;

    return matchSearch && matchClass && matchStatus;
  });

  // -------------------------------------------------------------
  // COURSE MANAGEMENT HANDLERS
  // -------------------------------------------------------------
  const handleOpenNewCourse = () => {
    setEditingCourse({
      id: '',
      name: '',
      description: '',
      age_group: 'Todas as idades',
      modality: 'Presencial',
      level: 'Iniciante ao Avançado',
      duration: '12 meses',
      image_url: '/src/assets/images/interactive_learning_room_1793382649733.jpg',
      additional_info: '',
      highlights: ['Aprenda sem medo de falar', 'Turmas reduzidas'],
      is_featured: false,
      created_at: new Date().toISOString(),
    });
    setIsCourseModalOpen(true);
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourse) return;

    dataService.saveCourse(editingCourse, currentUser?.email || 'admin@teaching.com.br');
    setIsCourseModalOpen(false);
    setEditingCourse(null);
    refreshLocalState();
  };

  const handleDeleteCourse = (courseId: string) => {
    if (window.confirm('Deseja excluir este curso da escola?')) {
      dataService.deleteCourse(courseId, currentUser?.email || 'admin@teaching.com.br');
      refreshLocalState();
    }
  };

  // -------------------------------------------------------------
  // CLASS & SUBJECT HANDLERS
  // -------------------------------------------------------------
  const handleOpenNewClass = () => {
    setEditingClass({
      id: '',
      code: `TC-${courses[0]?.name.slice(0, 3).toUpperCase()}-01`,
      course_id: courses[0]?.id || '',
      name: 'Nova Turma',
      schedule: 'Segundas e Quartas • 19h às 20h30',
      room: 'Sala Oxford',
      teacher: 'Teacher Mariana Salles',
      max_students: 10,
      period: 'Noite',
      created_at: new Date().toISOString(),
    });
    setIsClassModalOpen(true);
  };

  const handleSaveClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClass) return;

    dataService.saveClass(editingClass, currentUser?.email || 'admin@teaching.com.br');
    setIsClassModalOpen(false);
    setEditingClass(null);
    refreshLocalState();
  };

  const handleDeleteClass = (id: string) => {
    if (window.confirm('Deseja excluir esta turma?')) {
      dataService.deleteClass(id, currentUser?.email || 'admin@teaching.com.br');
      refreshLocalState();
    }
  };

  // -------------------------------------------------------------
  // GRADE LAUNCHING HANDLERS
  // -------------------------------------------------------------
  const classStudents = students.filter((s) => s.class_id === selectedGradeClassId);
  const classAssessments = assessments.filter((a) => a.class_id === selectedGradeClassId);

  const handleLoadClassGrades = (assessmentId: string) => {
    setSelectedGradeAssessmentId(assessmentId);
    const existing = grades.filter((g) => g.assessment_id === assessmentId);
    const scoresMap: Record<string, { score: number; comments: string }> = {};

    classStudents.forEach((st) => {
      const g = existing.find((item) => item.student_id === st.id);
      scoresMap[st.id] = {
        score: g ? g.score : 0,
        comments: g ? g.comments || '' : '',
      };
    });

    setGradeInputScores(scoresMap);
  };

  const handleSaveAllGrades = () => {
    if (!selectedGradeAssessmentId) {
      alert('Selecione uma avaliação primeiro.');
      return;
    }

    const userEmail = currentUser?.email || 'admin@teaching.com.br';
    classStudents.forEach((st) => {
      const data = gradeInputScores[st.id];
      if (data !== undefined) {
        dataService.saveGrade(
          selectedGradeAssessmentId,
          st.id,
          Number(data.score),
          data.comments || '',
          userEmail
        );
      }
    });

    refreshLocalState();
    setGradeSaveFeedback('Notas salvas com sucesso! O Portal do Aluno foi atualizado em tempo real.');
    setTimeout(() => setGradeSaveFeedback(''), 4000);
  };

  // -------------------------------------------------------------
  // EXCEL IMPORT & EXPORT HANDLERS
  // -------------------------------------------------------------
  const handleExcelFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setExcelFileName(file.name);
    setExcelImportFeedback(null);

    if (excelImportType === 'students') {
      const result = await excelService.parseStudentFile(file);
      setExcelPreviewStudents(result.rows);
      setExcelStats({ total: result.totalRows, valid: result.validCount, errors: result.errorCount });
    } else {
      const result = await excelService.parseGradeFile(file);
      setExcelPreviewGrades(result.rows);
      setExcelStats({ total: result.totalRows, valid: result.validCount, errors: result.errorCount });
    }
  };

  const handleConfirmExcelImport = () => {
    const userEmail = currentUser?.email || 'admin@teaching.com.br';

    if (excelImportType === 'students') {
      const res = excelService.commitStudentImport(excelPreviewStudents, excelFileName, userEmail);
      setExcelImportFeedback({
        success: res.successCount > 0,
        msg: `${res.successCount} alunos importados com sucesso! ${res.errorCount} erros/ignorados.`,
      });
      setExcelPreviewStudents([]);
    } else {
      const res = excelService.commitGradeImport(excelPreviewGrades, excelFileName, userEmail);
      setExcelImportFeedback({
        success: res.successCount > 0,
        msg: `${res.successCount} notas registradas com sucesso! ${res.errorCount} erros/ignorados.`,
      });
      setExcelPreviewGrades([]);
    }

    setExcelStats(null);
    refreshLocalState();
  };

  // -------------------------------------------------------------
  // SUPABASE CONFIG & TEST
  // -------------------------------------------------------------
  const handleTestSupabase = async () => {
    setSupabaseTestStatus({ testing: true });
    const res = await dataService.testSupabaseConnection();
    setSupabaseTestStatus({ testing: false, success: res.success, result: res.message });
  };

  const handleSaveCustomSupabaseKeys = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('teaching_supabase_url', customSupabaseUrl.trim());
    localStorage.setItem('teaching_supabase_key', customSupabaseKey.trim());
    setSupabaseSaveMsg('Configurações salvas localmente! Teste a conexão a seguir.');
    setTimeout(() => setSupabaseSaveMsg(''), 4000);
  };

  // -------------------------------------------------------------
  // RENDER LOGIN IF NOT AUTHENTICATED
  // -------------------------------------------------------------
  if (!currentUser) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
        <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-[#0b1d3a] text-white p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-orange-400">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-white">
                  Painel Administrativo Teaching
                </h3>
                <span className="text-xs text-slate-400">Acesso Restrito da Secretaria & Gestão</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            <div className="text-xs text-slate-600 leading-relaxed">
              Ambiente protegido para gerenciamento de alunos, turmas, notas, relatórios e sincronização com Supabase.
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  E-mail institucional
                </label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="admin@teaching.com.br"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Senha de acesso
                </label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>Entrar no Painel</span>
              </button>
            </form>

            {/* Quick Demo Access buttons */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <span className="text-[11px] font-bold text-slate-500 block">
                Selecione um perfil para testar:
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setAuthEmail('admin@teaching.com.br');
                    setAuthPassword('admin123');
                  }}
                  className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-left hover:border-orange-500 transition-colors"
                >
                  <strong className="block text-slate-900 text-xs">Administradora</strong>
                  <span className="text-[10px] text-slate-500">Controle Total</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthEmail('secretaria@teaching.com.br');
                    setAuthPassword('teaching123');
                  }}
                  className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-left hover:border-orange-500 transition-colors"
                >
                  <strong className="block text-slate-900 text-xs">Funcionária</strong>
                  <span className="text-[10px] text-slate-500">Secretaria & Notas</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER AUTHENTICATED ADMIN PANEL
  // -------------------------------------------------------------
  const isAdmin = currentUser.role === 'Administradora';

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-fade-in">
      <div className="bg-slate-100 rounded-3xl w-full max-w-7xl h-[95vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Top Navbar */}
        <div className="bg-[#0b1d3a] text-white px-6 py-3.5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0f2c59] to-[#ea580c] text-white flex items-center justify-center font-bold text-base shadow-sm border border-orange-500/30">
              T
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-base text-white">
                  Teaching Escola de Inglês
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-blue-950/80 text-orange-400 font-bold border border-blue-800">
                  {currentUser.role}
                </span>
              </div>
              <div className="text-[11px] text-slate-400">
                Sede São Carlos • Av. Dr. Carlos Botelho, 2490
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <div className="text-xs font-semibold text-white">{currentUser.full_name}</div>
              <div className="text-[10px] text-slate-400">{currentUser.email}</div>
            </div>

            <button
              onClick={handleAdminLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-orange-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sair</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
              aria-label="Fechar Painel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Panel Container (Sidebar + Content) */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Navigation Sidebar */}
          <aside className="w-64 bg-slate-900 text-slate-300 border-r border-slate-800 flex flex-col justify-between shrink-0 hidden md:flex">
            <div className="p-4 space-y-1">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'dashboard' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold shadow-sm' : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Dashboard & Métricas</span>
              </button>

              <button
                onClick={() => setActiveTab('students')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'students' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold shadow-sm' : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Alunos & Matrículas</span>
              </button>

              <button
                onClick={() => setActiveTab('courses')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'courses' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold shadow-sm' : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Cursos & Modalidades</span>
              </button>

              <button
                onClick={() => setActiveTab('classes_subjects')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'classes_subjects' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold shadow-sm' : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Turmas & Disciplinas</span>
              </button>

              <button
                onClick={() => setActiveTab('grades')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'grades' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold shadow-sm' : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Lançamento de Notas</span>
              </button>

              <button
                onClick={() => setActiveTab('excel')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'excel' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold shadow-sm' : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Importar / Exportar Excel</span>
              </button>

              <button
                onClick={() => setActiveTab('announcements')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'announcements' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold shadow-sm' : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span>Comunicados da Escola</span>
              </button>

              {isAdmin && (
                <>
                  <div className="pt-3 pb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Administração
                  </div>

                  <button
                    onClick={() => setActiveTab('employees')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'employees' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold shadow-sm' : 'hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Shield className="w-4 h-4" />
                    <span>Equipe & Funcionárias</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('audit')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'audit' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold shadow-sm' : 'hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Auditoria & Histórico</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('supabase_settings')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === 'supabase_settings' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold shadow-sm' : 'hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Database className="w-4 h-4 text-emerald-400" />
                    <span>Supabase & Banco de Dados</span>
                  </button>
                </>
              )}
            </div>

            <div className="p-4 border-t border-slate-800 text-[11px] text-slate-500">
              Teaching Academic System • 2026 <br />
              <span className="text-slate-400">São Carlos - SP</span>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            {/* TAB 1: DASHBOARD */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-slate-900">
                    Painel Geral da Teaching
                  </h3>
                  <p className="text-xs text-slate-500">
                    Visão consolidada das turmas, alunos e atividade acadêmica recente.
                  </p>
                </div>

                {/* KPI Metrics Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
                    <span className="text-xs font-bold text-slate-400 uppercase">Alunos Matriculados</span>
                    <div className="text-3xl font-display font-black text-slate-900 tabular-nums">
                      {students.length}
                    </div>
                    <span className="text-[11px] text-emerald-600 font-semibold block">
                      {students.filter((s) => s.status === 'Ativo').length} ativos no período
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
                    <span className="text-xs font-bold text-slate-400 uppercase">Turmas em Andamento</span>
                    <div className="text-3xl font-display font-black text-slate-900 tabular-nums">
                      {classes.length}
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium block">
                      Presencial São Carlos & Online
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
                    <span className="text-xs font-bold text-slate-400 uppercase">Cursos Disponíveis</span>
                    <div className="text-3xl font-display font-black text-slate-900 tabular-nums">
                      {courses.length}
                    </div>
                    <span className="text-[11px] text-orange-600 font-semibold block">
                      Incluindo Cambridge Prep
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
                    <span className="text-xs font-bold text-slate-400 uppercase">Notas Lançadas</span>
                    <div className="text-3xl font-display font-black text-slate-900 tabular-nums">
                      {grades.length}
                    </div>
                    <span className="text-[11px] text-emerald-600 font-semibold block">
                      Sincronizadas no Portal
                    </span>
                  </div>
                </div>

                {/* Quick Shortcuts */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-[#0f2c59] text-white space-y-3 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-bold text-base text-white">Cadastrar Novo Aluno</h4>
                      <p className="text-xs text-blue-100 mt-1">
                        Cadastre com validação de CPF e prevenção de duplicidades.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveTab('students');
                        handleOpenNewStudent();
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white rounded-xl text-xs font-bold self-start transition-all cursor-pointer shadow-md"
                    >
                      Novo Cadastro
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-900">Lançar Notas da Turma</h4>
                      <p className="text-xs text-slate-500 mt-1">
                        Selecione a turma e lance as notas das provas de Speaking ou Cambridge.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('grades')}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-950 text-white rounded-xl text-xs font-bold self-start transition-colors cursor-pointer"
                    >
                      Ir para Notas
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-900">Importação em Massa</h4>
                      <p className="text-xs text-slate-500 mt-1">
                        Suba planilhas XLSX de turmas ou notas com validação completa.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('excel')}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold self-start transition-colors cursor-pointer"
                    >
                      Módulo Excel
                    </button>
                  </div>
                </div>

                {/* Recent Activity Audit Snapshot */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-bold text-base text-slate-900">
                      Últimas Operações Registradas
                    </h4>
                    <span className="text-xs text-slate-400">Histórico de auditoria</span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {auditLogs.slice(0, 5).map((log) => (
                      <div key={log.id} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                        <div className="space-y-0.5">
                          <strong className="text-slate-900">{log.action}:</strong>{' '}
                          <span className="text-slate-600">{log.details}</span>
                        </div>
                        <div className="text-right text-[11px] text-slate-400 shrink-0">
                          <div>{log.user_name}</div>
                          <div>{formatDateBR(log.created_at.slice(0, 10))}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: STUDENTS */}
            {activeTab === 'students' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display font-extrabold text-2xl text-slate-900">
                      Cadastro de Alunos
                    </h3>
                    <p className="text-xs text-slate-500">
                      Gerencie a lista completa de estudantes, turmas e documentos.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => excelService.exportStudents(students, classes, courses)}
                      className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Exportar XLSX</span>
                    </button>

                    <button
                      onClick={handleOpenNewStudent}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Novo Aluno</span>
                    </button>
                  </div>
                </div>

                {/* Filter bar */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Buscar por nome, CPF ou matrícula..."
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <select
                    value={studentClassFilter}
                    onChange={(e) => setStudentClassFilter(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-orange-500 cursor-pointer"
                  >
                    <option value="">Todas as turmas</option>
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.code})
                      </option>
                    ))}
                  </select>

                  <select
                    value={studentStatusFilter}
                    onChange={(e) => setStudentStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-orange-500 cursor-pointer"
                  >
                    <option value="">Todos os status</option>
                    <option value="Ativo">Ativo</option>
                    <option value="Trancado">Trancado</option>
                    <option value="Concluído">Concluído</option>
                  </select>
                </div>

                {/* Students Table */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                          <th className="py-3 px-4 font-semibold">Aluno / Matrícula</th>
                          <th className="py-3 px-4 font-semibold">CPF & RG</th>
                          <th className="py-3 px-4 font-semibold">Turma & Curso</th>
                          <th className="py-3 px-4 font-semibold">Contato</th>
                          <th className="py-3 px-4 font-semibold">Situação</th>
                          <th className="py-3 px-4 font-semibold text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredStudents.map((s) => {
                          const cls = classes.find((c) => c.id === s.class_id);
                          const crs = courses.find((c) => c.id === s.course_id);

                          return (
                            <tr key={s.id} className="hover:bg-slate-50">
                              <td className="py-3 px-4">
                                <div className="font-bold text-slate-900">{s.full_name}</div>
                                <div className="text-[11px] text-slate-400 font-mono">{s.enrollment_code}</div>
                              </td>
                              <td className="py-3 px-4 text-slate-700">
                                <div>{s.cpf}</div>
                                <div className="text-[10px] text-slate-400">RG: {s.rg}</div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="font-semibold text-slate-800">{cls?.name || 'Sem turma'}</div>
                                <div className="text-[11px] text-slate-500">{crs?.name}</div>
                              </td>
                              <td className="py-3 px-4 text-slate-600">
                                <div>{s.whatsapp}</div>
                                <div className="text-[10px] text-slate-400">{s.email}</div>
                              </td>
                              <td className="py-3 px-4">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    s.status === 'Ativo'
                                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {s.status}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => handleOpenEditStudent(s)}
                                    className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
                                    title="Editar Aluno"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>
                                  {isAdmin && (
                                    <button
                                      onClick={() => handleDeleteStudent(s.id)}
                                      className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg cursor-pointer"
                                      title="Excluir Aluno"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}

                        {filteredStudents.length === 0 && (
                          <tr>
                            <td colSpan={6} className="py-8 text-center text-slate-400 italic">
                              Nenhum aluno encontrado para os filtros selecionados.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: COURSES */}
            {activeTab === 'courses' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-extrabold text-2xl text-slate-900">
                      Cursos e Modalidades
                    </h3>
                    <p className="text-xs text-slate-500">
                      Cadastre e edite os cursos exibidos no site e disponíveis para matrícula.
                    </p>
                  </div>

                  <button
                    onClick={handleOpenNewCourse}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Novo Curso</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {courses.map((course) => (
                    <div
                      key={course.id}
                      className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-orange-700 bg-orange-50 border border-orange-200/60 px-2 py-0.5 rounded">
                            {course.modality} • {course.age_group}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => {
                                setEditingCourse({ ...course });
                                setIsCourseModalOpen(true);
                              }}
                              className="p-1 text-slate-400 hover:text-slate-800"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            {isAdmin && (
                              <button
                                onClick={() => handleDeleteCourse(course.id)}
                                className="p-1 text-red-500 hover:text-red-700 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <h4 className="font-display font-bold text-lg text-slate-900">
                          {course.name || course.age_group}
                        </h4>

                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {course.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span>Nível: <strong className="text-slate-800">{course.level || 'Todos os níveis'}</strong></span>
                        <span>Duração: <strong className="text-slate-800">{course.duration}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: CLASSES & SUBJECTS */}
            {activeTab === 'classes_subjects' && (
              <div className="space-y-8">
                {/* Turmas */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-xl text-slate-900">Turmas Ativas</h3>
                      <p className="text-xs text-slate-500">Horários, professores e salas na unidade São Carlos.</p>
                    </div>

                    <button
                      onClick={handleOpenNewClass}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Nova Turma</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {classes.map((cls) => {
                      const enrolledCount = students.filter((s) => s.class_id === cls.id).length;
                      return (
                        <div key={cls.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-blue-900 bg-blue-50 border border-blue-200/60 px-2 py-0.5 rounded">
                              {cls.code}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => {
                                  setEditingClass({ ...cls });
                                  setIsClassModalOpen(true);
                                }}
                                className="p-1 text-slate-400 hover:text-slate-800"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteClass(cls.id)}
                                className="p-1 text-red-500 hover:text-red-700 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <h4 className="font-display font-bold text-base text-slate-900">{cls.name}</h4>
                          <div className="text-xs text-slate-600 space-y-1">
                            <div><strong>Horário:</strong> {cls.schedule}</div>
                            <div><strong>Local:</strong> {cls.room}</div>
                            <div><strong>Professor:</strong> {cls.teacher}</div>
                          </div>

                          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                            <span>Ocupação</span>
                            <span className="font-bold text-slate-800">
                              {enrolledCount} / {cls.max_students} alunos
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Disciplinas */}
                <div className="space-y-4 pt-6 border-t border-slate-200">
                  <div>
                    <h3 className="font-display font-bold text-xl text-slate-900">Disciplinas Cadastradas</h3>
                    <p className="text-xs text-slate-500">Competências orais, escritas e módulos preparatórios.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {subjects.map((sub) => (
                      <div key={sub.id} className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold text-slate-500">{sub.code}</span>
                          <span className="text-[10px] text-slate-400">{sub.workload_hours}h</span>
                        </div>
                        <h4 className="font-display font-bold text-sm text-slate-900">{sub.name}</h4>
                        <p className="text-xs text-slate-600 line-clamp-2">{sub.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: GRADE LAUNCHING */}
            {activeTab === 'grades' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display font-extrabold text-2xl text-slate-900">
                      Lançamento de Notas
                    </h3>
                    <p className="text-xs text-slate-500">
                      Atribua notas por avaliação individual ou simulado Cambridge. O Portal do Aluno atualiza na hora.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => excelService.exportGradesMatrix(selectedGradeClassId)}
                      className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 shadow-sm"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Exportar Notas XLSX</span>
                    </button>

                    <button
                      onClick={() => {
                        setEditingAssessment({
                          id: '',
                          subject_id: subjects[0]?.id || '',
                          class_id: selectedGradeClassId,
                          name: 'Nova Prova / Simulado',
                          date: new Date().toISOString().split('T')[0],
                          max_score: 10,
                          weight: 1,
                          notes: '',
                          created_by: currentUser.full_name,
                          created_at: new Date().toISOString(),
                        });
                        setIsAssessmentModalOpen(true);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Cadastrar Avaliação</span>
                    </button>
                  </div>
                </div>

                {gradeSaveFeedback && (
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{gradeSaveFeedback}</span>
                  </div>
                )}

                {/* Selectors for Turma and Avaliação */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      1. Selecione a Turma
                    </label>
                    <select
                      value={selectedGradeClassId}
                      onChange={(e) => {
                        setSelectedGradeClassId(e.target.value);
                        setSelectedGradeAssessmentId('');
                      }}
                      className="w-full px-3 py-2.5 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-orange-500 cursor-pointer"
                    >
                      {classes.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.code}) • {c.teacher}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      2. Selecione a Avaliação / Simulado
                    </label>
                    <select
                      value={selectedGradeAssessmentId}
                      onChange={(e) => handleLoadClassGrades(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-orange-500 cursor-pointer"
                    >
                      <option value="">Selecione uma avaliação...</option>
                      {classAssessments.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name} (Data: {formatDateBR(a.date)} • Peso: {a.weight}x)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Grade Input Grid for Class */}
                {selectedGradeAssessmentId ? (
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-display font-bold text-lg text-slate-900">
                          Alunos da Turma ({classStudents.length})
                        </h4>
                        <p className="text-xs text-slate-500">
                          Digite a nota de 0 a 10 e observações para cada estudante.
                        </p>
                      </div>

                      <button
                        onClick={handleSaveAllGrades}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] text-white text-xs font-bold flex items-center gap-2 shadow-md cursor-pointer"
                      >
                        <Save className="w-4 h-4" />
                        <span>Salvar Todas as Notas</span>
                      </button>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {classStudents.map((st) => {
                        const current = gradeInputScores[st.id] || { score: 0, comments: '' };
                        return (
                          <div key={st.id} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                            <div className="sm:col-span-5">
                              <span className="font-bold text-slate-900 block text-xs">{st.full_name}</span>
                              <span className="text-[11px] text-slate-400">CPF: {st.cpf} • Matrícula: {st.enrollment_code}</span>
                            </div>

                            <div className="sm:col-span-3 flex items-center gap-2">
                              <label className="text-xs font-semibold text-slate-600">Nota:</label>
                              <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="10"
                                value={current.score}
                                onChange={(e) => {
                                  const val = parseFloat(e.target.value) || 0;
                                  setGradeInputScores({
                                    ...gradeInputScores,
                                    [st.id]: { ...current, score: val },
                                  });
                                }}
                                className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-200 font-mono text-center text-sm font-bold focus:outline-none focus:border-orange-500"
                              />
                              <span className="text-xs text-slate-400">/ 10</span>
                            </div>

                            <div className="sm:col-span-4">
                              <input
                                type="text"
                                placeholder="Comentário sobre a desenvoltura..."
                                value={current.comments}
                                onChange={(e) => {
                                  setGradeInputScores({
                                    ...gradeInputScores,
                                    [st.id]: { ...current, comments: e.target.value },
                                  });
                                }}
                                className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                              />
                            </div>
                          </div>
                        );
                      })}

                      {classStudents.length === 0 && (
                        <div className="py-8 text-center text-slate-400 italic">
                          Nenhum aluno matriculado nesta turma ainda.
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs">
                    Selecione uma avaliação acima para carregar a lista de alunos e lançar notas.
                  </div>
                )}
              </div>
            )}

            {/* TAB 6: EXCEL MODULE */}
            {activeTab === 'excel' && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-slate-900">
                    Importação e Exportação Excel (XLSX)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Importação em massa com validação algorítmica de CPF, checagem de duplicidade e geração de modelos oficiais.
                  </p>
                </div>

                {/* Templates & Export Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                    <h4 className="font-display font-bold text-base text-slate-900">1. Modelos Oficiais para Preenchimento</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Baixe a planilha modelo padronizada da Teaching antes de importar novos cadastros ou notas.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        onClick={() => excelService.downloadStudentTemplate()}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-950 flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Modelo Alunos (XLSX)</span>
                      </button>

                      <button
                        onClick={() => excelService.downloadGradeTemplate()}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 text-white text-xs font-bold hover:from-orange-500 hover:to-red-500 flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Modelo Notas (XLSX)</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                    <h4 className="font-display font-bold text-base text-slate-900">2. Relatórios Acadêmicos</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Exporte relatórios consolidados com todos os dados da instituição em formato XLSX real.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        onClick={() => excelService.exportAcademicReport(students, courses, classes, subjects)}
                        className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-bold hover:bg-slate-50 flex items-center gap-1.5 shadow-sm cursor-pointer"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Boletim Geral Completo</span>
                      </button>
                      <button
                        onClick={() => excelService.exportStudents(students, classes, courses)}
                        className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-bold hover:bg-slate-50 flex items-center gap-1.5 shadow-sm cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Lista Alunos</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Import Box */}
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-display font-bold text-lg text-slate-900">
                        Carregar Planilha XLSX / XLS
                      </h4>
                      <p className="text-xs text-slate-500">
                        Selecione se deseja importar novos alunos ou notas de avaliações.
                      </p>
                    </div>

                    <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl text-xs font-semibold">
                      <button
                        onClick={() => {
                          setExcelImportType('students');
                          setExcelPreviewStudents([]);
                          setExcelPreviewGrades([]);
                          setExcelStats(null);
                        }}
                        className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                          excelImportType === 'students' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        Importar Alunos
                      </button>
                      <button
                        onClick={() => {
                          setExcelImportType('grades');
                          setExcelPreviewStudents([]);
                          setExcelPreviewGrades([]);
                          setExcelStats(null);
                        }}
                        className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                          excelImportType === 'grades' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        Importar Notas
                      </button>
                    </div>
                  </div>

                  {/* File selector input */}
                  <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center hover:border-orange-500 transition-colors">
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <span className="text-xs font-bold text-slate-700 block">
                      Clique para selecionar o arquivo .xlsx ou .xls
                    </span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      Processamento 100% no navegador com validação de consistência
                    </span>
                    <input
                      type="file"
                      accept=".xlsx, .xls"
                      onChange={handleExcelFileUpload}
                      className="mt-4 text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#0f2c59] file:text-white hover:file:bg-orange-600 cursor-pointer"
                    />
                  </div>

                  {/* Feedback message */}
                  {excelImportFeedback && (
                    <div
                      className={`p-4 rounded-xl text-xs flex items-center gap-2 ${
                        excelImportFeedback.success
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-red-50 text-red-800 border border-red-200'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{excelImportFeedback.msg}</span>
                    </div>
                  )}

                  {/* Preview Table & Validation breakdown */}
                  {excelStats && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-xs font-semibold">
                          <span className="text-slate-700">Total: {excelStats.total}</span>
                          <span className="text-emerald-700 font-bold">Válidos: {excelStats.valid}</span>
                          {excelStats.errors > 0 && (
                            <span className="text-red-600 font-bold">Inconsistências: {excelStats.errors}</span>
                          )}
                        </div>

                        <button
                          onClick={handleConfirmExcelImport}
                          disabled={excelStats.valid === 0}
                          className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                          <span>Confirmar Importação de {excelStats.valid} Registros</span>
                        </button>
                      </div>

                      {/* Preview Table */}
                      <div className="overflow-x-auto max-h-72 border border-slate-200 rounded-xl">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead className="bg-slate-50 text-slate-500 sticky top-0">
                            <tr>
                              <th className="py-2 px-3">Status</th>
                              <th className="py-2 px-3">Nome / CPF</th>
                              <th className="py-2 px-3">Curso / Turma</th>
                              <th className="py-2 px-3">Inconsistências Identificadas</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {excelImportType === 'students' &&
                              excelPreviewStudents.map((row, idx) => (
                                <tr key={idx} className={row.isValid ? 'bg-white' : 'bg-red-50/50'}>
                                  <td className="py-2 px-3">
                                    {row.isValid ? (
                                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                        Válido
                                      </span>
                                    ) : (
                                      <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 font-bold text-[10px]">
                                        Erro
                                      </span>
                                    )}
                                  </td>
                                  <td className="py-2 px-3">
                                    <div className="font-bold text-slate-900">{row.nomeCompleto}</div>
                                    <div className="text-[10px] text-slate-500">{row.cpf}</div>
                                  </td>
                                  <td className="py-2 px-3 text-slate-700">
                                    <div>{row.curso}</div>
                                    <div className="text-[10px] text-slate-500">{row.turma}</div>
                                  </td>
                                  <td className="py-2 px-3 text-red-600 text-[11px]">
                                    {row.errors.join('; ') || 'Nenhum erro.'}
                                  </td>
                                </tr>
                              ))}

                            {excelImportType === 'grades' &&
                              excelPreviewGrades.map((row, idx) => (
                                <tr key={idx} className={row.isValid ? 'bg-white' : 'bg-red-50/50'}>
                                  <td className="py-2 px-3">
                                    {row.isValid ? (
                                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                        Válido
                                      </span>
                                    ) : (
                                      <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 font-bold text-[10px]">
                                        Erro
                                      </span>
                                    )}
                                  </td>
                                  <td className="py-2 px-3">
                                    <div className="font-bold text-slate-900">{row.nome}</div>
                                    <div className="text-[10px] text-slate-500">{row.cpf}</div>
                                  </td>
                                  <td className="py-2 px-3 text-slate-700">
                                    <div>Nota: <strong className="font-mono">{row.nota}</strong></div>
                                    <div className="text-[10px] text-slate-500">{row.avaliacao}</div>
                                  </td>
                                  <td className="py-2 px-3 text-red-600 text-[11px]">
                                    {row.errors.join('; ') || 'Nenhum erro.'}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 7: ANNOUNCEMENTS */}
            {activeTab === 'announcements' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-extrabold text-2xl text-slate-900">
                      Comunicados da Escola
                    </h3>
                    <p className="text-xs text-slate-500">
                      Avisos de simulados Cambridge, workshops culturais e recessos acadêmicos.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {announcements.map((ann) => (
                    <div key={ann.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-orange-700 bg-orange-50 border border-orange-200/60 px-2 py-0.5 rounded">
                          {ann.category}
                        </span>
                        <span className="text-xs text-slate-400">{formatDateBR(ann.created_at.slice(0, 10))}</span>
                      </div>
                      <h4 className="font-display font-bold text-base text-slate-900">{ann.title}</h4>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{ann.content}</p>
                      <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                        Autor: <strong className="text-slate-700">{ann.author_name}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 8: EMPLOYEES */}
            {activeTab === 'employees' && isAdmin && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-slate-900">
                    Equipe e Funcionárias
                  </h3>
                  <p className="text-xs text-slate-500">
                    Controle de permissões e acessos das colaboradoras da Teaching.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {employees.map((emp) => (
                    <div key={emp.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md">
                          {emp.role}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-600">{emp.status}</span>
                      </div>
                      <h4 className="font-display font-bold text-base text-slate-900">{emp.full_name}</h4>
                      <div className="text-xs text-slate-600 space-y-1">
                        <div><strong>E-mail:</strong> {emp.email}</div>
                        <div><strong>Telefone:</strong> {emp.phone}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 9: AUDIT LOGS */}
            {activeTab === 'audit' && isAdmin && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-slate-900">
                    Trilha de Auditoria & LGPD
                  </h3>
                  <p className="text-xs text-slate-500">
                    Registro imutável de todas as modificações em notas, cadastros e acessos.
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-4 font-semibold">Data / Hora</th>
                          <th className="py-2.5 px-4 font-semibold">Responsável</th>
                          <th className="py-2.5 px-4 font-semibold">Operação</th>
                          <th className="py-2.5 px-4 font-semibold">Detalhes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {auditLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-slate-50">
                            <td className="py-2.5 px-4 text-slate-500 whitespace-nowrap">
                              {new Date(log.created_at).toLocaleString('pt-BR')}
                            </td>
                            <td className="py-2.5 px-4 font-semibold text-slate-900">
                              {log.user_name}
                            </td>
                            <td className="py-2.5 px-4">
                              <span className="font-bold text-slate-800">{log.action}</span>
                            </td>
                            <td className="py-2.5 px-4 text-slate-600">{log.details}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 10: SUPABASE SETTINGS */}
            {activeTab === 'supabase_settings' && isAdmin && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-slate-900">
                    Integração Supabase & PostgreSQL
                  </h3>
                  <p className="text-xs text-slate-500">
                    Configure as credenciais e consulte o script SQL oficial para produção.
                  </p>
                </div>

                {/* Connection Box */}
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                        <Database className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-base text-slate-900">Status do Banco de Dados</h4>
                        <span className="text-xs text-slate-500">
                          Dual-Engine: Local Storage Cache Ativo + Conexão Supabase
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleTestSupabase}
                      disabled={supabaseTestStatus.testing}
                      className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${supabaseTestStatus.testing ? 'animate-spin' : ''}`} />
                      <span>{supabaseTestStatus.testing ? 'Verificando...' : 'Testar Conexão Supabase'}</span>
                    </button>
                  </div>

                  {supabaseTestStatus.result && (
                    <div
                      className={`p-3.5 rounded-xl text-xs flex items-center gap-2 ${
                        supabaseTestStatus.success
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-50 text-amber-900 border border-amber-200'
                      }`}
                    >
                      {supabaseTestStatus.success ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                      )}
                      <span>{supabaseTestStatus.result}</span>
                    </div>
                  )}

                  {/* Supabase credentials input form */}
                  <form onSubmit={handleSaveCustomSupabaseKeys} className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          VITE_SUPABASE_URL
                        </label>
                        <input
                          type="url"
                          value={customSupabaseUrl}
                          onChange={(e) => setCustomSupabaseUrl(e.target.value)}
                          placeholder="https://xyzcompany.supabase.co"
                          className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-orange-500 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          VITE_SUPABASE_ANON_KEY
                        </label>
                        <input
                          type="password"
                          value={customSupabaseKey}
                          onChange={(e) => setCustomSupabaseKey(e.target.value)}
                          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                          className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-orange-500 font-mono"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">
                        {supabaseSaveMsg || 'Você também pode injetar estas variáveis via arquivo .env.'}
                      </span>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-950 cursor-pointer"
                      >
                        Salvar Credenciais
                      </button>
                    </div>
                  </form>
                </div>

                {/* SQL Installation Instructions & Script Info */}
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-900">
                        Script SQL de Instalação (supabase-schema.sql)
                      </h4>
                      <p className="text-xs text-slate-500">
                        Contém as 12 tabelas: profiles, students, employees, courses, classes, subjects, assessments, grades, announcements, import_history, audit_logs e site_settings, com RLS e índices.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono space-y-2 max-h-56 overflow-y-auto">
                    <div className="text-emerald-400 font-bold">-- Arquivo: /supabase-schema.sql já gerado na raiz do projeto</div>
                    <div>CREATE EXTENSION IF NOT EXISTS "uuid-ossp";</div>
                    <div>CREATE TABLE public.profiles (...)</div>
                    <div>CREATE TABLE public.students (...)</div>
                    <div>CREATE TABLE public.grades (...)</div>
                    <div>ALTER TABLE public.grades ENABLE ROW LEVEL SECURITY;</div>
                    <div>-- Políticas RLS estritas de isolamento por aluno e permissão administrativa configuradas</div>
                  </div>

                  <div className="text-xs text-slate-600 leading-relaxed">
                    <strong>Como rodar no Supabase:</strong> Acesse seu painel em <em>supabase.com</em>, vá em <strong>SQL Editor</strong>, cole o conteúdo do arquivo <code>supabase-schema.sql</code> e execute <em>Run</em>.
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* STUDENT EDIT/CREATE MODAL */}
      {isStudentModalOpen && editingStudent && (
        <div className="fixed inset-0 z-60 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-2xl text-slate-900">
                {editingStudent.id ? 'Editar Cadastro de Aluno' : 'Nova Matrícula de Aluno'}
              </h3>
              <button
                onClick={() => setIsStudentModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {studentFormError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{studentFormError}</span>
              </div>
            )}

            <form onSubmit={handleSaveStudent} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nome Completo</label>
                  <input
                    type="text"
                    required
                    value={editingStudent.full_name}
                    onChange={(e) => setEditingStudent({ ...editingStudent, full_name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">CPF (11 dígitos válidos)</label>
                  <input
                    type="text"
                    required
                    value={editingStudent.cpf}
                    onChange={(e) => setEditingStudent({ ...editingStudent, cpf: formatCPF(e.target.value) })}
                    placeholder="000.000.000-00"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">RG</label>
                  <input
                    type="text"
                    required
                    value={editingStudent.rg}
                    onChange={(e) => setEditingStudent({ ...editingStudent, rg: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Data de Nascimento</label>
                  <input
                    type="date"
                    required
                    value={editingStudent.birth_date}
                    onChange={(e) => setEditingStudent({ ...editingStudent, birth_date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp</label>
                  <input
                    type="text"
                    required
                    value={editingStudent.whatsapp}
                    onChange={(e) => setEditingStudent({ ...editingStudent, whatsapp: formatPhone(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">E-mail</label>
                  <input
                    type="email"
                    required
                    value={editingStudent.email}
                    onChange={(e) => setEditingStudent({ ...editingStudent, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Situação</label>
                  <select
                    value={editingStudent.status}
                    onChange={(e) => setEditingStudent({ ...editingStudent, status: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  >
                    <option value="Ativo">Ativo</option>
                    <option value="Trancado">Trancado</option>
                    <option value="Concluído">Concluído</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Curso</label>
                  <select
                    value={editingStudent.course_id}
                    onChange={(e) => setEditingStudent({ ...editingStudent, course_id: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Turma</label>
                  <select
                    value={editingStudent.class_id}
                    onChange={(e) => setEditingStudent({ ...editingStudent, class_id: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  >
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Endereço Residencial</label>
                  <input
                    type="text"
                    required
                    value={editingStudent.address}
                    onChange={(e) => setEditingStudent({ ...editingStudent, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsStudentModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 rounded-xl cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] rounded-xl shadow-sm cursor-pointer"
                >
                  Salvar Cadastro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* COURSE CREATE/EDIT MODAL */}
      {isCourseModalOpen && editingCourse && (
        <div className="fixed inset-0 z-60 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-2xl text-slate-900">
                {editingCourse.id ? 'Editar Curso' : 'Cadastrar Novo Curso'}
              </h3>
              <button
                onClick={() => setIsCourseModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-900 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCourse} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nome do Curso</label>
                <input
                  type="text"
                  required
                  value={editingCourse.name}
                  onChange={(e) => setEditingCourse({ ...editingCourse, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Descrição</label>
                <textarea
                  required
                  rows={3}
                  value={editingCourse.description}
                  onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Faixa Etária</label>
                  <input
                    type="text"
                    value={editingCourse.age_group}
                    onChange={(e) => setEditingCourse({ ...editingCourse, age_group: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Modalidade</label>
                  <select
                    value={editingCourse.modality}
                    onChange={(e) => setEditingCourse({ ...editingCourse, modality: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  >
                    <option value="Presencial">Presencial</option>
                    <option value="Online">Online</option>
                    <option value="Híbrido">Híbrido</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCourseModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-xl cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] rounded-xl cursor-pointer"
                >
                  Salvar Curso
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ASSESSMENT CREATE MODAL */}
      {isAssessmentModalOpen && editingAssessment && (
        <div className="fixed inset-0 z-60 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-xl text-slate-900">Nova Avaliação</h3>
              <button onClick={() => setIsAssessmentModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                dataService.saveAssessment(editingAssessment);
                setIsAssessmentModalOpen(false);
                refreshLocalState();
              }}
              className="space-y-3"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nome da Avaliação</label>
                <input
                  type="text"
                  required
                  value={editingAssessment.name}
                  onChange={(e) => setEditingAssessment({ ...editingAssessment, name: e.target.value })}
                  placeholder="Ex: Cambridge Mock Speaking 1"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Disciplina</label>
                <select
                  value={editingAssessment.subject_id}
                  onChange={(e) => setEditingAssessment({ ...editingAssessment, subject_id: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Data</label>
                  <input
                    type="date"
                    required
                    value={editingAssessment.date}
                    onChange={(e) => setEditingAssessment({ ...editingAssessment, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Peso da Nota</label>
                  <input
                    type="number"
                    step="0.5"
                    min="1"
                    value={editingAssessment.weight}
                    onChange={(e) => setEditingAssessment({ ...editingAssessment, weight: parseFloat(e.target.value) || 1 })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAssessmentModalOpen(false)}
                  className="px-3.5 py-1.5 text-xs text-slate-600 bg-slate-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold text-white bg-slate-900 rounded-lg"
                >
                  Salvar Avaliação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
