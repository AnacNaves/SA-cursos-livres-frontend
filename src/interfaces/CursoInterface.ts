/**
 * Interface para representar os dados do curso recebidos da API
 */
interface CursoDTO {
    idCurso?: number;      // ID do curso (opcional)
    nome?: string;         // Nome do curso
    tipo?: string;         // Tipo do curso (ex: técnico, graduação, pós-graduação)
    duracao?: string;      // Duração do curso (ex: "2 anos", "4 semestres")
    turno?: string;        // Turno do curso (ex: "matutino", "vespertino", "noturno")
}

export default CursoDTO;
