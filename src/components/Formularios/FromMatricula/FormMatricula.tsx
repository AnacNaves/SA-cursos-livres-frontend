import { useState } from "react";
import estilo from "./FormMatricula.module.css"; // Altere o nome do arquivo CSS conforme necessário

function FormMatricula() {
    const [formData, setFormData] = useState({
        idMatricula: '',
        idAluno: '',
        idCurso: '',
        dataMatricula: '',
        status: ''
    });

    const handleChange = (nome: string, valor: string) => {
        setFormData({ ...formData, [nome]: valor });
    };

    return (
        <section className={estilo.formSection}>
            <h3>Cadastro de Matrícula</h3>
            <form
                className={estilo.formLogin}
                onSubmit={(e) => {
                    e.preventDefault();
                    alert(JSON.stringify(formData, null, 2));
                }}
            >
                <label>
                    ID Aluno
                    <input
                        type="text"
                        name="idAluno"
                        id="id-aluno"
                        required
                        onChange={(e) => handleChange("idAluno", e.target.value)}
                    />
                </label>
                <label>
                    ID Curso
                    <input
                        type="text"
                        name="idCurso"
                        id="id-curso"
                        required
                        onChange={(e) => handleChange("idCurso", e.target.value)}
                    />
                </label>
                <label>
                    Data da Matrícula
                    <input
                        type="date"
                        name="dataMatricula"
                        id="data-matricula"
                        required
                        onChange={(e) => handleChange("dataMatricula", e.target.value)}
                    />
                </label>
                <label>
                    Status
                    <input
                        type="text"
                        name="status"
                        id="status-matricula"
                        required
                        minLength={3}
                        onChange={(e) => handleChange("status", e.target.value)}
                    />
                </label>

                <input
                    className={estilo.inputButton}
                    type="submit"
                    value="CADASTRAR MATRÍCULA"
                />
            </form>
        </section>
    );
}

export default FormMatricula;
