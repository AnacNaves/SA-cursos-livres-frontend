import Cabecalho from "../../components/Cabecalho/cabecalho";
// import FormMatricula from "../../components/Formularios/FromMatricula/FormMatricula";
import TabelaEmprestimo from "../../components/Tabelas/TabelaMatricula/TabelaMatricula";


function PEmprestimos() {
    return(
        <>
            <Cabecalho/>
            <TabelaEmprestimo/>
            {/* <FormMatricula/> */}
        </>
    );
}

export default PEmprestimos