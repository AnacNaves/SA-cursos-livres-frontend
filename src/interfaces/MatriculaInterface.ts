/**
 * Interface para representar uma matrícula de aluno em um curso
 */
interface MatriculaDTO {
    idMatricula?: number;          // ID da matrícula (opcional)
    idAluno?: number;              // ID do aluno
    idCurso?: number;              // ID do curso
    dataMatricula?: string;        // Data da matrícula (ISO 8601)
    status?: string;               // Status da matrícula (ex: "ativa", "cancelada")

    aluno?: {
        nome?: string;             // Nome do aluno
        sobrenome?: string;        // Sobrenome do aluno
        cpf?: string;              // CPF do aluno
        dataNascimento?: string;   // Data de nascimento (ISO 8601)
        email?: string;            // Email do aluno
        telefone?: string;         // Telefone do aluno
    };

    curso?: {
        nome?: string;             // Nome do curso
        tipo?: string;             // Tipo do curso
        duracao?: string;          // Duração do curso
        turno?: string;            // Turno do curso
    };
}

export default MatriculaDTO;
