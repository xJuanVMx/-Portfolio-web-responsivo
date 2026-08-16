//src/App.jsx
import { Header } from "./components/Header/Header";
import { Perfil } from "./components/Perfil/Perfil";
import { Introduccion } from "./components/Introduccion/Introduccion";
import { Proyectos } from "./components/Proyectos/Proyectos";
import { Estudios } from "./components/Estudios/Estudios";
import { Footer } from "./components/Footer/Footer";
import "./App.css";
export const App = () => {
  return (
     <>
     <Header />
    <div className="app">
     
      <Perfil
        imagen="/perfil.jpg"
        nombre="Juan David Vera Moreno"
        rol="Aprendiz FullStack"
      />
      <Introduccion
        texto="Soy aprendiz de Análisis y 
        Desarrollo de Software (ADSO) en el SENA, con interés en el desarrollo Full Stack.
         Me gusta crear aplicaciones web funcionales y aprender nuevas tecnologías como React, Angular, Spring Boot y MySQL.
          Disfruto transformar ideas en soluciones prácticas, con interfaces claras, ordenadas y fáciles de usar."
      />
      <Proyectos />
      <Estudios />
    </div>
    <Footer />
    </>
  );
};