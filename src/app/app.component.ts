import { Component } from '@angular/core';

// ✏️ Edita aquí tus datos reales
const CONTACTO = {
  email: 'tu-correo@gmail.com',
  github: 'https://github.com/tu-usuario',
  linkedin: 'https://www.linkedin.com/in/tu-nombre',
};

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  contacto = CONTACTO;
  cvUrl = 'cv.pdf'; // coloca tu CV en la carpeta /public con este nombre

  nav = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Portafolio', href: '#portafolio' },
    { label: 'Acerca de mí', href: '#acerca' },
    { label: 'CV', href: '#cv' },
  ];

  proyectos = [
    { n: '01', tags: 'Java / REST', titulo: 'Gestión automotriz', nombre: 'Sistema de taller', desc: 'Una solución backend para la gestión de un taller.', stack: 'Spring Boot · MySQL · REST', url: '#' },
    { n: '02', tags: 'PHP / Laravel', titulo: 'Gestión de personas', nombre: 'Plataforma de RR. HH.', desc: 'Una plataforma para organizar procesos de recursos humanos.', stack: 'Laravel · Docker · Permisos', url: '#' },
    { n: '03', tags: 'Laravel / Pagos', titulo: 'Pagos digitales', nombre: 'Plataforma de rifas y pagos', desc: 'Un proyecto que conecta rifas y pagos en un solo lugar.', stack: 'Laravel · MercadoPago · Docker Compose', url: '#' },
    { n: '04', tags: 'Java / API', titulo: 'Servicios financieros', nombre: 'API bancaria Luma Bank', desc: 'Una API bancaria con autenticación y documentación.', stack: 'Spring Boot · JWT · Swagger', url: '#' },
  ];

  formacion = [
    { t: 'Ingeniería de Sistemas', d: 'Universidad de Antioquia · en curso' },
    { t: 'Tecnóloga en Sistemas', d: 'Título obtenido' },
  ];

  experiencia = [
    { t: 'Garantías Comunitarias', d: 'Desarrollo de APIs REST y soporte a usuarios' },
    { t: 'Riwi', d: 'Formación y proyectos backend' },
  ];

  habilidades = ['Java', 'Spring Boot', 'Laravel', 'Angular', 'Docker', 'AWS', 'Git'];
  chips = ['Medellín, Colombia', 'Backend', 'Siempre aprendiendo'];
}
