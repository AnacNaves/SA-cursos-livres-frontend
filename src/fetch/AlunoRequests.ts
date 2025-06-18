import { SERVER_CFG } from '../appConfig';
import AlunoDTO from '../interfaces/AlunoInterface';

/**
 * Classe com a coleção de funções que farão as requisições à API
 * Esta classe representa apenas as requisições da entidade Aluno
 */
class AlunoRequests {

    private serverURL: string;          // Variável para o endereço do servidor
    private routeListaAlunos: string;   // Variável para a rota de listagem de alunos
    private routeCadastraAluno: string; // Variável para a rota de cadastro de aluno
    //private routeAtualizaAluno: string; // Variável para a rota de atualiação de aluno
    //private routeRemoveAluno: string;   // Variável para a rota de remoção do aluno

    constructor() {
        this.serverURL = SERVER_CFG.SERVER_URL;
        this.routeListaAlunos = '/lista/alunos';
        this.routeCadastraAluno = '/novo/aluno';
       // this.routeAtualizaAluno = '/atualiza/aluno';
       // this.routeRemoveAluno = '/remove/aluno';
    }

    /**
     * Método que faz uma requisição à API para buscar a lista de alunos cadastrados
     * @returns Retorna um array de AlunoDTO ou null em caso de erro
     */
    async listarAlunos(): Promise<AlunoDTO[] | null> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeListaAlunos}`);

            console.log(respostaAPI);

            if (respostaAPI.ok) {
                const listaDeAlunos: AlunoDTO[] = await respostaAPI.json();
                
                return listaDeAlunos;
                
            }
            
            return null;
        } catch (error) {
            console.error(`Erro ao fazer a consulta de alunos: ${error}`);
            return null;
        }
    }

    /**
     * Envia os dados do formulário aluno para a API
     * @param formAluno Objeto com os valores do formulário contendo nome, sobrenome, cpf, dataNascimento, email e telefone
     * @returns true se cadastro com sucesso, false se falha
     */
    async enviaFormularioAluno(formAluno: AlunoDTO): Promise<boolean> {
        try {
            const respostaAPI = await fetch(`${this.serverURL}${this.routeCadastraAluno}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formAluno)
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

export default new AlunoRequests();
