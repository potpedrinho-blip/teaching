import React, { useState } from 'react';
import { Student, Grade, Assessment, Subject, SchoolClass, Course, Announcement } from '../types/database';
import { dataService } from '../services/dataService';
import { formatCPF, cleanDigits, formatDateBR } from '../utils/cpf';
import {
  GraduationCap,
  KeyRound,
  UserCheck,
  AlertCircle,
  CheckCircle2,
  Lock,
  LogOut,
  Calendar,
  Award,
  Bell,
  Clock,
  BookOpen,
  ArrowRight,
  RefreshCw,
  FileText,
  Mail,
  Phone,
  Check,
  X,
} from 'lucide-react';

interface StudentPortalProps {
  onClose: () => void;
}

export const StudentPortal: React.FC<StudentPortalProps> = ({ onClose }) => {
  // Portal states: 'login' | 'first_access' | 'recovery' | 'dashboard'
  const [viewMode, setViewMode] = useState<'login' | 'first_access' | 'recovery' | 'dashboard'>('login');

  // Login form state
  const [loginCpf, setLoginCpf] = useState('111.444.777-35');
  const [loginPassword, setLoginPassword] = useState('teaching123');
  const [loginError, setLoginError] = useState('');

  // First Access state
  const [faStep, setFaStep] = useState<1 | 2 | 3>(1); // 1: CPF verification, 2: Token verification, 3: Password creation
  const [faCpf, setFaCpf] = useState('');
  const [faStudent, setFaStudent] = useState<Student | null>(null);
  const [faCodeInput, setFaCodeInput] = useState('');
  const [faSimulatedCode, setFaSimulatedCode] = useState('');
  const [faNewPassword, setFaNewPassword] = useState('');
  const [faConfirmPassword, setFaConfirmPassword] = useState('');
  const [faError, setFaError] = useState('');
  const [faSuccess, setFaSuccess] = useState('');

  // Recovery state
  const [recoveryCpf, setRecoveryCpf] = useState('');
  const [recoveryMessage, setRecoveryMessage] = useState('');

  // Active logged in student
  const [student, setStudent] = useState<Student | null>(null);

  // Tab in dashboard: 'grades' | 'announcements' | 'profile'
  const [dashboardTab, setDashboardTab] = useState<'grades' | 'announcements' | 'profile'>('grades');

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const clean = cleanDigits(loginCpf);
    const found = dataService.getStudentByCPF(clean);

    if (!found) {
      setLoginError('Nenhum aluno encontrado com este CPF. Verifique os dígitos ou procure a secretaria.');
      return;
    }

    if (!found.password_initialized || !found.password_hash) {
      setLoginError('Você ainda não cadastrou sua senha pessoal. Clique em "Primeiro Acesso" abaixo.');
      return;
    }

    if (found.password_hash !== loginPassword) {
      setLoginError('Senha incorreta. Tente novamente ou use a recuperação de senha.');
      return;
    }

    setStudent(found);
    setViewMode('dashboard');
  };

  // Handle First Access Step 1: Check CPF
  const handleFaCheckCPF = (e: React.FormEvent) => {
    e.preventDefault();
    setFaError('');

    const clean = cleanDigits(faCpf);
    const found = dataService.getStudentByCPF(clean);

    if (!found) {
      setFaError('CPF não localizado no cadastro escolar da Teaching. Entre em contato com a secretaria.');
      return;
    }

    // Generate simulated 6-digit verification code
    const generatedCode = String(Math.floor(100000 + Math.random() * 900000));
    setFaSimulatedCode(generatedCode);
    setFaStudent(found);
    setFaStep(2);
  };

  // Handle First Access Step 2: Verify Code
  const handleFaVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setFaError('');

    if (faCodeInput.trim() !== faSimulatedCode) {
      setFaError('Código de confirmação incorreto. Digite os 6 números enviados.');
      return;
    }

    setFaStep(3);
  };

  // Handle First Access Step 3: Set Password
  const handleFaSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setFaError('');

    if (faNewPassword.length < 6) {
      setFaError('A senha pessoal deve ter pelo menos 6 caracteres.');
      return;
    }

    if (faNewPassword !== faConfirmPassword) {
      setFaError('As senhas não coincidem.');
      return;
    }

    // Rule: Don't allow first 6 digits of CPF as password
    const cpfPrefix = cleanDigits(faStudent!.cpf).slice(0, 6);
    if (faNewPassword === cpfPrefix) {
      setFaError('Por segurança, você não pode utilizar os seis primeiros dígitos do CPF como senha.');
      return;
    }

    const ok = dataService.setStudentPassword(faStudent!.id, faNewPassword);
    if (ok) {
      setFaSuccess('Senha pessoal cadastrada com sucesso! Agora você já pode fazer login com seu CPF.');
      setTimeout(() => {
        setLoginCpf(faStudent!.cpf);
        setLoginPassword(faNewPassword);
        setViewMode('login');
        setFaSuccess('');
        setFaStep(1);
        setFaStudent(null);
      }, 1500);
    }
  };

  // Handle Password Recovery
  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = cleanDigits(recoveryCpf);
    const found = dataService.getStudentByCPF(clean);

    if (!found) {
      setRecoveryMessage('Se o CPF constar na base da Teaching, as instruções foram enviadas para o e-mail cadastrado.');
      return;
    }

    // Masked email
    const emailParts = found.email.split('@');
    const maskedEmail = `${emailParts[0].slice(0, 2)}***@${emailParts[1]}`;
    setRecoveryMessage(
      `Instruções de recuperação e código temporário foram enviados para o e-mail cadastrado (${maskedEmail}) e WhatsApp registrado.`
    );
  };

  const handleLogout = () => {
    setStudent(null);
    setViewMode('login');
  };

  // Helper data for logged in student
  const studentCourse = student ? dataService.getCourses().find((c) => c.id === student.course_id) : null;
  const studentClass = student ? dataService.getClasses().find((c) => c.id === student.class_id) : null;
  const allSubjects = studentCourse ? dataService.getSubjects().filter((s) => s.course_id === studentCourse.id) : [];
  const studentGrades = student ? dataService.getStudentGrades(student.id) : [];
  const allAssessments = dataService.getAssessments();
  const overallAverage = student ? dataService.calculateStudentOverallAverage(student.id) : 0;
  const announcements = dataService.getAnnouncements().filter(
    (a) => a.target_audience === 'all' || a.target_audience === 'students'
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col">
        {/* Top Header of the modal */}
        <div className="bg-[#0b1d3a] text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0f2c59] to-[#ea580c] text-white flex items-center justify-center font-bold text-base shadow-sm border border-orange-500/30">
              T
            </div>
            <div>
              <div className="font-display font-bold text-base flex items-center gap-2">
                <span>Portal do Aluno Teaching</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-950/80 border border-blue-800 text-orange-400 font-semibold">
                  Ambiente Seguro
                </span>
              </div>
              <div className="text-[11px] text-slate-400">
                Aprenda sem medo de falar • American & British English
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {viewMode === 'dashboard' && student && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs text-orange-300 hover:text-white px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sair</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Fechar Portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 flex-1">
          {/* 1. LOGIN VIEW */}
          {viewMode === 'login' && (
            <div className="max-w-md mx-auto space-y-6 py-4">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 mx-auto">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <h3 className="font-display font-extrabold text-2xl text-slate-900">
                  Acesse sua área acadêmica
                </h3>
                <p className="text-xs text-slate-500">
                  Consulte suas notas, médias, comunicados oficiais e situação de matrícula.
                </p>
              </div>

              {loginError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    CPF (apenas números ou formatado)
                  </label>
                  <input
                    type="text"
                    required
                    value={loginCpf}
                    onChange={(e) => setLoginCpf(formatCPF(e.target.value))}
                    placeholder="000.000.000-00"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-slate-700">
                      Sua Senha Pessoal
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode('recovery');
                        setRecoveryCpf(loginCpf);
                      }}
                      className="text-xs text-orange-600 hover:text-orange-700 font-semibold hover:underline cursor-pointer"
                    >
                      Esqueceu a senha?
                    </button>
                  </div>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:outline-none focus:border-orange-500 focus:bg-white transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>Entrar no Portal</span>
                </button>
              </form>

              {/* First Access banner & Demo shortcuts */}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
                  <div className="text-xs font-bold text-slate-800">
                    É seu primeiro acesso como aluno?
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Localize seu cadastro pelo CPF para validar sua identidade e criar sua senha definitiva.
                  </p>
                  <button
                    onClick={() => {
                      setViewMode('first_access');
                      setFaStep(1);
                      setFaCpf(loginCpf);
                    }}
                    className="px-4 py-2 text-xs font-bold text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-lg border border-orange-200 transition-colors cursor-pointer"
                  >
                    Ativar Primeiro Acesso
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-slate-100/70 border border-slate-200 text-xs text-slate-600 space-y-1.5">
                  <span className="font-bold text-slate-800 block text-[11px]">
                    Contas de demonstração para testes:
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => {
                        setLoginCpf('111.444.777-35');
                        setLoginPassword('teaching123');
                      }}
                      className="p-1.5 rounded bg-white border border-slate-200 text-left hover:border-orange-500 transition-colors"
                    >
                      <strong className="block text-slate-900 truncate">Gabriel Martins (Cambridge)</strong>
                      <span className="text-slate-500">CPF: 111.444.777-35</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLoginCpf('222.333.444-05');
                        setLoginPassword('teaching123');
                      }}
                      className="p-1.5 rounded bg-white border border-slate-200 text-left hover:border-orange-500 transition-colors"
                    >
                      <strong className="block text-slate-900 truncate">Larissa Santos (Adults)</strong>
                      <span className="text-slate-500">CPF: 222.333.444-05</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. FIRST ACCESS FLOW */}
          {viewMode === 'first_access' && (
            <div className="max-w-md mx-auto space-y-6 py-4">
              <div className="text-center space-y-1">
                <span className="text-xs uppercase font-bold text-orange-600 tracking-wider">
                  Passo {faStep} de 3
                </span>
                <h3 className="font-display font-extrabold text-2xl text-slate-900">
                  {faStep === 1 && 'Localize seu Cadastro'}
                  {faStep === 2 && 'Validação de Identidade'}
                  {faStep === 3 && 'Criação de Senha Pessoal'}
                </h3>
                <p className="text-xs text-slate-500">
                  {faStep === 1 && 'Informe o CPF registrado durante a matrícula na Teaching.'}
                  {faStep === 2 && 'Insira o código de validação enviado para o contato da matrícula.'}
                  {faStep === 3 && 'Crie sua senha definitiva (não use os 6 primeiros dígitos do CPF).'}
                </p>
              </div>

              {faError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <span>{faError}</span>
                </div>
              )}

              {faSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{faSuccess}</span>
                </div>
              )}

              {/* Step 1: Search CPF */}
              {faStep === 1 && (
                <form onSubmit={handleFaCheckCPF} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Informe seu CPF
                    </label>
                    <input
                      type="text"
                      required
                      value={faCpf}
                      onChange={(e) => setFaCpf(formatCPF(e.target.value))}
                      placeholder="000.000.000-00"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:outline-none focus:border-orange-500 focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Localizar Cadastro</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setViewMode('login')}
                      className="text-xs text-slate-500 hover:text-slate-800 underline"
                    >
                      Voltar para o login
                    </button>
                  </div>
                </form>
              )}

              {/* Step 2: Verification Code */}
              {faStep === 2 && faStudent && (
                <form onSubmit={handleFaVerifyCode} className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                    <div className="font-bold text-slate-900">Aluno: {faStudent.full_name}</div>
                    <div className="text-slate-600">
                      Enviamos um código de 6 dígitos para o e-mail: <strong className="text-slate-800">{faStudent.email}</strong> e WhatsApp: <strong className="text-slate-800">{faStudent.whatsapp}</strong>.
                    </div>
                    {/* Simulated banner for convenience */}
                    <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 font-mono text-center">
                      Código de verificação de demonstração: <strong>{faSimulatedCode}</strong>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Digite o código de 6 dígitos
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={faCodeInput}
                      onChange={(e) => setFaCodeInput(e.target.value.replace(/\D/g, ''))}
                      placeholder="000000"
                      className="w-full text-center tracking-widest font-mono text-xl py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Validar Identidade</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* Step 3: Password setup */}
              {faStep === 3 && (
                <form onSubmit={handleFaSavePassword} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Crie sua Senha Pessoal (mínimo 6 caracteres)
                    </label>
                    <input
                      type="password"
                      required
                      value={faNewPassword}
                      onChange={(e) => setFaNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Confirme sua Senha
                    </label>
                    <input
                      type="password"
                      required
                      value={faConfirmPassword}
                      onChange={(e) => setFaConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>Concluir Cadastro e Salvar Senha</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* 3. RECOVERY VIEW */}
          {viewMode === 'recovery' && (
            <div className="max-w-md mx-auto space-y-6 py-4">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 mx-auto">
                  <KeyRound className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="font-display font-extrabold text-2xl text-slate-900">
                  Recuperação de Senha
                </h3>
                <p className="text-xs text-slate-500">
                  Informe seu CPF para receber instruções de redefinição no e-mail e telefone cadastrados.
                </p>
              </div>

              {recoveryMessage ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                    <span>{recoveryMessage}</span>
                  </div>
                  <button
                    onClick={() => {
                      setRecoveryMessage('');
                      setViewMode('login');
                    }}
                    className="w-full py-2 bg-white border border-emerald-300 rounded-lg text-emerald-900 font-bold hover:bg-emerald-100 transition-colors"
                  >
                    Voltar ao Login
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRecovery} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Seu CPF Cadastrado
                    </label>
                    <input
                      type="text"
                      required
                      value={recoveryCpf}
                      onChange={(e) => setRecoveryCpf(formatCPF(e.target.value))}
                      placeholder="000.000.000-00"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#ea580c] hover:from-[#0b1d3a] hover:to-[#c2410c] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Enviar Instruções de Acesso</span>
                  </button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setViewMode('login')}
                      className="text-xs text-slate-500 hover:text-slate-800 underline"
                    >
                      Lembrei minha senha, voltar
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* 4. DASHBOARD VIEW (AUTHENTICATED STUDENT) */}
          {viewMode === 'dashboard' && student && (
            <div className="space-y-8">
              {/* Student Header Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#08182f] via-[#0f2c59] to-[#162a45] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl border border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-800 border-2 border-orange-500/50 shrink-0">
                    <img
                      src={student.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'}
                      alt={student.full_name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                        {student.full_name}
                      </h2>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {student.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                      <span>Matrícula: <strong className="text-white">{student.enrollment_code}</strong></span>
                      <span>·</span>
                      <span>CPF: {student.cpf}</span>
                      <span>·</span>
                      <span>Turma: <strong className="text-white">{studentClass?.code || 'Em alocação'}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-800">
                  <span className="text-xs text-slate-400">Média Geral Acumulada</span>
                  <div className="text-3xl font-display font-black text-orange-400 tabular-nums">
                    {overallAverage > 0 ? overallAverage.toFixed(2) : '—'}
                  </div>
                  <span className="text-[11px] text-emerald-400 font-semibold">
                    {overallAverage >= 7.0 ? 'Situação: Aprovado / Regular' : 'Em Avaliação Contínua'}
                  </span>
                </div>
              </div>

              {/* Sub Navigation Tabs */}
              <div className="flex items-center gap-2 border-b border-slate-200">
                <button
                  onClick={() => setDashboardTab('grades')}
                  className={`pb-3 px-4 text-xs font-bold transition-colors border-b-2 cursor-pointer ${
                    dashboardTab === 'grades'
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Boletim de Notas & Avaliações
                </button>
                <button
                  onClick={() => setDashboardTab('announcements')}
                  className={`pb-3 px-4 text-xs font-bold transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 ${
                    dashboardTab === 'announcements'
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <span>Comunicados Oficiais</span>
                  {announcements.length > 0 && (
                    <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-700 text-[10px] flex items-center justify-center font-bold">
                      {announcements.length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setDashboardTab('profile')}
                  className={`pb-3 px-4 text-xs font-bold transition-colors border-b-2 cursor-pointer ${
                    dashboardTab === 'profile'
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Dados Cadastrais & Matrícula
                </button>
              </div>

              {/* TAB 1: GRADES & ASSESSMENTS */}
              {dashboardTab === 'grades' && (
                <div className="space-y-6">
                  {/* Class Info Box */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                    <div>
                      <span className="text-slate-500 block">Curso Matriculado</span>
                      <strong className="text-slate-900 text-sm font-display block">
                        {studentCourse?.name || studentCourse?.age_group || 'Não informado'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Horário e Sala</span>
                      <strong className="text-slate-800">
                        {studentClass?.schedule} • {studentClass?.room}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Professor Responsável</span>
                      <strong className="text-slate-800">{studentClass?.teacher || 'Coordenação'}</strong>
                    </div>
                  </div>

                  {/* Subjects and Grades List */}
                  <div className="space-y-6">
                    {allSubjects.map((subject) => {
                      const subjectAssessments = allAssessments.filter((a) => a.subject_id === subject.id);
                      const avgResult = dataService.calculateStudentSubjectAverage(student.id, subject.id);

                      return (
                        <div
                          key={subject.id}
                          className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
                        >
                          <div className="p-4 sm:p-5 bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-display font-bold text-base text-white">
                                  {subject.name}
                                </span>
                                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                                  {subject.code}
                                </span>
                              </div>
                              <p className="text-xs text-slate-300 mt-0.5">{subject.description}</p>
                            </div>

                            <div className="flex items-center gap-4 text-right">
                              <div>
                                <span className="text-[11px] text-slate-400 block">Média Disciplina</span>
                                <span className="font-display font-extrabold text-xl text-orange-400 tabular-nums">
                                  {avgResult.average > 0 ? avgResult.average.toFixed(2) : '—'}
                                </span>
                              </div>
                              <span
                                className={`text-[11px] font-bold px-2.5 py-1 rounded-md ${
                                  avgResult.status === 'Aprovado'
                                    ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/60'
                                    : avgResult.status === 'Em Andamento'
                                    ? 'bg-slate-800 text-slate-300 border border-slate-700'
                                    : 'bg-red-900/60 text-red-300 border border-red-700/60'
                                }`}
                              >
                                {avgResult.status}
                              </span>
                            </div>
                          </div>

                          {/* Assessments Table */}
                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                                  <th className="py-2.5 px-4 font-semibold">Avaliação</th>
                                  <th className="py-2.5 px-4 font-semibold">Data</th>
                                  <th className="py-2.5 px-4 font-semibold text-center">Peso</th>
                                  <th className="py-2.5 px-4 font-semibold text-right">Nota Obtida</th>
                                  <th className="py-2.5 px-4 font-semibold">Comentários do Professor</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {subjectAssessments.map((asm) => {
                                  const grade = studentGrades.find((g) => g.assessment_id === asm.id);
                                  return (
                                    <tr key={asm.id} className="hover:bg-slate-50/70">
                                      <td className="py-3 px-4 font-medium text-slate-900">
                                        <div className="font-bold">{asm.name}</div>
                                        {asm.notes && <div className="text-[11px] text-slate-500">{asm.notes}</div>}
                                      </td>
                                      <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                                        {formatDateBR(asm.date)}
                                      </td>
                                      <td className="py-3 px-4 text-slate-600 text-center font-mono">
                                        {asm.weight}x
                                      </td>
                                      <td className="py-3 px-4 text-right">
                                        {grade ? (
                                          <span
                                            className={`font-bold font-mono text-sm tabular-nums ${
                                              grade.score >= 7.0 ? 'text-emerald-700' : 'text-red-600'
                                            }`}
                                          >
                                            {grade.score.toFixed(1)} / {asm.max_score}
                                          </span>
                                        ) : (
                                          <span className="text-slate-400 italic">Pendente</span>
                                        )}
                                      </td>
                                      <td className="py-3 px-4 text-slate-600">
                                        {grade?.comments || (grade ? 'Avaliação concluída.' : 'Aguardando aplicação/lançamento.')}
                                        {grade?.updated_at && (
                                          <div className="text-[10px] text-slate-400 mt-0.5">
                                            Atualizado por: {grade.updated_by} em {formatDateBR(grade.updated_at.slice(0, 10))}
                                          </div>
                                        )}
                                      </td>
                                    </tr>
                                  );
                                })}

                                {subjectAssessments.length === 0 && (
                                  <tr>
                                    <td colSpan={5} className="py-6 text-center text-slate-400 italic">
                                      Nenhuma avaliação cadastrada para esta disciplina no período atual.
                                    </td>
                                  </tr>
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    })}

                    {allSubjects.length === 0 && (
                      <div className="text-center py-8 text-slate-500">
                        Nenhuma disciplina vinculada a este curso.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: ANNOUNCEMENTS */}
              {dashboardTab === 'announcements' && (
                <div className="space-y-4">
                  {announcements.map((ann) => (
                    <div
                      key={ann.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        ann.is_pinned
                          ? 'bg-orange-50/60 border-orange-200'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-orange-700 bg-orange-100 px-2 py-0.5 rounded">
                            {ann.category}
                          </span>
                          {ann.is_pinned && (
                            <span className="text-[11px] font-semibold text-orange-800">
                              ★ Fixado pela Coordenação
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-400">
                          {formatDateBR(ann.created_at.slice(0, 10))}
                        </span>
                      </div>

                      <h4 className="font-display font-bold text-base text-slate-900 mb-1">
                        {ann.title}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                        {ann.content}
                      </p>

                      <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-400">
                        Publicado por: <strong className="text-slate-700">{ann.author_name}</strong>
                      </div>
                    </div>
                  ))}

                  {announcements.length === 0 && (
                    <div className="text-center py-12 text-slate-400">
                      Nenhum comunicado no momento.
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: PROFILE & CADASTRO */}
              {dashboardTab === 'profile' && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
                  <div>
                    <h4 className="font-display font-bold text-lg text-slate-900">
                      Ficha Cadastral Oficial
                    </h4>
                    <p className="text-xs text-slate-500">
                      Dados registrados na secretaria da Teaching (Avenida Doutor Carlos Botelho, 2490).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block font-medium">Nome Completo</span>
                      <strong className="text-slate-900 text-sm mt-0.5 block">{student.full_name}</strong>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block font-medium">CPF</span>
                      <strong className="text-slate-900 text-sm mt-0.5 block">{student.cpf}</strong>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block font-medium">RG</span>
                      <strong className="text-slate-900 text-sm mt-0.5 block">{student.rg}</strong>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block font-medium">Nascimento</span>
                      <strong className="text-slate-900 text-sm mt-0.5 block">{formatDateBR(student.birth_date)}</strong>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block font-medium">WhatsApp / Telefone</span>
                      <strong className="text-slate-900 text-sm mt-0.5 block">{student.whatsapp}</strong>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block font-medium">E-mail</span>
                      <strong className="text-slate-900 text-sm mt-0.5 block truncate">{student.email}</strong>
                    </div>

                    <div className="sm:col-span-2 md:col-span-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block font-medium">Endereço Residencial</span>
                      <strong className="text-slate-900 text-sm mt-0.5 block">{student.address}</strong>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                    <span>Para alteração cadastral de endereço ou telefone, contate a secretaria da Teaching.</span>
                    <a
                      href="https://wa.me/5516994065551?text=Olá!%20Sou%20aluno%20e%20gostaria%20de%20atualizar%20meus%20dados%20cadastrais."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-600 font-bold hover:underline"
                    >
                      Falar com a Secretaria
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
