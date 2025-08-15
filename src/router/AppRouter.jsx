import { Route, Routes } from "react-router";

import { LoginPage } from "../auth";
import { HeroesRoutes } from '../heroes'
import { Navbar } from "../ui";
import { PrivateRoute } from "./PrivateRoute";
import { PublicRoute } from "./PublicRoute";

export const AppRouter = () => {
    return (
        <>
            <Routes>
                
                
                {/* <Route path="login" element={ 
                    <PublicRoute>
                        <LoginPage />
                    </PublicRoute>
                } >

                </Route> */}

                <Route path="login/*" element={ 
                    <PublicRoute>
                        <Routes>
                            <Route path="/*" element={ <LoginPage /> } ></Route>
                        </Routes>
                    </PublicRoute>
                } >

                </Route>

                
                <Route path="/*" element={
                    
                    <PrivateRoute>
                        <HeroesRoutes />
                    </PrivateRoute>
                }></Route>
                
                {/* <Route path="login" element={ <LoginPage /> } ></Route> */}
                {/* <Route path="/*" element={ <HeroesRoutes />} ></Route> */}
            </Routes>
        </>
    )
}