import { useState } from "react";
import estilo from "./FormAluno.module.css";

function FormAlunos() {
    const [formData, setFormData] = useState({
        nome: '',
        sobrenome: '',
        cpf: '',
        dataNascimento: '',
        email: '',
        telefone: ''
    });

    const handleChange = (nome: string, valor: string) => {
        setFormData({ ...formData, [nome]: valor });
    };

    return (
        <section className={estilo.formSection}>
            <h3>Cadastro de Alunos</h3>
            <form
                className={estilo.formLogin}
                onSubmit={(e) => {
                    e.preventDefault();
                    alert(JSON.stringify(formData));
                }}
            >
                <label>
                    Nome
                    <input
                        type="text"
                        name="nome"
                        id="nome-aluno"
                        required
                        minLength={3}
                        onChange={(e) => handleChange("nome", e.target.value)}
                    />
                </label>
                <label>
                    Sobrenome
                    <input
                        type="text"
                        name="sobrenome"
                        id="sobrenome-aluno"
                        required
                        minLength={3}
                        onChange={(e) => handleChange("sobrenome", e.target.value)}
                    />
                </label>
                <label>
                    CPF
                    <input
                        type="text"
                        name="cpf"
                        id="cpf-aluno"
                        required
                        pattern="\d{11}"
                        title="Informe um CPF com 11 dígitos numéricos"
                        onChange={(e) => handleChange("cpf", e.target.value)}
                    />
                </label>
                <label>
                    Data de Nascimento
                    <input
                        type="date"
                        name="dataNascimento"
                        id="dt-nascimento"
                        required
                        onChange={(e) => handleChange("dataNascimento", e.target.value)}
                    />
                </label>
                <label>
                    E-mail
                    <input
                        type="email"
                        name="email"
                        id="email-aluno"
                        required
                        onChange={(e) => handleChange("email", e.target.value)}
                    />
                </label>
                <label>
                    Telefone
                    <input
                        type="tel"
                        name="telefone"
                        id="telefone-aluno"
                        required
                        pattern="\d{10,13}"
                        title="Informe um telefone com 10 a 13 dígitos numéricos"
                        onChange={(e) => handleChange("telefone", e.target.value)}
                    />
                </label>

                <input
                    className={estilo.inputButton}
                    type="submit"
                    value="CADASTRAR ALUNO"
                />
            </form>
        </section>
    );
}

export default FormAlunos;
