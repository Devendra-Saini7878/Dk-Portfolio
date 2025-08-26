import React from 'react';
import './App.css';
import Headers from './componentes/header/Header';
import Skill from './componentes/skill/Skill';
import Project from './componentes/project/Project';
import Contact from './componentes/contact/Contact';
import Home from './componentes/home/Home';
import About from './componentes/about/About';
import CursorMove from './componentes/cursor/CursorMove';
import TopScroll from './componentes/other/TopScroll';


// Dynamically import all .jsx files from the components folder


const App = () => {
  return (
   <>
   <section className='min-h-screen w-full px-2 md:px-18 py-4 bg-gradient-to-r from-[#11111B] to-[#321D3E] bg-no-repeat bg-cover bg-center'>
   <CursorMove />
   <TopScroll />
   <Headers />
   <Home />
  
   <About />
   <Skill />
    <Project />
    <Contact />    
   </section>
   </>
  );
};

export default App;
