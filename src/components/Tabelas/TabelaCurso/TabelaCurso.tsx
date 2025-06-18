import { useEffect, useState } from 'react';
import CursoRequests from '../../../fetch/CursoRequests';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import FormCurso from '../../Formularios/FromCurso/FormCurso'; // ajuste caminho se necessário
import estilo from './TabelaCurso.module.css';
import CursoDTO from '../../../interfaces/CursoInterface';

function TabelaCurso() {
    const [cursos, setCursos] = useState<CursoDTO[]>([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    const paginatorLeft = <Button type="button" icon="pi pi-refresh" text />;
    const paginatorRight = <Button type="button" icon="pi pi-download" text />;

    useEffect(() => {
        const fetchCursos = async () => {
            try {
                const curso = await CursoRequests.listarCursos();

                if (curso && Array.isArray(curso)) {
                    curso.forEach((e: any) => {
                        if (e.tipoCurso) {
                            e.tipoCurso = new String(e.tipoCurso);
                        }
                    });
                    setCursos(curso);
                } else {
                    setCursos([]);
                }
            } catch (error) {
                console.error(`Erro ao chamar a API: ${error}`);
            }
        };
        fetchCursos();
    }, [cursos]);

    return (
        <div className={estilo.card}>
            <DataTable
                value={cursos}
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
                <Column field="nomeCurso" header="Nome" style={{ width: '35%' }} />
                <Column field="tipoCurso" header="Tipo" style={{ width: '35%' }} />
                <Column field="duracaoCurso" header="Duração" style={{ width: '35%' }} />
                <Column field="turnoCurso" header="Turno" style={{ width: '25%' }} />
            </DataTable>

            <div className={estilo.cadastrarCursoBtn} style={{ marginTop: '20px', textAlign: 'center' }}>
                <Button
                    label="CADASTRAR CURSO"
                    icon="pi pi-plus-circle"
                    onClick={() => setMostrarFormulario(prev => !prev)}
                    className={estilo['p-button']}
                />
            </div>

            {mostrarFormulario && (
                <div style={{ marginTop: '30px' }}>
                    <FormCurso onClose={() => setMostrarFormulario(false)} />
                </div>
            )}
        </div>
    );
}

export default TabelaCurso;
