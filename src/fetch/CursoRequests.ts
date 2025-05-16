import { SERVER_CFG } from "../appConfig";
import CursoDTO from '../interfaces/CursoInterface';

export class CursoRequests {

    private serverURL: string;
    private routeListaCursos: string;
    private routeCadastrarCurso: string;
    private routeAtualizaCurso: string;
    private routeRemoveCurso: string;

    constructor() {
        this.serverURL = SERVER_CFG.SERVER_URL;
        this.routeListaCursos = '/lista/cursos';
        this.routeCadastrarCurso = '/novo/curso';
        this.routeAtualizaCurso = '/atualiza/curso';
        this.routeRemoveCurso = '/remove/curso';
    }

    /**
     * Método que faz uma requisição à API para buscar a lista de cursos cadastrados
     * @returns Retorna um array de CursoDTO ou null em caso de erro
     */
    async listarCursos(): Promise<CursoDTO[] | null> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeListaCursos}`);

            if (respostaAPI.ok) {
                const listaDeCursos: CursoDTO[] = await respostaAPI.json();
                return listaDeCursos;
            }

            return null;
        } catch (error) {
            console.error(`Erro ao fazer a consulta de cursos: ${error}`);
            return null;
        }
    }

    /**
     * Envia os dados do formulário curso para a API
     * @param formCurso Objeto com os valores do formulário
     * @returns **true** se cadastro com sucesso, **false** se falha
     */
    async enviaFormularioCurso(formCurso: CursoDTO): Promise<boolean> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeCadastrarCurso}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formCurso)
            });

            if(!respostaAPI.ok) {
                throw new Error('Erro ao fazer requisição com o servidor.');
            }

            return true;
        } catch (error) {
            console.error(`Erro ao enviar o formulário. ${error}`);
            return false;
        }
    }
}

export default new CursoRequests();
