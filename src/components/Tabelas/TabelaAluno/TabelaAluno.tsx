import { useEffect, useState } from 'react';
import AlunoRequests from '../../../fetch/AlunoRequests';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import FormAluno from '../../Formularios/FormAluno/FormAlunos';
import estilo from './TabelaAluno.module.css';

function TabelaAluno() {
    const [alunos, setAlunos] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    const paginatorLeft = <Button type="button" icon="pi pi-refresh" text />;
    const paginatorRight = <Button type="button" icon="pi pi-download" text />;

    useEffect(() => {
        const fetchAlunos = async () => {
            try {
                const aluno = await AlunoRequests.listarAlunos();

                if (aluno && Array.isArray(aluno)) {
                    aluno.forEach((e: any) => {
                        if (e.dataNascimento) {
                            e.dataNascimento = new Date(e.dataNascimento).toLocaleDateString('pt-BR');
                        }
                    });
                    setAlunos(alunos);
                } else {
                    setAlunos([]);
                }
            } catch (error) {
                console.error(`Erro ao chamar a API: ${error}`);
            }
        };
        fetchAlunos();
    }, []);

    return (
        <div className={estilo.card}>
            <DataTable
                value={alunos}
                paginator
                rows={5}
                rowsPerPageOptions={[5, 10, 25, 50]}
                tableStyle={{ minWidth: '50rem' }}
                paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                currentPageReportTemplate="{first} a {last} de {totalRecords}"
                paginatorLeft={paginatorLeft}
                paginatorRight={paginatorRight}
                className={estilo['p-datatable']}
            >
                <Column field="nome" header="Nome" style={{ width: '16%' }} />
                <Column field="sobrenome" header="Sobrenome" style={{ width: '16%' }} />
                <Column field="cpf" header="CPF" style={{ width: '16%' }} />
                <Column field="dataNascimento" header="Data Nascimento" style={{ width: '16%' }} />
                <Column field="email" header="E-mail" style={{ width: '18%' }} />
                <Column field="telefone" header="Telefone" style={{ width: '18%' }} />
            </DataTable>

            <div className={estilo.cadastrarAlunoBtn}>
                <Button 
                    label="CADASTRAR ALUNO" 
                    icon="pi pi-user-plus" 
                    onClick={() => setMostrarFormulario(prev => !prev)} 
                    className={estilo['p-button']}
                />
            </div>

            {mostrarFormulario && (
                <div style={{ marginTop: '30px' }}>
                    <FormAluno onClose={() => setMostrarFormulario(false)} />
                </div>
            )}
        </div>
    );
}

export default TabelaAluno;
