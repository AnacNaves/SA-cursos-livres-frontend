/**
 * Interface para representar uma matrícula de aluno em um curso
 */
interface MatriculaDTO {
    idMatricula?: number;          // ID da matrícula (opcional)
    idAluno?: number;              // ID do aluno
    idCurso?: number;              // ID do curso
    dataMatricula?: string;        // Data da matrícula (ISO 8601)
    statusMatricula?: string;               // Status da matrícula (ex: "ativa", "cancelada")

    aluno?: {
        idAluno?: number;          // ID do aluno (opcional)
        nomeAluno?: string;             // Nome do aluno
        sobrenomeAluno?: string;        // Sobrenome do aluno
        dataNascimento?: string;   // Data de nascimento do aluno (como string ISO ou data formatada)
        cpfAluno?: string;              // CPF do aluno
        emailAluno?: string;            // E-mail do aluno
        celularAluno?: string;         // Telefone do aluno
    };

    curso?: {
        idCurso?:number;
        nomeCurso?: string;             // Nome do curso
        tipoCurso?: string;             // Tipo do curso
        duracaoCurso?: string;          // Duração do curso
        turnoCurso?: string;            // Turno do curso
    };
}

export default MatriculaDTO;
