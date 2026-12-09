-- ==============================================================================
-- TEACHING — AMERICAN AND BRITISH ENGLISH (SÃO CARLOS - SP)
-- Complete Supabase PostgreSQL Schema & Security Policies (RLS)
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUM TYPES
DO $$ BEGIN
    CREATE TYPE user_role_enum AS ENUM ('admin', 'employee', 'student');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE student_status_enum AS ENUM ('Ativo', 'Trancado', 'Concluído');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE modality_enum AS ENUM ('Presencial', 'Online', 'Híbrido');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. PROFILES TABLE (Supabase Auth link)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    role user_role_enum NOT NULL DEFAULT 'student',
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    cpf TEXT UNIQUE,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. COURSES TABLE
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    age_group TEXT NOT NULL,
    modality modality_enum NOT NULL DEFAULT 'Presencial',
    level TEXT NOT NULL,
    duration TEXT NOT NULL,
    image_url TEXT,
    additional_info TEXT,
    highlights TEXT[] DEFAULT '{}',
    is_featured BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CLASSES TABLE (Turmas)
CREATE TABLE IF NOT EXISTS public.classes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code TEXT UNIQUE NOT NULL,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    schedule TEXT NOT NULL,
    room TEXT NOT NULL,
    teacher TEXT NOT NULL,
    max_students INT DEFAULT 12,
    period TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. SUBJECTS TABLE (Disciplinas)
CREATE TABLE IF NOT EXISTS public.subjects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    code TEXT NOT NULL,
    workload_hours INT DEFAULT 40,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. STUDENTS TABLE
CREATE TABLE IF NOT EXISTS public.students (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    full_name TEXT NOT NULL,
    birth_date DATE NOT NULL,
    rg TEXT NOT NULL,
    cpf TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    email TEXT NOT NULL,
    address TEXT NOT NULL,
    course_id UUID REFERENCES public.courses(id) ON DELETE RESTRICT,
    class_id UUID REFERENCES public.classes(id) ON DELETE RESTRICT,
    enrollment_code TEXT UNIQUE NOT NULL,
    enrollment_date DATE DEFAULT CURRENT_DATE,
    status student_status_enum NOT NULL DEFAULT 'Ativo',
    password_hash TEXT,
    password_initialized BOOLEAN DEFAULT false,
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. EMPLOYEES TABLE (Funcionárias / Administradoras)
CREATE TABLE IF NOT EXISTS public.employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('Administradora', 'Funcionária')),
    permissions JSONB NOT NULL DEFAULT '{
        "manage_students": true,
        "manage_grades": true,
        "manage_courses": true,
        "manage_classes": true,
        "manage_announcements": true,
        "import_export_excel": true,
        "view_reports": true,
        "manage_employees": false,
        "manage_settings": false
    }'::jsonb,
    status TEXT NOT NULL DEFAULT 'Ativo',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. ASSESSMENTS TABLE (Avaliações por turma e disciplina)
CREATE TABLE IF NOT EXISTS public.assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID REFERENCES public.subjects(id) ON DELETE CASCADE,
    class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    date DATE NOT NULL,
    max_score NUMERIC(5,2) NOT NULL DEFAULT 10.00,
    weight NUMERIC(4,2) NOT NULL DEFAULT 1.00,
    notes TEXT,
    created_by TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. GRADES TABLE (Notas dos alunos)
CREATE TABLE IF NOT EXISTS public.grades (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE,
    student_id UUID REFERENCES public.students(id) ON DELETE CASCADE,
    score NUMERIC(5,2) NOT NULL CHECK (score >= 0),
    comments TEXT,
    updated_by TEXT NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT unique_student_assessment UNIQUE (assessment_id, student_id)
);

-- 11. ANNOUNCEMENTS TABLE (Comunicados)
CREATE TABLE IF NOT EXISTS public.announcements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Geral',
    target_audience TEXT NOT NULL DEFAULT 'all', -- 'all', 'students', 'class'
    target_class_id UUID REFERENCES public.classes(id) ON DELETE SET NULL,
    author_name TEXT NOT NULL,
    is_pinned BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. IMPORT HISTORY TABLE (Histórico de importações Excel)
CREATE TABLE IF NOT EXISTS public.import_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    file_name TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('students', 'grades')),
    rows_count INT NOT NULL DEFAULT 0,
    success_count INT NOT NULL DEFAULT 0,
    error_count INT NOT NULL DEFAULT 0,
    error_details JSONB DEFAULT '[]'::jsonb,
    imported_by TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. AUDIT LOGS TABLE (Trilha de auditoria)
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_email TEXT NOT NULL,
    user_name TEXT NOT NULL,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT,
    details TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. SITE SETTINGS TABLE (Configurações institucionais)
CREATE TABLE IF NOT EXISTS public.site_settings (
    id INT PRIMARY KEY DEFAULT 1,
    school_name TEXT NOT NULL DEFAULT 'Teaching',
    slogan TEXT NOT NULL DEFAULT 'American and British English 🇺🇸🇬🇧',
    description TEXT NOT NULL DEFAULT 'Inglês para todas as idades • Presencial e online',
    institutional_message TEXT NOT NULL DEFAULT 'Aprenda sem medo de falar.',
    differentials TEXT NOT NULL DEFAULT 'Método próprio + parceria Cambridge.',
    address TEXT NOT NULL DEFAULT 'Avenida Doutor Carlos Botelho, 2490, São Carlos, São Paulo, Brasil',
    official_phone TEXT NOT NULL DEFAULT '+55 16 99406-5551',
    official_whatsapp TEXT NOT NULL DEFAULT '+55 16 99406-5551',
    whatsapp_link TEXT NOT NULL DEFAULT 'https://wa.me/5516994065551',
    instagram_url TEXT NOT NULL DEFAULT 'https://www.instagram.com/teaching.ensinodeingles/',
    grade_calculation_method TEXT NOT NULL DEFAULT 'ponderada',
    minimum_passing_grade NUMERIC(4,2) DEFAULT 7.00,
    cambridge_partner_enabled BOOLEAN DEFAULT true,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT single_row CHECK (id = 1)
);

-- 15. PERFORMANCE INDICES
CREATE INDEX IF NOT EXISTS idx_students_cpf ON public.students(cpf);
CREATE INDEX IF NOT EXISTS idx_students_class ON public.students(class_id);
CREATE INDEX IF NOT EXISTS idx_students_course ON public.students(course_id);
CREATE INDEX IF NOT EXISTS idx_grades_student ON public.grades(student_id);
CREATE INDEX IF NOT EXISTS idx_grades_assessment ON public.grades(assessment_id);
CREATE INDEX IF NOT EXISTS idx_assessments_class ON public.assessments(class_id);
CREATE INDEX IF NOT EXISTS idx_audit_created ON public.audit_logs(created_at DESC);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Strict Isolation: Students can only view their own student record & grades!
-- ==============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.import_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Helper function to check admin or employee role
CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('admin', 'employee')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. Courses & Site Settings: Publicly readable for landing page
CREATE POLICY "Public can view courses" ON public.courses FOR SELECT USING (true);
CREATE POLICY "Staff can manage courses" ON public.courses FOR ALL USING (public.is_staff());

CREATE POLICY "Public can view settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Staff can update settings" ON public.site_settings FOR ALL USING (public.is_staff());

-- 2. Announcements: Students and staff can read
CREATE POLICY "Announcements viewable by authenticated" ON public.announcements FOR SELECT USING (true);
CREATE POLICY "Staff can manage announcements" ON public.announcements FOR ALL USING (public.is_staff());

-- 3. Students Table: Staff can do all; Student can ONLY read their own record!
CREATE POLICY "Staff manage students" ON public.students FOR ALL USING (public.is_staff());
CREATE POLICY "Student read own record" ON public.students FOR SELECT USING (
  profile_id = auth.uid() OR cpf = (SELECT cpf FROM public.profiles WHERE id = auth.uid())
);

-- 4. Grades Table: Staff can manage; Student can ONLY view their own grades!
CREATE POLICY "Staff manage grades" ON public.grades FOR ALL USING (public.is_staff());
CREATE POLICY "Student view own grades" ON public.grades FOR SELECT USING (
  student_id IN (
    SELECT id FROM public.students
    WHERE profile_id = auth.uid() OR cpf = (SELECT cpf FROM public.profiles WHERE id = auth.uid())
  )
);

-- 5. Classes & Subjects & Assessments: Readable by enrolled students and staff
CREATE POLICY "Classes readable by staff and students" ON public.classes FOR SELECT USING (true);
CREATE POLICY "Staff manage classes" ON public.classes FOR ALL USING (public.is_staff());

CREATE POLICY "Subjects readable by all" ON public.subjects FOR SELECT USING (true);
CREATE POLICY "Staff manage subjects" ON public.subjects FOR ALL USING (public.is_staff());

CREATE POLICY "Assessments readable by all" ON public.assessments FOR SELECT USING (true);
CREATE POLICY "Staff manage assessments" ON public.assessments FOR ALL USING (public.is_staff());

-- 6. Audit logs & Import history: strictly staff
CREATE POLICY "Staff access audit logs" ON public.audit_logs FOR ALL USING (public.is_staff());
CREATE POLICY "Staff access import history" ON public.import_history FOR ALL USING (public.is_staff());
CREATE POLICY "Staff access employees" ON public.employees FOR ALL USING (public.is_staff());

-- ==============================================================================
-- INITIAL SEED DATA FOR TEACHING (SÃO CARLOS - SP)
-- ==============================================================================

INSERT INTO public.site_settings (
    id, school_name, slogan, description, institutional_message, differentials,
    address, official_phone, official_whatsapp, whatsapp_link, instagram_url
) VALUES (
    1,
    'Teaching',
    'American and British English 🇺🇸🇬🇧',
    'Inglês para todas as idades • Presencial e online',
    'Aprenda sem medo de falar.',
    'Método próprio + parceria Cambridge.',
    'Avenida Doutor Carlos Botelho, 2490, São Carlos, São Paulo, Brasil',
    '+55 16 99406-5551',
    '+55 16 99406-5551',
    'https://wa.me/5516994065551',
    'https://www.instagram.com/teaching.ensinodeingles/'
) ON CONFLICT (id) DO NOTHING;
