import { JSX, useState } from "react";
import estilo from "./FormCurso.module.css"; 

function FormCursos(): JSX.Element {

    const [formData, setFormData] = useState({
        nome: '',
        tipo: '',
        duracao: '',
        turno: ''
    });

    const handleChange = (nome: string, valor: string) => {
        setFormData({ ...formData, [nome]: valor });
    };

    return (
        <section className={estilo.formSection}>
            <h3>Cadastro de Cursos</h3>
            <form
                className={estilo.formLogin}
                onSubmit={(e) => {
                    e.preventDefault();
                    alert(JSON.stringify(formData, null, 2));
                }}
            >
                <label>
                    Nome
                    <input
                        type="text"
                        name="nome"
                        id="nome-curso"
                        required
                        minLength={3}
                        onChange={(e) => handleChange("nome", e.target.value)}
                    />
                </label>
                <label>
                    Tipo
                    <input
                        type="text"
                        name="tipo"
                        id="tipo-curso"
                        required
                        minLength={3}
                        onChange={(e) => handleChange("tipo", e.target.value)}
                    />
                </label>
                <label>
                    Duração
                    <input
                        type="text"
                        name="duracao"
                        id="duracao-curso"
                        placeholder="Ex: 2 anos, 4 semestres..."
                        required
                        onChange={(e) => handleChange("duracao", e.target.value)}
                    />
                </label>
                <label>
                    Turno
                    <select
                        name="turno"
                        id="turno-curso"
                        required
                        onChange={(e) => handleChange("turno", e.target.value)}
                    >
                        <option value="">Selecione o turno</option>
                        <option value="Matutino">Matutino</option>
                        <option value="Vespertino">Vespertino</option>
                        <option value="Noturno">Noturno</option>
                        <option value="Integral">Integral</option>
                    </select>
                </label>

                <input
                    className={estilo.inputButton}
                    type="submit"
                    value="CADASTRAR CURSO"
                />
            </form>
        </section>
    );
}

export default FormCursos;
