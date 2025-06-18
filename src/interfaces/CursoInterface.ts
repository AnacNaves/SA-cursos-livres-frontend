/**
 * Interface para representar os dados do curso recebidos da API
 */
interface CursoDTO {
    idCurso?: number;
    nomeCurso?: string;             // Nome do curso
    tipoCurso?: string;             // Tipo do curso
    duracaoCurso?: string;          // Duração do curso
    turnoCurso?: string;            // Turno do curso
}

export default CursoDTO;
