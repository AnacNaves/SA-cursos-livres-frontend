import { useEffect, useState } from 'react';
import MatriculaRequests from '../../../fetch/MatriculaRequests';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import FormMatricula from '../../Formularios/FromMatricula/FormMatricula'; // ajuste caminho se precisar
import estilo from './tabelaMatricula.module.css';
import MatriculaDTO from '../../../interfaces/MatriculaInterface';

function TabelaMatricula() {
    const [matriculas, setMatriculas] = useState<MatriculaDTO[]>([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    const paginatorLeft = <Button type="button" icon="pi pi-refresh" text />;
    const paginatorRight = <Button type="button" icon="pi pi-download" text />;

        useEffect(() => {
            const fetchMatriculas = async () => {
                try {
                    const matricula = await MatriculaRequests.listarMatriculas();
    
                    if (matricula && Array.isArray(matricula)) {
                        matricula.forEach((e: any) => {
                            if (e.dataMatricula) {
                                e.dataMatricula = new Date(e.dataMatricula).toLocaleDateString('pt-BR');
                            }
                        });
                        setMatriculas(matricula);
                    } else {
                        setMatriculas([]);
                    }
                } catch (error) {
                    console.error(`Erro ao chamar a API: ${error}`);
                }
            };
            fetchMatriculas();
        }, [matriculas]);

    return (
        <div className={estilo.card}>
            <DataTable
                value={matriculas}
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
                <Column field="idMatricula" header="ID Matrícula" style={{ width: '15%' }} />
                <Column field="idAluno" header="ID Aluno" style={{ width: '20%' }} />
                <Column field="idCurso" header="ID Curso" style={{ width: '20%' }} />
                <Column field="dataMatricula" header="Data Matrícula" style={{ width: '25%' }} />
            </DataTable>

            <div className={estilo.cadastrarMatriculaBtn} style={{ marginTop: '20px', textAlign: 'center' }}>
                <Button
                    label="CADASTRAR MATRÍCULA"
                    icon="pi pi-plus-circle"
                    onClick={() => setMostrarFormulario(prev => !prev)}
                    className={estilo['p-button']}
                />
            </div>

            {mostrarFormulario && (
                <div style={{ marginTop: '30px' }}>
                    <FormMatricula onClose={() => setMostrarFormulario(false)} />
                </div>
            )}
        </div>
    );
}

export default TabelaMatricula;
