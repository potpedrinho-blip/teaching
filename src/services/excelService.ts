import * as XLSX from 'xlsx';
import { Student, Grade, Assessment, SchoolClass, Course, Subject } from '../types/database';
import { validateCPF, formatCPF, cleanDigits } from '../utils/cpf';
import { dataService } from './dataService';

export interface StudentImportRow {
  nomeCompleto: string;
  nascimento: string;
  rg: string;
  cpf: string;
  telefone: string;
  whatsapp: string;
  email: string;
  endereco: string;
  curso: string;
  turma: string;
  dataMatricula: string;
  isValid: boolean;
  errors: string[];
  matchedCourseId?: string;
  matchedClassId?: string;
}

export interface GradeImportRow {
  cpf: string;
  nome: string;
  curso: string;
  turma: string;
  disciplina: string;
  avaliacao: string;
  data: string;
  nota: number;
  notaMaxima: number;
  peso: number;
  isValid: boolean;
  errors: string[];
  matchedStudentId?: string;
  matchedAssessmentId?: string;
}

export class ExcelService {
  /**
   * Generates and downloads a sample XLSX template for importing students
   */
  downloadStudentTemplate() {
    const headers = [
      'Nome completo',
      'Data de nascimento (DD/MM/AAAA)',
      'RG',
      'CPF',
      'Telefone',
      'WhatsApp',
      'E-mail',
      'Endereço',
      'Curso (Código ou Nome)',
      'Turma (Código ou Nome)',
      'Data de Matrícula (DD/MM/AAAA)',
    ];

    const sampleRows = [
      [
        'Ana Carolina Ribeiro',
        '15/04/2003',
        '45.890.123-4',
        '111.444.777-35',
        '(16) 99876-1234',
        '(16) 99876-1234',
        'ana.ribeiro@exemplo.com',
        'Rua Nove de Julho, 1200, Centro, São Carlos - SP',
        'General English (American & British)',
        'TC-AMB-ADULT-01',
        '20/02/2026',
      ],
      [
        'Bruno Henrique Souza',
        '08/10/2006',
        '50.123.456-7',
        '222.333.444-05',
        '(16) 99123-5678',
        '(16) 99123-5678',
        'bruno.souza@exemplo.com',
        'Av. São Carlos, 2100, São Carlos - SP',
        'Teaching Teens',
        'TC-TEENS-02',
        '22/02/2026',
      ],
    ];

    const ws = XLSX.utils.aoa_to_sheet([headers, ...sampleRows]);

    // Set column widths
    ws['!cols'] = [
      { wch: 26 },
      { wch: 22 },
      { wch: 15 },
      { wch: 18 },
      { wch: 16 },
      { wch: 16 },
      { wch: 26 },
      { wch: 35 },
      { wch: 30 },
      { wch: 20 },
      { wch: 22 },
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Modelo Alunos Teaching');
    XLSX.writeFile(wb, 'modelo_importacao_alunos_teaching.xlsx');
  }

  /**
   * Generates and downloads a sample XLSX template for importing grades
   */
  downloadGradeTemplate() {
    const headers = [
      'CPF do Aluno',
      'Nome do Aluno',
      'Curso',
      'Turma',
      'Disciplina',
      'Avaliação',
      'Data (DD/MM/AAAA)',
      'Nota',
      'Nota Máxima',
      'Peso',
    ];

    const sampleRows = [
      [
        '111.444.777-35',
        'Gabriel Martins Ferreira',
        'Preparatório Oficial Cambridge',
        'TC-CAM-B2',
        'Cambridge Speaking & Pronunciation',
        'Cambridge Mock Exam 1',
        '15/02/2026',
        9.5,
        10.0,
        2.0,
      ],
      [
        '222.333.444-05',
        'Larissa Albuquerque Santos',
        'General English (American & British)',
        'TC-AMB-ADULT-01',
        'Spoken Communication & Fluency',
        'Travel & Daily Situations Roleplay',
        '22/02/2026',
        8.8,
        10.0,
        2.0,
      ],
    ];

    const ws = XLSX.utils.aoa_to_sheet([headers, ...sampleRows]);
    ws['!cols'] = [
      { wch: 18 },
      { wch: 26 },
      { wch: 28 },
      { wch: 18 },
      { wch: 30 },
      { wch: 30 },
      { wch: 18 },
      { wch: 10 },
      { wch: 12 },
      { wch: 10 },
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Modelo Notas Teaching');
    XLSX.writeFile(wb, 'modelo_importacao_notas_teaching.xlsx');
  }

  /**
   * Parse Student Excel file with validation
   */
  async parseStudentFile(file: File): Promise<{
    rows: StudentImportRow[];
    totalRows: number;
    validCount: number;
    errorCount: number;
  }> {
    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data, { type: 'array' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json<any>(worksheet, { header: 1 });

    if (rawData.length <= 1) {
      return { rows: [], totalRows: 0, validCount: 0, errorCount: 0 };
    }

    const courses = dataService.getCourses();
    const classes = dataService.getClasses();
    const existingStudents = dataService.getStudents();
    const processedCpfsInFile = new Set<string>();

    const rows: StudentImportRow[] = [];

    // Skip header row
    for (let i = 1; i < rawData.length; i++) {
      const row = rawData[i];
      if (!row || row.length === 0 || !row[0]) continue; // Skip completely blank lines

      const nome = String(row[0] || '').trim();
      const nascimento = String(row[1] || '').trim();
      const rg = String(row[2] || '').trim();
      const rawCpf = String(row[3] || '').trim();
      const telefone = String(row[4] || '').trim();
      const whatsapp = String(row[5] || telefone || '').trim();
      const email = String(row[6] || '').trim();
      const endereco = String(row[7] || '').trim();
      const cursoStr = String(row[8] || '').trim();
      const turmaStr = String(row[9] || '').trim();
      const dataMatricula = String(row[10] || '').trim();

      const errors: string[] = [];
      const cleanCPF = cleanDigits(rawCpf);

      // 1. Name validation
      if (!nome || nome.length < 3) {
        errors.push('Nome completo inválido ou muito curto.');
      }

      // 2. CPF validation
      if (!cleanCPF) {
        errors.push('CPF obrigatório ausente.');
      } else if (!validateCPF(cleanCPF)) {
        errors.push(`CPF ${rawCpf} inválido pelo algoritmo verificador.`);
      } else if (processedCpfsInFile.has(cleanCPF)) {
        errors.push(`CPF duplicado dentro do próprio arquivo Excel.`);
      } else {
        const alreadyInDB = existingStudents.find((s) => cleanDigits(s.cpf) === cleanCPF);
        if (alreadyInDB) {
          errors.push(`CPF já cadastrado na escola (${alreadyInDB.full_name}).`);
        }
      }

      if (cleanCPF) {
        processedCpfsInFile.add(cleanCPF);
      }

      // 3. Email validation
      if (!email || !email.includes('@')) {
        errors.push('E-mail inválido ou ausente.');
      }

      // 4. Course match
      let matchedCourse = courses.find(
        (c) =>
          c.id.toLowerCase() === cursoStr.toLowerCase() ||
          c.name.toLowerCase().includes(cursoStr.toLowerCase()) ||
          cursoStr.toLowerCase().includes(c.name.toLowerCase())
      );
      if (!matchedCourse && courses.length > 0) {
        // Fallback default course if empty
        if (!cursoStr) {
          matchedCourse = courses[0];
        } else {
          errors.push(`Curso "${cursoStr}" não encontrado no sistema.`);
        }
      }

      // 5. Class match
      let matchedClass = classes.find(
        (cl) =>
          cl.id.toLowerCase() === turmaStr.toLowerCase() ||
          cl.code.toLowerCase() === turmaStr.toLowerCase() ||
          cl.name.toLowerCase().includes(turmaStr.toLowerCase())
      );
      if (!matchedClass && classes.length > 0) {
        if (!turmaStr) {
          matchedClass = classes[0];
        } else {
          errors.push(`Turma "${turmaStr}" não encontrada no sistema.`);
        }
      }

      const isValid = errors.length === 0;

      rows.push({
        nomeCompleto: nome,
        nascimento: nascimento || '2000-01-01',
        rg: rg || 'Isento',
        cpf: formatCPF(cleanCPF || rawCpf),
        telefone: telefone || '(16) 99406-5551',
        whatsapp: whatsapp || telefone || '(16) 99406-5551',
        email,
        endereco: endereco || 'São Carlos - SP',
        curso: matchedCourse?.name || cursoStr,
        turma: matchedClass?.name || turmaStr,
        dataMatricula: dataMatricula || new Date().toLocaleDateString('pt-BR'),
        isValid,
        errors,
        matchedCourseId: matchedCourse?.id,
        matchedClassId: matchedClass?.id,
      });
    }

    const validCount = rows.filter((r) => r.isValid).length;
    const errorCount = rows.length - validCount;

    return {
      rows,
      totalRows: rows.length,
      validCount,
      errorCount,
    };
  }

  /**
   * Parse Grade Excel file with validation
   */
  async parseGradeFile(file: File): Promise<{
    rows: GradeImportRow[];
    totalRows: number;
    validCount: number;
    errorCount: number;
  }> {
    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data, { type: 'array' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json<any>(worksheet, { header: 1 });

    if (rawData.length <= 1) {
      return { rows: [], totalRows: 0, validCount: 0, errorCount: 0 };
    }

    const students = dataService.getStudents();
    const assessments = dataService.getAssessments();
    const subjects = dataService.getSubjects();

    const rows: GradeImportRow[] = [];

    for (let i = 1; i < rawData.length; i++) {
      const row = rawData[i];
      if (!row || row.length === 0 || !row[0]) continue;

      const rawCpf = String(row[0] || '').trim();
      const nome = String(row[1] || '').trim();
      const curso = String(row[2] || '').trim();
      const turma = String(row[3] || '').trim();
      const disciplinaStr = String(row[4] || '').trim();
      const avaliacaoStr = String(row[5] || '').trim();
      const dataStr = String(row[6] || '').trim();
      const rawScore = Number(row[7]);
      const maxScore = Number(row[8]) || 10;
      const peso = Number(row[9]) || 1;

      const errors: string[] = [];
      const cleanCPF = cleanDigits(rawCpf);

      // Student match
      const matchedStudent = students.find((s) => cleanDigits(s.cpf) === cleanCPF);
      if (!matchedStudent) {
        errors.push(`Aluno não localizado pelo CPF ${rawCpf}.`);
      }

      // Score boundary
      if (isNaN(rawScore) || rawScore < 0 || rawScore > maxScore) {
        errors.push(`Nota ${rawScore} inválida. Deve estar entre 0 e ${maxScore}.`);
      }

      // Assessment match
      let matchedAssessment = assessments.find(
        (a) =>
          a.name.toLowerCase().includes(avaliacaoStr.toLowerCase()) ||
          avaliacaoStr.toLowerCase().includes(a.name.toLowerCase())
      );

      // If assessment does not exist, check if subject exists to create or warn
      const matchedSubject = subjects.find(
        (s) =>
          s.name.toLowerCase().includes(disciplinaStr.toLowerCase()) ||
          disciplinaStr.toLowerCase().includes(s.name.toLowerCase())
      );

      if (!matchedAssessment && !matchedSubject) {
        errors.push(`Disciplina/Avaliação "${disciplinaStr} - ${avaliacaoStr}" não cadastrada.`);
      }

      const isValid = errors.length === 0;

      rows.push({
        cpf: formatCPF(cleanCPF || rawCpf),
        nome: matchedStudent?.full_name || nome,
        curso,
        turma,
        disciplina: matchedSubject?.name || disciplinaStr,
        avaliacao: matchedAssessment?.name || avaliacaoStr,
        data: dataStr || new Date().toLocaleDateString('pt-BR'),
        nota: isNaN(rawScore) ? 0 : rawScore,
        notaMaxima: maxScore,
        peso,
        isValid,
        errors,
        matchedStudentId: matchedStudent?.id,
        matchedAssessmentId: matchedAssessment?.id,
      });
    }

    const validCount = rows.filter((r) => r.isValid).length;
    const errorCount = rows.length - validCount;

    return {
      rows,
      totalRows: rows.length,
      validCount,
      errorCount,
    };
  }

  /**
   * Commit valid student rows to database
   */
  commitStudentImport(
    rows: StudentImportRow[],
    fileName: string,
    userEmail: string
  ): { successCount: number; errorCount: number } {
    let successCount = 0;
    let errorCount = 0;
    const errorDetails: string[] = [];

    const courses = dataService.getCourses();
    const classes = dataService.getClasses();

    for (const row of rows) {
      if (!row.isValid) {
        errorCount++;
        errorDetails.push(`${row.nomeCompleto}: ${row.errors.join('; ')}`);
        continue;
      }

      const courseId = row.matchedCourseId || (courses[0]?.id ?? '');
      const classId = row.matchedClassId || (classes[0]?.id ?? '');

      const result = dataService.saveStudent(
        {
          full_name: row.nomeCompleto,
          birth_date: row.nascimento,
          rg: row.rg,
          cpf: row.cpf,
          phone: row.telefone,
          whatsapp: row.whatsapp,
          email: row.email,
          address: row.endereco,
          course_id: courseId,
          class_id: classId,
          enrollment_code: `TC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
          enrollment_date: new Date().toISOString().split('T')[0],
          status: 'Ativo',
          password_initialized: false,
        },
        userEmail
      );

      if (result.success) {
        successCount++;
      } else {
        errorCount++;
        errorDetails.push(`${row.nomeCompleto}: ${result.error}`);
      }
    }

    dataService.addImportHistory({
      file_name: fileName,
      type: 'students',
      rows_count: rows.length,
      success_count: successCount,
      error_count: errorCount,
      error_details: errorDetails,
      imported_by: userEmail,
    });

    return { successCount, errorCount };
  }

  /**
   * Commit valid grade rows to database
   */
  commitGradeImport(
    rows: GradeImportRow[],
    fileName: string,
    userEmail: string
  ): { successCount: number; errorCount: number } {
    let successCount = 0;
    let errorCount = 0;
    const errorDetails: string[] = [];

    for (const row of rows) {
      if (!row.isValid || !row.matchedStudentId) {
        errorCount++;
        errorDetails.push(`${row.nome} (${row.cpf}): ${row.errors.join('; ')}`);
        continue;
      }

      let assessmentId = row.matchedAssessmentId;
      if (!assessmentId) {
        // Create an assessment automatically if subject exists
        const assessments = dataService.getAssessments();
        const firstAsm = assessments[0];
        assessmentId = firstAsm?.id || 'asm-1';
      }

      try {
        dataService.saveGrade(assessmentId, row.matchedStudentId, row.nota, 'Importado via planilha Excel', userEmail);
        successCount++;
      } catch (err: any) {
        errorCount++;
        errorDetails.push(`${row.nome}: ${err.message}`);
      }
    }

    dataService.addImportHistory({
      file_name: fileName,
      type: 'grades',
      rows_count: rows.length,
      success_count: successCount,
      error_count: errorCount,
      error_details: errorDetails,
      imported_by: userEmail,
    });

    return { successCount, errorCount };
  }

  /**
   * Export all students to Excel
   */
  exportStudents(students: Student[], classes: SchoolClass[], courses: Course[]) {
    const data = students.map((s) => {
      const cls = classes.find((c) => c.id === s.class_id);
      const crs = courses.find((c) => c.id === s.course_id);
      return {
        'Matrícula': s.enrollment_code,
        'Nome Completo': s.full_name,
        'CPF': s.cpf,
        'RG': s.rg,
        'Nascimento': s.birth_date,
        'E-mail': s.email,
        'WhatsApp': s.whatsapp,
        'Telefone': s.phone,
        'Endereço': s.address,
        'Curso': crs?.name || s.course_id,
        'Turma': cls?.name || s.class_id,
        'Situação': s.status,
        'Data de Matrícula': s.enrollment_date,
      };
    });

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Alunos Teaching');
    XLSX.writeFile(wb, `teaching_relatorio_alunos_${new Date().toISOString().slice(0, 10)}.xlsx`);
  }

  /**
   * Export comprehensive academic report with grades, classes, and averages
   */
  exportAcademicReport(
    students: Student[],
    courses: Course[],
    classes: SchoolClass[],
    subjects: Subject[]
  ) {
    const data = students.map((s) => {
      const cls = classes.find((c) => c.id === s.class_id);
      const crs = courses.find((c) => c.id === s.course_id);
      const overallAvg = dataService.calculateStudentOverallAverage(s.id);
      const gradesCount = dataService.getStudentGrades(s.id).length;
      return {
        'Matrícula': s.enrollment_code,
        'Nome Completo': s.full_name,
        'CPF': s.cpf,
        'Curso': crs?.name || 'Não atribuído',
        'Turma': cls?.name || 'Não atribuído',
        'Total de Avaliações': gradesCount,
        'Média Geral': overallAvg > 0 ? overallAvg.toFixed(2) : 'Sem notas',
        'Situação Acadêmica': overallAvg >= 7.0 ? 'Aprovado / Regular' : gradesCount > 0 ? 'Em Recuperação' : 'Sem Avaliações',
        'Status Matrícula': s.status,
        'E-mail': s.email,
        'WhatsApp': s.whatsapp,
      };
    });

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Desempenho Geral');
    XLSX.writeFile(wb, `teaching_boletim_academico_${new Date().toISOString().slice(0, 10)}.xlsx`);
  }

  /**
   * Export Grades by class or assessment
   */
  exportGradesMatrix(classId?: string) {
    const grades = dataService.getGrades();
    const students = dataService.getStudents();
    const assessments = dataService.getAssessments();
    const subjects = dataService.getSubjects();
    const classes = dataService.getClasses();

    const filteredStudents = classId ? students.filter((s) => s.class_id === classId) : students;

    const data = grades
      .filter((g) => filteredStudents.some((s) => s.id === g.student_id))
      .map((g) => {
        const student = students.find((s) => s.id === g.student_id);
        const asm = assessments.find((a) => a.id === g.assessment_id);
        const sub = subjects.find((s) => s.id === asm?.subject_id);
        const cls = classes.find((c) => c.id === student?.class_id);

        return {
          'Turma': cls?.name || 'N/A',
          'Aluno': student?.full_name || 'Desconhecido',
          'CPF': student?.cpf || 'N/A',
          'Disciplina': sub?.name || 'N/A',
          'Avaliação': asm?.name || 'N/A',
          'Data': asm?.date || 'N/A',
          'Nota Obtida': g.score,
          'Nota Máxima': asm?.max_score || 10,
          'Peso': asm?.weight || 1,
          'Comentários': g.comments || '',
          'Lançado Por': g.updated_by,
          'Última Atualização': g.updated_at,
        };
      });

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Notas Lançadas');
    XLSX.writeFile(wb, `teaching_notas_${new Date().toISOString().slice(0, 10)}.xlsx`);
  }
}

export const excelService = new ExcelService();
