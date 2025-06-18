/**
 * Interface para representar os dados do aluno recebidos da API
 */
interface AlunoDTO {
    idAluno?: number;          // ID do aluno (opcional)
    nomeAluno?: string;             // Nome do aluno
    sobrenomeAluno?: string;        // Sobrenome do aluno
    dataNascimento?: Date;   // Data de nascimento do aluno (como string ISO ou data formatada)
    cpfAluno?: string;              // CPF do aluno
    emailAluno?: string;            // E-mail do aluno
    celularAluno?: string;         // Telefone do aluno
}

export default AlunoDTO;



