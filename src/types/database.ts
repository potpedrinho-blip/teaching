export type UserRole = 'admin' | 'employee' | 'student';

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  email: string;
  phone?: string;
  cpf?: string;
  avatar_url?: string;
  created_at: string;
}

export interface Student {
  id: string;
  profile_id?: string;
  full_name: string;
  birth_date: string;
  rg: string;
  cpf: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  course_id: string;
  class_id: string;
  enrollment_code: string;
  enrollment_date: string;
  status: 'Ativo' | 'Trancado' | 'Concluído';
  password_hash?: string;
  password_initialized: boolean;
  avatar_url?: string;
  created_at: string;
  updated_at?: string;
}

export interface Employee {
  id: string;
  profile_id?: string;
  full_name: string;
  email: string;
  phone: string;
  role: 'Administradora' | 'Funcionária';
  permissions: {
    manage_students: boolean;
    manage_grades: boolean;
    manage_courses: boolean;
    manage_classes: boolean;
    manage_announcements: boolean;
    import_export_excel: boolean;
    view_reports: boolean;
    manage_employees: boolean;
    manage_settings: boolean;
  };
  password_hash?: string;
  status: 'Ativo' | 'Inativo';
  created_at: string;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  age_group: string; // ex: 'Crianças (7-11)', 'Adolescentes (12-17)', 'Adultos (18+)', 'Todas as idades'
  modality: 'Presencial' | 'Online' | 'Híbrido';
  level: string; // ex: 'Iniciante (A1-A2)', 'Intermediário (B1-B2)', 'Avançado (C1-C2)', 'Preparatório Cambridge'
  duration: string;
  image_url: string;
  additional_info: string;
  highlights: string[];
  is_featured: boolean;
  created_at: string;
}

export interface SchoolClass {
  id: string;
  code: string; // ex: 'ENG-CAM-01', 'AMB-TEENS-02'
  course_id: string;
  name: string;
  schedule: string; // ex: 'Terças e Quintas - 19h às 20h30'
  room: string; // ex: 'Sala Oxford', 'Sala New York', 'Ambiente Virtual Online'
  teacher: string;
  max_students: number;
  period: 'Manhã' | 'Tarde' | 'Noite' | 'Sábado';
  created_at: string;
}

export interface Subject {
  id: string;
  course_id: string;
  name: string; // ex: 'Listening & Speaking', 'Grammar & Writing', 'Cambridge Skills'
  description: string;
  code: string;
  workload_hours: number;
}

export interface Assessment {
  id: string;
  subject_id: string;
  class_id: string;
  name: string; // ex: 'Midterm Speaking Exam', 'Cambridge Practice Mock 1', 'Essay & Vocabulary'
  date: string;
  max_score: number;
  weight: number;
  notes?: string;
  created_by: string;
  created_at: string;
}

export interface Grade {
  id: string;
  assessment_id: string;
  student_id: string;
  score: number;
  comments?: string;
  updated_by: string;
  updated_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'Avisos' | 'Eventos' | 'Cambridge' | 'Feriados' | 'Geral';
  target_audience: 'all' | 'students' | 'class';
  target_class_id?: string;
  author_name: string;
  is_pinned: boolean;
  created_at: string;
}

export interface ImportHistory {
  id: string;
  file_name: string;
  type: 'students' | 'grades';
  rows_count: number;
  success_count: number;
  error_count: number;
  error_details?: string[];
  imported_by: string;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_email: string;
  user_name: string;
  action: string;
  entity_type: 'student' | 'grade' | 'course' | 'class' | 'employee' | 'excel_import' | 'settings';
  entity_id?: string;
  details: string;
  created_at: string;
}

export interface SiteSettings {
  school_name: string;
  slogan: string;
  description: string;
  institutional_message: string;
  differentials: string;
  address: string;
  address_number: string;
  neighborhood: string;
  city: string;
  state: string;
  zip_code: string;
  official_phone: string;
  official_whatsapp: string;
  whatsapp_link: string;
  instagram_url: string;
  grade_calculation_method: 'ponderada' | 'aritmetica';
  minimum_passing_grade: number;
  cambridge_partner_enabled: boolean;
}
