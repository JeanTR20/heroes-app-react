import { Navbar } from '../../ui';
import { Route, Routes, Navigate } from 'react-router'
import { MarvelPage, DcPage, SearchPage, HeroPage } from '../pages'

export const HeroesRoutes = () => {
  return (
    <>
        <Navbar></Navbar>
        <div className='container'>
          <Routes>
            <Route path="marvel" element={<MarvelPage />} ></Route>
            <Route path="dc" element={<DcPage />} ></Route>
            
            <Route path="search" element={<SearchPage />} ></Route>
            <Route path="hero/:id" element={<HeroPage />} ></Route>
            
            <Route path="/" element={<Navigate to="/marvel" />}></Route>
        </Routes>
        </div>
        
    </>
  )
}
