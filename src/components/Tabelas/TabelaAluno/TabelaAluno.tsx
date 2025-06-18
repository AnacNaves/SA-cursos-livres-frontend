import { useEffect, useState } from 'react';
import AlunoRequests from '../../../fetch/AlunoRequests';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import FormAluno from '../../Formularios/FormAluno/FormAlunos';
import estilo from './TabelaAluno.module.css';
import AlunoDTO from '../../../interfaces/AlunoInterface';

function TabelaAluno() {
    const [alunos, setAlunos] = useState<AlunoDTO[]>([]);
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
                    setAlunos(aluno);
                } else {
                    setAlunos([]);
                }
            } catch (error) {
                console.error(`Erro ao chamar a API: ${error}`);
            }
        };
        fetchAlunos();
    }, [alunos]);

    return (
        <div className={estilo.card}>
            <DataTable value={alunos} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '50rem' }}
                paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                currentPageReportTemplate="{first} to {last} of {totalRecords}" paginatorLeft={paginatorLeft} paginatorRight={paginatorRight}>
                <Column field="nomeAluno" header="Nome" style={{ width: '20%' }}></Column>
                <Column field="sobrenomeAluno" header="Sobrenome" style={{ width: '20%' }}></Column>
                <Column field="emailAluno" header="E-mail" style={{ width: '25%' }}></Column>
                <Column field="dataNascimento" header="Data Nascimeto" style={{ width: '20%' }}></Column>
                <Column field="celularAluno" header="Celular" style={{ width: '35%' }}></Column>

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
