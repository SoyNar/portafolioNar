import { Component } from '@angular/core';

const CONTACTO = {
  email: 'narciris.tech@gmail.com',
  github: 'https://github.com/SoyNar',
  linkedin: 'https://www.linkedin.com/in/narcirismena/',
};

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  contacto = CONTACTO;
  cvUrl = 'cv/cv.pdf'; 

  nav = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Portafolio', href: '#portafolio' },
    { label: 'Acerca de mí', href: '#acerca' },
    { label: 'CV', href: '#cv' },
  ];

  proyectos = [
{ n: '01', tags: 'Full Stack', titulo: 'Gestión de citas', nombre: 'TuTaller', desc: 'Una app para que los usuarios gestionen sus citas en talleres de forma digital.', stack: 'HTML · Bootstrap · JavaScript · Spring Boot', url: 'https://soynar.github.io/tuTallerPuntoCom/', img: 'img/tutaller.png', repo:'https://github.com/SoyNar/tutallerPuntoComBackend' },
{ n: '02', tags: 'JavaScript / Web', titulo: 'Apuntes de matemáticas', nombre: 'Plataforma de apuntes universitarios', desc: 'Apuntes de cálculo diferencial, geometría vectorial y física para estudiantes universitarios.', stack: 'HTML · CSS · JavaScript', url: 'https://apuntes-math.narcirismena.com/',img:'img/apuntes.png' ,repo:'https://github.com/SoyNar/radiacionPotenciaNuclear'},
{ n: '03', tags: 'Go / Agente', titulo: 'Migración de código', nombre: 'Agente de migración PHP', desc: 'Un agente en Go que ayuda a migrar aplicaciones de PHP 7 a PHP 8.', stack: 'Go', url: 'https://github.com/SoyNar/agenteGolang' },
{ n: '04', tags: 'JS / Spring Boot', titulo: 'Planificador universitario', nombre: 'KayosPlanner', desc: 'Una aplicación para planificar tu semestre: organiza tus materias, detecta choques de horario y te apoya con IA.', stack: 'JavaScript · Bootstrap · Spring Boot · JWT · IA', url: 'https://kayrosplannerpage.narcirismena.com/',img:'img/kayos.png' },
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
