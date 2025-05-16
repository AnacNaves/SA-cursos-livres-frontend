import { SERVER_CFG } from "../appConfig";
import MatriculaDTO from '../interfaces/MatriculaInterface';

export class MatriculaRequests {

    private serverURL: string;
    private routeListaMatricula: string;
    private routeCadastrarMatricula: string;
    private routeAtualizaMatricula: string;
    private routeRemoveMatricula: string;

    constructor() {
        this.serverURL = SERVER_CFG.SERVER_URL;
        this.routeListaMatricula = '/lista/matriculas';
        this.routeCadastrarMatricula = '/novo/matricula';
        this.routeAtualizaMatricula = '/atualiza/matricula';
        this.routeRemoveMatricula = '/remove/matricula';
    }

    /**
     * Método que faz uma requisição à API para buscar a lista de matrículas cadastradas
     * @returns Retorna um array de MatriculaDTO ou null em caso de erro
     */
    async listarMatriculas(): Promise<MatriculaDTO[] | null> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeListaMatricula}`);

            if (respostaAPI.ok) {
                const listaDeMatriculas: MatriculaDTO[] = await respostaAPI.json();
                return listaDeMatriculas;
            }

            return null;
        } catch (error) {
            console.error(`Erro ao fazer a consulta de matrículas: ${error}`);
            return null;
        }
    }

    /**
     * Envia os dados do formulário matrícula para a API
     * @param formMatricula Objeto com os valores do formulário
     * @returns **true** se cadastro com sucesso, **false** se falha
     */
    async enviaFormularioMatricula(formMatricula: MatriculaDTO): Promise<boolean> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeCadastrarMatricula}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formMatricula)
            });

            if (!respostaAPI.ok) {
                throw new Error('Erro ao fazer requisição com o servidor.');
            }

            return true;
        } catch (error) {
            console.error(`Erro ao enviar o formulário. ${error}`);
            return false;
        }
    }
}

export default new MatriculaRequests();
