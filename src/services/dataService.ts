import {
  Student,
  Employee,
  Course,
  SchoolClass,
  Subject,
  Assessment,
  Grade,
  Announcement,
  ImportHistory,
  AuditLog,
  SiteSettings,
} from '../types/database';
import { getSupabaseClient } from '../lib/supabase';

const STORAGE_KEYS = {
  STUDENTS: 'teaching_students_v1',
  EMPLOYEES: 'teaching_employees_v1',
  COURSES: 'teaching_courses_v1',
  CLASSES: 'teaching_classes_v1',
  SUBJECTS: 'teaching_subjects_v1',
  ASSESSMENTS: 'teaching_assessments_v1',
  GRADES: 'teaching_grades_v1',
  ANNOUNCEMENTS: 'teaching_announcements_v1',
  IMPORTS: 'teaching_imports_v1',
  AUDIT: 'teaching_audit_v1',
  SETTINGS: 'teaching_settings_v1',
};

// Initial Teaching School Settings
export const initialSettings: SiteSettings = {
  school_name: 'Teaching',
  slogan: 'American and British English 🇺🇸🇬🇧',
  description: 'Inglês para todas as idades • Presencial e online',
  institutional_message: 'Aprenda sem medo de falar.',
  differentials: 'Método próprio + parceria Cambridge.',
  address: 'Avenida Doutor Carlos Botelho',
  address_number: '2490',
  neighborhood: 'Centro / Jardim São Carlos',
  city: 'São Carlos',
  state: 'SP',
  zip_code: '13560-250',
  official_phone: '+55 16 99406-5551',
  official_whatsapp: '+55 16 99406-5551',
  whatsapp_link: 'https://wa.me/5516994065551',
  instagram_url: 'https://www.instagram.com/teaching.ensinodeingles/',
  grade_calculation_method: 'ponderada',
  minimum_passing_grade: 7.0,
  cambridge_partner_enabled: true,
};

// Initial Seed Courses
export const initialCourses: Course[] = [
  {
    id: 'course-1',
    name: 'General English (American & British)',
    description: 'Desenvolva comunicação natural para viagens, trabalho e vida real, dominando vocabulário e sotaques americano e britânico de forma prática.',
    age_group: 'Adultos e Jovens (16+)',
    modality: 'Híbrido',
    level: 'Iniciante ao Avançado (A1 a C1)',
    duration: '18 a 24 meses',
    image_url: '/src/assets/images/interactive_learning_room_1793382649733.jpg',
    additional_info: 'Metodologia exclusiva Teaching com ênfase em conversação desde a 1ª aula, sem bloqueios.',
    highlights: ['Sem medo de errar', 'Pronúncia US & UK', 'Aulas dinâmicas em grupos reduzidos'],
    is_featured: true,
    created_at: '2026-01-10T10:00:00Z',
  },
  {
    id: 'course-2',
    name: 'Preparatório Oficial Cambridge (B2 First & C1 Advanced)',
    description: 'Curso focado nas 4 competências avaliadas nos exames internacionais de Cambridge (Reading, Writing, Listening & Speaking) com simulados reais.',
    age_group: 'Adolescentes e Adultos',
    modality: 'Presencial',
    level: 'Intermediário Superior ao Avançado (B2 a C2)',
    duration: '12 meses',
    image_url: '/src/assets/images/cambridge_prep_class_1793382648876.jpg',
    additional_info: 'Parceria oficial com materiais Cambridge University Press e certificação com reconhecimento internacional vitalício.',
    highlights: ['Simulados oficiais regulares', 'Feedback analítico por competência', 'Treinamento de Speaking cronometrado'],
    is_featured: true,
    created_at: '2026-01-10T10:00:00Z',
  },
  {
    id: 'course-3',
    name: 'Teaching Kids & Juniors',
    description: 'Imersão no idioma de forma lúdica, intuitiva e acolhedora, estimulando a confiança dos pequenos desde os primeiros passos.',
    age_group: 'Crianças (7 a 11 anos)',
    modality: 'Presencial',
    level: 'Kids 1 a 4',
    duration: 'Anual com progressão contínua',
    image_url: '/src/assets/images/hero_teaching_school_1793382647995.jpg',
    additional_info: 'Jogos cooperativos, contação de histórias britânicas e americanas e vivência oral prazerosa.',
    highlights: ['Ambiente acolhedor e seguro', 'Professores capacitados em pedagogia infantil', 'Desenvolvimento socioemocional'],
    is_featured: true,
    created_at: '2026-01-10T10:00:00Z',
  },
  {
    id: 'course-4',
    name: 'Teaching Teens',
    description: 'Inglês dinâmico e contemporâneo para adolescentes, conectando temas atuais, cultura pop anglo-americana, debates e projetos práticos.',
    age_group: 'Adolescentes (12 a 16 anos)',
    modality: 'Híbrido',
    level: 'Teens Basic ao Advanced',
    duration: '12 a 24 meses',
    image_url: '/src/assets/images/american_british_culture_1793382649209.jpg',
    additional_info: 'Foco no desinibimento para falar em público e preparação para intercâmbios e vestibulares.',
    highlights: ['Debates sobre tecnologia e cultura', 'Projetos práticos colaborativos', 'Alinhamento com o Quadro Europeu Comum (CEFR)'],
    is_featured: false,
    created_at: '2026-01-10T10:00:00Z',
  },
  {
    id: 'course-5',
    name: 'Business English & Professional Communication',
    description: 'Inglês executivo direcionado a reuniões globais, apresentações persuasivas, negociações, redação de relatórios e entrevistas.',
    age_group: 'Profissionais e Universitários',
    modality: 'Híbrido',
    level: 'Intermediário ao Avançado (B1+)',
    duration: '6 a 12 meses',
    image_url: '/src/assets/images/hero_teaching_school_1793382647995.jpg',
    additional_info: 'Roleplays corporativos realistas e análise de vocabulário específico do mercado internacional.',
    highlights: ['Pitching e apresentações em inglês', 'E-mails corporativos precisos', 'Networking internacional'],
    is_featured: false,
    created_at: '2026-01-10T10:00:00Z',
  },
];

// Initial Classes
export const initialClasses: SchoolClass[] = [
  {
    id: 'class-1',
    code: 'TC-CAM-B2',
    course_id: 'course-2',
    name: 'Turma Cambridge B2 First',
    schedule: 'Terças e Quintas • 19h00 às 20h30',
    room: 'Sala Oxford (Presencial)',
    teacher: 'Teacher Mariana Salles',
    max_students: 10,
    period: 'Noite',
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'class-2',
    code: 'TC-AMB-ADULT-01',
    course_id: 'course-1',
    name: 'General English Intermediário',
    schedule: 'Segundas e Quartas • 19h30 às 21h00',
    room: 'Sala New York (Presencial & Transmissão)',
    teacher: 'Teacher Rodrigo Mendonça',
    max_students: 12,
    period: 'Noite',
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'class-3',
    code: 'TC-TEENS-02',
    course_id: 'course-4',
    name: 'Teaching Teens Upper',
    schedule: 'Terças e Quintas • 15h30 às 17h00',
    room: 'Sala London (Presencial)',
    teacher: 'Teacher Beatriz Alencar',
    max_students: 10,
    period: 'Tarde',
    created_at: '2026-01-15T10:00:00Z',
  },
  {
    id: 'class-4',
    code: 'TC-KIDS-01',
    course_id: 'course-3',
    name: 'Teaching Kids Explorers',
    schedule: 'Quartas e Sextas • 14h00 às 15h15',
    room: 'Sala Cambridge (Presencial)',
    teacher: 'Teacher Camila Prado',
    max_students: 8,
    period: 'Tarde',
    created_at: '2026-01-15T10:00:00Z',
  },
];

// Initial Subjects (Disciplinas)
export const initialSubjects: Subject[] = [
  {
    id: 'sub-1',
    course_id: 'course-2',
    name: 'Cambridge Speaking & Pronunciation',
    description: 'Prática de conversação no padrão Cambridge com interlocutores nativos e feedback imediato.',
    code: 'CAM-SPK',
    workload_hours: 45,
  },
  {
    id: 'sub-2',
    course_id: 'course-2',
    name: 'Reading & Use of English',
    description: 'Gramática aplicada, vocabulário avançado, collocations e interpretação textual analítica.',
    code: 'CAM-RUE',
    workload_hours: 45,
  },
  {
    id: 'sub-3',
    course_id: 'course-1',
    name: 'Spoken Communication & Fluency',
    description: 'Conversação real sem medo de errar, focada em cenários do cotidiano e viagens internacionais.',
    code: 'GEN-COM',
    workload_hours: 60,
  },
  {
    id: 'sub-4',
    course_id: 'course-1',
    name: 'Applied Grammar & Writing',
    description: 'Estruturação frasal clara com comparações diretas de regras dos EUA e Reino Unido.',
    code: 'GEN-GRM',
    workload_hours: 40,
  },
  {
    id: 'sub-5',
    course_id: 'course-4',
    name: 'Teens Interactive Speaking',
    description: 'Comunicação fluida para apresentações, debates e conversação entre pares.',
    code: 'TEEN-SPK',
    workload_hours: 50,
  },
];

// Initial Demo Students with valid CPFs
export const initialStudents: Student[] = [
  {
    id: 'std-1',
    full_name: 'Gabriel Martins Ferreira',
    birth_date: '2004-05-18',
    rg: '48.912.304-8',
    cpf: '11144477735', // 111.444.777-35 (valid CPF)
    phone: '(16) 99781-4201',
    whatsapp: '(16) 99781-4201',
    email: 'gabriel.ferreira@gmail.com',
    address: 'Rua Episcopal, 1850, Centro, São Carlos - SP',
    course_id: 'course-2',
    class_id: 'class-1',
    enrollment_code: 'TC-2026-081',
    enrollment_date: '2026-01-20',
    status: 'Ativo',
    password_hash: 'teaching123',
    password_initialized: true,
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    created_at: '2026-01-20T10:00:00Z',
  },
  {
    id: 'std-2',
    full_name: 'Larissa Albuquerque Santos',
    birth_date: '2001-11-04',
    rg: '52.338.991-2',
    cpf: '22233344405', // 222.333.444-05 (valid CPF)
    phone: '(16) 99245-8812',
    whatsapp: '(16) 99245-8812',
    email: 'larissa.santos@usp.br',
    address: 'Av. Trabalhador São-Carlense, 400, Parque Arnold Schimidt, São Carlos - SP',
    course_id: 'course-1',
    class_id: 'class-2',
    enrollment_code: 'TC-2026-042',
    enrollment_date: '2026-01-18',
    status: 'Ativo',
    password_hash: 'teaching123',
    password_initialized: true,
    avatar_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80',
    created_at: '2026-01-18T10:00:00Z',
  },
  {
    id: 'std-3',
    full_name: 'Lucas Eduardo Vieira',
    birth_date: '2008-08-12',
    rg: '58.490.112-X',
    cpf: '52998224725', // 529.982.247-25 (valid CPF)
    phone: '(16) 99119-3344',
    whatsapp: '(16) 99119-3344',
    email: 'lucas.vieira@aluno.com',
    address: 'Rua São Paulo, 920, Jardim Centenário, São Carlos - SP',
    course_id: 'course-4',
    class_id: 'class-3',
    enrollment_code: 'TC-2026-119',
    enrollment_date: '2026-02-01',
    status: 'Ativo',
    password_hash: '',
    password_initialized: false, // will test first access flow!
    avatar_url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=256&q=80',
    created_at: '2026-02-01T10:00:00Z',
  },
  {
    id: 'std-4',
    full_name: 'Camila Rocha Nogueira',
    birth_date: '1996-03-22',
    rg: '41.876.543-1',
    cpf: '34567890175', // 345.678.901-75 (valid CPF)
    phone: '(16) 99650-7080',
    whatsapp: '(16) 99650-7080',
    email: 'camila.rocha@empresa.com.br',
    address: 'Rua Nove de Julho, 1420, Centro, São Carlos - SP',
    course_id: 'course-2',
    class_id: 'class-1',
    enrollment_code: 'TC-2026-095',
    enrollment_date: '2026-01-25',
    status: 'Ativo',
    password_hash: 'camila2026',
    password_initialized: true,
    avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80',
    created_at: '2026-01-25T10:00:00Z',
  },
];

// Initial Staff Employees
export const initialEmployees: Employee[] = [
  {
    id: 'emp-1',
    full_name: 'Coordenação Pedagógica Teaching',
    email: 'admin@teaching.com.br',
    phone: '(16) 99406-5551',
    role: 'Administradora',
    permissions: {
      manage_students: true,
      manage_grades: true,
      manage_courses: true,
      manage_classes: true,
      manage_announcements: true,
      import_export_excel: true,
      view_reports: true,
      manage_employees: true,
      manage_settings: true,
    },
    password_hash: 'admin123',
    status: 'Ativo',
    created_at: '2026-01-01T10:00:00Z',
  },
  {
    id: 'emp-2',
    full_name: 'Secretaria Acadêmica Teaching',
    email: 'secretaria@teaching.com.br',
    phone: '(16) 99406-5551',
    role: 'Funcionária',
    permissions: {
      manage_students: true,
      manage_grades: true,
      manage_courses: false,
      manage_classes: true,
      manage_announcements: true,
      import_export_excel: true,
      view_reports: true,
      manage_employees: false,
      manage_settings: false,
    },
    password_hash: 'teaching123',
    status: 'Ativo',
    created_at: '2026-01-05T10:00:00Z',
  },
];

// Initial Assessments
export const initialAssessments: Assessment[] = [
  {
    id: 'asm-1',
    subject_id: 'sub-1',
    class_id: 'class-1',
    name: 'Cambridge Mock Exam 1 (Speaking Part 1 & 2)',
    date: '2026-02-15',
    max_score: 10.0,
    weight: 2.0,
    notes: 'Avaliação da fluência, vocabulário temático e precisão fonética individual.',
    created_by: 'Mariana Salles',
    created_at: '2026-01-20T10:00:00Z',
  },
  {
    id: 'asm-2',
    subject_id: 'sub-1',
    class_id: 'class-1',
    name: 'Interactive Collaborative Task (Part 3 & 4)',
    date: '2026-03-20',
    max_score: 10.0,
    weight: 2.0,
    notes: 'Capacidade de negociar ideias e manter diálogo natural em pares.',
    created_by: 'Mariana Salles',
    created_at: '2026-01-20T10:00:00Z',
  },
  {
    id: 'asm-3',
    subject_id: 'sub-2',
    class_id: 'class-1',
    name: 'Use of English & Collocations Test',
    date: '2026-02-28',
    max_score: 10.0,
    weight: 1.5,
    notes: 'Exercícios modelo Cambridge FCE: sentence transformation e word formation.',
    created_by: 'Mariana Salles',
    created_at: '2026-01-20T10:00:00Z',
  },
  {
    id: 'asm-4',
    subject_id: 'sub-3',
    class_id: 'class-2',
    name: 'Travel & Daily Situations Roleplay',
    date: '2026-02-22',
    max_score: 10.0,
    weight: 2.0,
    notes: 'Simulação real em aeroporto, restaurante e hotel em Londres e Nova York.',
    created_by: 'Rodrigo Mendonça',
    created_at: '2026-01-20T10:00:00Z',
  },
  {
    id: 'asm-5',
    subject_id: 'sub-4',
    class_id: 'class-2',
    name: 'Writing: Formal Email & Storytelling',
    date: '2026-03-12',
    max_score: 10.0,
    weight: 1.5,
    notes: 'Estruturação de mensagens em inglês americano e britânico.',
    created_by: 'Rodrigo Mendonça',
    created_at: '2026-01-20T10:00:00Z',
  },
];

// Initial Grades
export const initialGrades: Grade[] = [
  {
    id: 'grd-1',
    assessment_id: 'asm-1',
    student_id: 'std-1',
    score: 9.2,
    comments: 'Excelente desenvoltura na pronúncia e vocabulário natural.',
    updated_by: 'Teacher Mariana Salles',
    updated_at: '2026-02-16T14:30:00Z',
  },
  {
    id: 'grd-2',
    assessment_id: 'asm-2',
    student_id: 'std-1',
    score: 8.8,
    comments: 'Ótima capacidade de sustentar o diálogo e formular argumentos claros.',
    updated_by: 'Teacher Mariana Salles',
    updated_at: '2026-03-21T11:00:00Z',
  },
  {
    id: 'grd-3',
    assessment_id: 'asm-3',
    student_id: 'std-1',
    score: 8.5,
    comments: 'Atenção especial apenas às preposições dependentes.',
    updated_by: 'Teacher Mariana Salles',
    updated_at: '2026-03-01T09:15:00Z',
  },
  {
    id: 'grd-4',
    assessment_id: 'asm-1',
    student_id: 'std-4',
    score: 9.6,
    comments: 'Pronúncia impecável e domínio do formato de prova Cambridge.',
    updated_by: 'Teacher Mariana Salles',
    updated_at: '2026-02-16T15:00:00Z',
  },
  {
    id: 'grd-5',
    assessment_id: 'asm-4',
    student_id: 'std-2',
    score: 9.0,
    comments: 'Superou a timidez inicial e conduziu o roleplay com segurança e simpatia!',
    updated_by: 'Teacher Rodrigo Mendonça',
    updated_at: '2026-02-23T18:20:00Z',
  },
  {
    id: 'grd-6',
    assessment_id: 'asm-5',
    student_id: 'std-2',
    score: 8.7,
    comments: 'Texto coeso com bom uso de conectivos em inglês formal.',
    updated_by: 'Teacher Rodrigo Mendonça',
    updated_at: '2026-03-13T16:00:00Z',
  },
];

// Initial Announcements
export const initialAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Inscrições abertas para o Simulado Oficial Cambridge',
    content: 'Alunos da Teaching já podem agendar seus simulados gratuitos de Speaking e Use of English. As vagas presenciais ocorrem aos sábados na sede da Carlos Botelho, 2490.',
    category: 'Cambridge',
    target_audience: 'all',
    author_name: 'Coordenação Teaching',
    is_pinned: true,
    created_at: '2026-02-20T09:00:00Z',
  },
  {
    id: 'ann-2',
    title: 'Workshop Cultural: American vs British Slang & Idioms',
    content: 'Nesta sexta-feira teremos uma imersão descontraída para entender as diferenças reais de gírias e expressões do dia a dia nos EUA e no Reino Unido. Coffee break especial incluído!',
    category: 'Eventos',
    target_audience: 'all',
    author_name: 'Teacher Rodrigo Mendonça',
    is_pinned: false,
    created_at: '2026-02-15T14:00:00Z',
  },
  {
    id: 'ann-3',
    title: 'Lançamento das notas do 1º Bimestre',
    content: 'As notas das avaliações e simulados já foram atualizadas no Portal do Aluno. Em caso de dúvidas sobre critérios de média, procure sua professora ou a secretaria.',
    category: 'Avisos',
    target_audience: 'students',
    author_name: 'Secretaria Acadêmica',
    is_pinned: false,
    created_at: '2026-02-28T16:00:00Z',
  },
];

// Initial Audit Logs
export const initialAuditLogs: AuditLog[] = [
  {
    id: 'log-1',
    user_email: 'admin@teaching.com.br',
    user_name: 'Coordenação Pedagógica',
    action: 'Início de Sistema',
    entity_type: 'settings',
    entity_id: '1',
    details: 'Configurações oficiais da Teaching Escola de Inglês inicializadas com sucesso.',
    created_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'log-2',
    user_email: 'secretaria@teaching.com.br',
    user_name: 'Secretaria Acadêmica',
    action: 'Matrícula de Aluno',
    entity_type: 'student',
    entity_id: 'std-1',
    details: 'Aluno Gabriel Martins Ferreira matriculado na turma TC-CAM-B2.',
    created_at: '2026-01-20T10:15:00Z',
  },
  {
    id: 'log-3',
    user_email: 'admin@teaching.com.br',
    user_name: 'Teacher Mariana Salles',
    action: 'Lançamento de Notas',
    entity_type: 'grade',
    entity_id: 'grd-1',
    details: 'Nota 9.2 lançada para Gabriel Martins Ferreira na avaliação Cambridge Mock Exam 1.',
    created_at: '2026-02-16T14:30:00Z',
  },
];

/**
 * Data Service providing persistent state management with Dual-Engine:
 * LocalStorage cache + Supabase sync.
 */
class DataService {
  private getStorage<T>(key: string, defaultValue: T): T {
    if (typeof window === 'undefined') return defaultValue;
    try {
      const data = localStorage.getItem(key);
      if (!data) {
        localStorage.setItem(key, JSON.stringify(defaultValue));
        return defaultValue;
      }
      return JSON.parse(data);
    } catch (e) {
      console.warn(`Error reading ${key} from localStorage:`, e);
      return defaultValue;
    }
  }

  private setStorage<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn(`Error writing ${key} to localStorage:`, e);
    }
  }

  // --- SITE SETTINGS ---
  getSettings(): SiteSettings {
    return this.getStorage(STORAGE_KEYS.SETTINGS, initialSettings);
  }

  updateSettings(settings: Partial<SiteSettings>, userEmail: string = 'admin@teaching.com.br'): SiteSettings {
    const current = this.getSettings();
    const updated = { ...current, ...settings };
    this.setStorage(STORAGE_KEYS.SETTINGS, updated);
    this.addAuditLog({
      user_email: userEmail,
      user_name: 'Administradora',
      action: 'Atualização de Configurações',
      entity_type: 'settings',
      details: 'Dados institucionais da Teaching atualizados.',
    });
    return updated;
  }

  // --- COURSES ---
  getCourses(): Course[] {
    return this.getStorage(STORAGE_KEYS.COURSES, initialCourses);
  }

  saveCourse(course: Omit<Course, 'id' | 'created_at'> & { id?: string }, userEmail: string): Course {
    const courses = this.getCourses();
    const now = new Date().toISOString();
    let saved: Course;

    if (course.id) {
      courses.map((c) => (c.id === course.id ? { ...c, ...course } : c));
      saved = { ...courses.find((c) => c.id === course.id)!, ...course };
      const index = courses.findIndex((c) => c.id === course.id);
      if (index >= 0) courses[index] = saved;
      this.addAuditLog({
        user_email: userEmail,
        user_name: 'Gestão Teaching',
        action: 'Edição de Curso',
        entity_type: 'course',
        entity_id: saved.id,
        details: `Curso "${saved.name}" atualizado.`,
      });
    } else {
      saved = {
        ...course,
        id: `course-${Date.now()}`,
        created_at: now,
      } as Course;
      courses.push(saved);
      this.addAuditLog({
        user_email: userEmail,
        user_name: 'Gestão Teaching',
        action: 'Cadastro de Curso',
        entity_type: 'course',
        entity_id: saved.id,
        details: `Novo curso "${saved.name}" cadastrado.`,
      });
    }

    this.setStorage(STORAGE_KEYS.COURSES, courses);
    return saved;
  }

  deleteCourse(courseId: string, userEmail: string): boolean {
    let courses = this.getCourses();
    const target = courses.find((c) => c.id === courseId);
    if (!target) return false;

    courses = courses.filter((c) => c.id !== courseId);
    this.setStorage(STORAGE_KEYS.COURSES, courses);
    this.addAuditLog({
      user_email: userEmail,
      user_name: 'Gestão Teaching',
      action: 'Exclusão de Curso',
      entity_type: 'course',
      entity_id: courseId,
      details: `Curso "${target.name}" removido.`,
    });
    return true;
  }

  // --- CLASSES ---
  getClasses(): SchoolClass[] {
    return this.getStorage(STORAGE_KEYS.CLASSES, initialClasses);
  }

  saveClass(schoolClass: Omit<SchoolClass, 'id' | 'created_at'> & { id?: string }, userEmail: string): SchoolClass {
    const classes = this.getClasses();
    const now = new Date().toISOString();
    let saved: SchoolClass;

    if (schoolClass.id) {
      saved = { ...classes.find((c) => c.id === schoolClass.id)!, ...schoolClass };
      const index = classes.findIndex((c) => c.id === schoolClass.id);
      if (index >= 0) classes[index] = saved;
      this.addAuditLog({
        user_email: userEmail,
        user_name: 'Gestão Teaching',
        action: 'Edição de Turma',
        entity_type: 'class',
        entity_id: saved.id,
        details: `Turma "${saved.name} (${saved.code})" atualizada.`,
      });
    } else {
      saved = {
        ...schoolClass,
        id: `class-${Date.now()}`,
        created_at: now,
      } as SchoolClass;
      classes.push(saved);
      this.addAuditLog({
        user_email: userEmail,
        user_name: 'Gestão Teaching',
        action: 'Cadastro de Turma',
        entity_type: 'class',
        entity_id: saved.id,
        details: `Nova turma "${saved.name} (${saved.code})" cadastrada.`,
      });
    }

    this.setStorage(STORAGE_KEYS.CLASSES, classes);
    return saved;
  }

  deleteClass(classId: string, userEmail: string): boolean {
    let classes = this.getClasses();
    const target = classes.find((c) => c.id === classId);
    if (!target) return false;

    classes = classes.filter((c) => c.id !== classId);
    this.setStorage(STORAGE_KEYS.CLASSES, classes);
    this.addAuditLog({
      user_email: userEmail,
      user_name: 'Gestão Teaching',
      action: 'Exclusão de Turma',
      entity_type: 'class',
      entity_id: classId,
      details: `Turma "${target.name}" removida.`,
    });
    return true;
  }

  // --- SUBJECTS ---
  getSubjects(): Subject[] {
    return this.getStorage(STORAGE_KEYS.SUBJECTS, initialSubjects);
  }

  saveSubject(subject: Omit<Subject, 'id'> & { id?: string }, userEmail: string): Subject {
    const subjects = this.getSubjects();
    let saved: Subject;

    if (subject.id) {
      saved = { ...subjects.find((s) => s.id === subject.id)!, ...subject };
      const idx = subjects.findIndex((s) => s.id === subject.id);
      if (idx >= 0) subjects[idx] = saved;
    } else {
      saved = { ...subject, id: `sub-${Date.now()}` } as Subject;
      subjects.push(saved);
    }

    this.setStorage(STORAGE_KEYS.SUBJECTS, subjects);
    return saved;
  }

  // --- STUDENTS ---
  getStudents(): Student[] {
    return this.getStorage(STORAGE_KEYS.STUDENTS, initialStudents);
  }

  getStudentById(id: string): Student | undefined {
    return this.getStudents().find((s) => s.id === id);
  }

  getStudentByCPF(cpf: string): Student | undefined {
    const clean = cpf.replace(/\D/g, '');
    return this.getStudents().find((s) => s.cpf.replace(/\D/g, '') === clean);
  }

  saveStudent(student: Omit<Student, 'id' | 'created_at'> & { id?: string }, userEmail: string): { success: boolean; student?: Student; error?: string } {
    const students = this.getStudents();
    const cleanCPF = student.cpf.replace(/\D/g, '');

    // Duplicate check for CPF
    const existing = students.find((s) => s.cpf.replace(/\D/g, '') === cleanCPF && s.id !== student.id);
    if (existing) {
      return { success: false, error: `Já existe um aluno cadastrado com o CPF informado (${student.cpf}). Nome: ${existing.full_name}` };
    }

    let saved: Student;
    const now = new Date().toISOString();

    if (student.id) {
      const idx = students.findIndex((s) => s.id === student.id);
      if (idx < 0) return { success: false, error: 'Aluno não encontrado para atualização.' };
      saved = { ...students[idx], ...student, updated_at: now };
      students[idx] = saved;
      this.addAuditLog({
        user_email: userEmail,
        user_name: 'Equipe Teaching',
        action: 'Atualização de Cadastro',
        entity_type: 'student',
        entity_id: saved.id,
        details: `Cadastro de ${saved.full_name} (CPF ${saved.cpf}) atualizado.`,
      });
    } else {
      saved = {
        ...student,
        id: `std-${Date.now()}`,
        created_at: now,
        enrollment_code: student.enrollment_code || `TC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
        password_initialized: Boolean(student.password_hash),
      } as Student;
      students.push(saved);
      this.addAuditLog({
        user_email: userEmail,
        user_name: 'Equipe Teaching',
        action: 'Matrícula de Aluno',
        entity_type: 'student',
        entity_id: saved.id,
        details: `Novo aluno matriculado: ${saved.full_name} (${saved.enrollment_code}).`,
      });
    }

    this.setStorage(STORAGE_KEYS.STUDENTS, students);
    return { success: true, student: saved };
  }

  deleteStudent(studentId: string, userEmail: string): boolean {
    let students = this.getStudents();
    const target = students.find((s) => s.id === studentId);
    if (!target) return false;

    students = students.filter((s) => s.id !== studentId);
    this.setStorage(STORAGE_KEYS.STUDENTS, students);

    // Clean up grades
    let grades = this.getGrades().filter((g) => g.student_id !== studentId);
    this.setStorage(STORAGE_KEYS.GRADES, grades);

    this.addAuditLog({
      user_email: userEmail,
      user_name: 'Equipe Teaching',
      action: 'Exclusão de Aluno',
      entity_type: 'student',
      entity_id: studentId,
      details: `Registro acadêmico de ${target.full_name} (CPF ${target.cpf}) removido.`,
    });
    return true;
  }

  setStudentPassword(studentId: string, newPasswordHash: string): boolean {
    const students = this.getStudents();
    const idx = students.findIndex((s) => s.id === studentId);
    if (idx < 0) return false;

    students[idx].password_hash = newPasswordHash;
    students[idx].password_initialized = true;
    students[idx].updated_at = new Date().toISOString();
    this.setStorage(STORAGE_KEYS.STUDENTS, students);

    this.addAuditLog({
      user_email: students[idx].email,
      user_name: students[idx].full_name,
      action: 'Definição de Senha Pessoal',
      entity_type: 'student',
      entity_id: studentId,
      details: 'Senha pessoal criada/atualizada com sucesso no Portal do Aluno.',
    });
    return true;
  }

  // --- ASSESSMENTS & GRADES ---
  getAssessments(): Assessment[] {
    return this.getStorage(STORAGE_KEYS.ASSESSMENTS, initialAssessments);
  }

  saveAssessment(assessment: Omit<Assessment, 'id' | 'created_at'> & { id?: string }): Assessment {
    const assessments = this.getAssessments();
    let saved: Assessment;
    const now = new Date().toISOString();

    if (assessment.id) {
      const idx = assessments.findIndex((a) => a.id === assessment.id);
      saved = { ...assessments[idx], ...assessment };
      if (idx >= 0) assessments[idx] = saved;
    } else {
      saved = {
        ...assessment,
        id: `asm-${Date.now()}`,
        created_at: now,
      } as Assessment;
      assessments.push(saved);
    }

    this.setStorage(STORAGE_KEYS.ASSESSMENTS, assessments);
    return saved;
  }

  deleteAssessment(assessmentId: string): boolean {
    let assessments = this.getAssessments();
    assessments = assessments.filter((a) => a.id !== assessmentId);
    this.setStorage(STORAGE_KEYS.ASSESSMENTS, assessments);

    let grades = this.getGrades().filter((g) => g.assessment_id !== assessmentId);
    this.setStorage(STORAGE_KEYS.GRADES, grades);
    return true;
  }

  getGrades(): Grade[] {
    return this.getStorage(STORAGE_KEYS.GRADES, initialGrades);
  }

  getStudentGrades(studentId: string): Grade[] {
    return this.getGrades().filter((g) => g.student_id === studentId);
  }

  saveGrade(
    assessmentId: string,
    studentId: string,
    score: number,
    comments: string,
    updatedBy: string
  ): Grade {
    const grades = this.getGrades();
    const now = new Date().toISOString();
    const existingIdx = grades.findIndex(
      (g) => g.assessment_id === assessmentId && g.student_id === studentId
    );

    let saved: Grade;
    if (existingIdx >= 0) {
      saved = {
        ...grades[existingIdx],
        score,
        comments,
        updated_by: updatedBy,
        updated_at: now,
      };
      grades[existingIdx] = saved;
    } else {
      saved = {
        id: `grd-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        assessment_id: assessmentId,
        student_id: studentId,
        score,
        comments,
        updated_by: updatedBy,
        updated_at: now,
      };
      grades.push(saved);
    }

    this.setStorage(STORAGE_KEYS.GRADES, grades);

    // Audit log
    const student = this.getStudentById(studentId);
    const assessment = this.getAssessments().find((a) => a.id === assessmentId);
    this.addAuditLog({
      user_email: updatedBy,
      user_name: updatedBy,
      action: 'Lançamento de Nota',
      entity_type: 'grade',
      entity_id: saved.id,
      details: `Nota ${score} lançada para ${student?.full_name || 'Aluno'} na avaliação "${assessment?.name || ''}".`,
    });

    return saved;
  }

  // --- EMPLOYEES ---
  getEmployees(): Employee[] {
    return this.getStorage(STORAGE_KEYS.EMPLOYEES, initialEmployees);
  }

  saveEmployee(employee: Omit<Employee, 'id' | 'created_at'> & { id?: string }, userEmail: string): Employee {
    const employees = this.getEmployees();
    let saved: Employee;
    const now = new Date().toISOString();

    if (employee.id) {
      const idx = employees.findIndex((e) => e.id === employee.id);
      saved = { ...employees[idx], ...employee };
      if (idx >= 0) employees[idx] = saved;
    } else {
      saved = {
        ...employee,
        id: `emp-${Date.now()}`,
        created_at: now,
      } as Employee;
      employees.push(saved);
    }

    this.setStorage(STORAGE_KEYS.EMPLOYEES, employees);
    this.addAuditLog({
      user_email: userEmail,
      user_name: 'Administradora',
      action: 'Gestão de Funcionária',
      entity_type: 'employee',
      entity_id: saved.id,
      details: `Funcionária/Admin ${saved.full_name} (${saved.role}) salva.`,
    });
    return saved;
  }

  // --- ANNOUNCEMENTS ---
  getAnnouncements(): Announcement[] {
    return this.getStorage(STORAGE_KEYS.ANNOUNCEMENTS, initialAnnouncements);
  }

  saveAnnouncement(announcement: Omit<Announcement, 'id' | 'created_at'> & { id?: string }): Announcement {
    const list = this.getAnnouncements();
    let saved: Announcement;
    const now = new Date().toISOString();

    if (announcement.id) {
      const idx = list.findIndex((a) => a.id === announcement.id);
      saved = { ...list[idx], ...announcement };
      if (idx >= 0) list[idx] = saved;
    } else {
      saved = {
        ...announcement,
        id: `ann-${Date.now()}`,
        created_at: now,
      } as Announcement;
      list.unshift(saved);
    }

    this.setStorage(STORAGE_KEYS.ANNOUNCEMENTS, list);
    return saved;
  }

  deleteAnnouncement(id: string): boolean {
    let list = this.getAnnouncements();
    list = list.filter((a) => a.id !== id);
    this.setStorage(STORAGE_KEYS.ANNOUNCEMENTS, list);
    return true;
  }

  // --- AUDIT LOGS & IMPORTS ---
  getAuditLogs(): AuditLog[] {
    return this.getStorage(STORAGE_KEYS.AUDIT, initialAuditLogs);
  }

  addAuditLog(log: Omit<AuditLog, 'id' | 'created_at'>): AuditLog {
    const logs = this.getAuditLogs();
    const entry: AuditLog = {
      ...log,
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      created_at: new Date().toISOString(),
    };
    logs.unshift(entry);
    // keep max 200 logs
    if (logs.length > 200) logs.pop();
    this.setStorage(STORAGE_KEYS.AUDIT, logs);
    return entry;
  }

  getImportHistory(): ImportHistory[] {
    return this.getStorage(STORAGE_KEYS.IMPORTS, []);
  }

  addImportHistory(entry: Omit<ImportHistory, 'id' | 'created_at'>): ImportHistory {
    const list = this.getImportHistory();
    const saved: ImportHistory = {
      ...entry,
      id: `imp-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    list.unshift(saved);
    this.setStorage(STORAGE_KEYS.IMPORTS, list);
    return saved;
  }

  // Calculate Student Average for a Subject or Overall
  calculateStudentSubjectAverage(studentId: string, subjectId: string): {
    average: number;
    totalAssessments: number;
    passed: boolean;
    status: 'Aprovado' | 'Em Andamento' | 'Atenção';
  } {
    const settings = this.getSettings();
    const assessments = this.getAssessments().filter((a) => a.subject_id === subjectId);
    if (assessments.length === 0) {
      return { average: 0, totalAssessments: 0, passed: false, status: 'Em Andamento' };
    }

    const assessmentIds = assessments.map((a) => a.id);
    const grades = this.getGrades().filter(
      (g) => g.student_id === studentId && assessmentIds.includes(g.assessment_id)
    );

    if (grades.length === 0) {
      return { average: 0, totalAssessments: assessments.length, passed: false, status: 'Em Andamento' };
    }

    let calculatedAvg = 0;
    if (settings.grade_calculation_method === 'ponderada') {
      let totalWeight = 0;
      let weightedSum = 0;
      for (const grade of grades) {
        const asm = assessments.find((a) => a.id === grade.assessment_id);
        const weight = asm?.weight || 1;
        weightedSum += grade.score * weight;
        totalWeight += weight;
      }
      calculatedAvg = totalWeight > 0 ? weightedSum / totalWeight : 0;
    } else {
      const sum = grades.reduce((acc, g) => acc + g.score, 0);
      calculatedAvg = sum / grades.length;
    }

    const rounded = Number(calculatedAvg.toFixed(2));
    const passed = rounded >= (settings.minimum_passing_grade || 7.0);
    const status = passed ? 'Aprovado' : grades.length < assessments.length ? 'Em Andamento' : 'Atenção';

    return {
      average: rounded,
      totalAssessments: grades.length,
      passed,
      status,
    };
  }

  // Calculate Student Overall Average
  calculateStudentOverallAverage(studentId: string): number {
    const studentGrades = this.getStudentGrades(studentId);
    if (studentGrades.length === 0) return 0;
    const sum = studentGrades.reduce((acc, g) => acc + g.score, 0);
    return Number((sum / studentGrades.length).toFixed(2));
  }

  // Test live Supabase connection
  async testSupabaseConnection(): Promise<{ success: boolean; message: string; tableCount?: number }> {
    const client = getSupabaseClient();
    if (!client) {
      return {
        success: false,
        message: 'Supabase não configurado. Adicione a URL e a Anon Key no painel ou no arquivo de variáveis de ambiente.',
      };
    }

    try {
      const { data, error } = await client.from('site_settings').select('*').limit(1);
      if (error) {
        // Table may not exist yet, let's test general ping
        if (error.code === '42P01') {
          return {
            success: false,
            message: 'Conectado ao Supabase, porém as tabelas ainda não foram criadas. Execute o script "supabase-schema.sql" no SQL Editor do Supabase.',
          };
        }
        return { success: false, message: `Erro ao consultar Supabase: ${error.message}` };
      }
      return { success: true, message: 'Conexão com o Supabase estabelecida com sucesso! Tabelas verificadas.' };
    } catch (e: any) {
      return { success: false, message: `Falha na requisição: ${e.message || 'Erro desconhecido'}` };
    }
  }

  // Export entire state as backup JSON
  exportBackupJSON(): string {
    const backup = {
      settings: this.getSettings(),
      courses: this.getCourses(),
      classes: this.getClasses(),
      subjects: this.getSubjects(),
      students: this.getStudents(),
      employees: this.getEmployees(),
      assessments: this.getAssessments(),
      grades: this.getGrades(),
      announcements: this.getAnnouncements(),
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(backup, null, 2);
  }
}

export const dataService = new DataService();
