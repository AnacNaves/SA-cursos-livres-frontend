/**
 * Interface para representar os dados do aluno recebidos da API
 */
interface AlunoDTO {
    idAluno?: number;          // ID do aluno (opcional)
    nome?: string;             // Nome do aluno
    sobrenome?: string;        // Sobrenome do aluno
    cpf?: string;              // CPF do aluno
    dataNascimento?: string;   // Data de nascimento do aluno (como string ISO ou data formatada)
    email?: string;            // E-mail do aluno
    telefone?: string;         // Telefone do aluno
}

export default AlunoDTO;
