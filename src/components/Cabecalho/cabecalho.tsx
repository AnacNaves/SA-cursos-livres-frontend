import estilo from './cabecalho.module.css';
import { APP_ROUTES } from '../../appConfig';

function Cabecalho() {
    return (
        <header className={estilo.cabecalho}>
            <a href={APP_ROUTES.ROUTE_HOME}>Voltar</a>
            <a href={APP_ROUTES.ROUTE_TABALUNO}>Alunos</a>
            <a href={APP_ROUTES.ROUTE_TABCURSO}>Cursos</a>
            <a href={APP_ROUTES.ROUTE_TABMATRICULA}>Matrículas</a>
            <a href={APP_ROUTES.ROUTE_LOGIN}>Login</a>
        </header>
    );
}

export default Cabecalho;
