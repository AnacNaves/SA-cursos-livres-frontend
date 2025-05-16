import { BrowserRouter, Route, Routes } from "react-router-dom";
import PHome from "./Pages/PHome/PHome";
import PLogin from "./Pages/PLogin/PLogin";
import PAlunos from "./Pages/PAlunos/PAlunos";
import PCursos from "./Pages/PCurso/PCurso";     
import PMatriculas from "./Pages/PMatriculas/PMatricula"; 
import { APP_ROUTES } from "./appConfig";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path={APP_ROUTES.ROUTE_HOME} element={<PHome />} />
                <Route path={APP_ROUTES.ROUTE_LOGIN} element={<PLogin />} />
                <Route path={APP_ROUTES.ROUTE_TABALUNO} element={<PAlunos />} />
                <Route path={APP_ROUTES.ROUTE_TABCURSO} element={<PCursos />} />          
                <Route path={APP_ROUTES.ROUTE_TABMATRICULA} element={<PMatriculas />} />  
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
