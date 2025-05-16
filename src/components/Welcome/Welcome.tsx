
import estilo from './welcome.module.css';


function Welcome() {
    
    return (
        <main className={estilo.principal}>
            <p>Seja Bem-vindo ao Gerenciamento de Cursos</p>
            <p>para ter uma experiencia, faça o login no sistema</p>
        </main>
    );
}

export default Welcome