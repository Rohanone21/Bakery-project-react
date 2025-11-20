import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { Welcome } from './Welcome';
import { About } from './About';
import { Products } from './Products';
import { Contact } from './Contact';
import { Cakes } from './Cakes';
import { Pasteries } from './Pasteries';
import { Bevarages } from './bevarages';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/"element={<Welcome/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/Products" element={<Products/>}>
        <Route path="Cakes" element={<Cakes/>} />
        <Route path="Pasteries" element={<Pasteries/>}/>
        <Route path="Bevarages" element={<Bevarages/>}/>
        </Route>
        <Route path="/Contact" element={<Contact/>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
