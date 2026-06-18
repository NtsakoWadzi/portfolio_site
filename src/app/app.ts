import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  profile = {
    name: 'Ntsako Vukela',
    role: 'Software Developer',
    location: 'Gauteng',
    email: 'ntsakovukela@gmail.com',
    phone: '076 993 5227',
    summary:
      'Motivated software developer with a Diploma in Software Development and hands-on experience building web-based systems, backend infrastructure, and relational databases. Skilled in Java, C#, Kotlin, PHP, HTML, CSS, and JavaScript, with a focus on clean, scalable, user-focused solutions.',
  };

  skills = ['Java', 'C#', 'Kotlin', 'PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL'];
  platforms = ['Android Studio', 'Visual Studio', 'Visual Studio Code'];

  experience = {
    title: 'Junior Software Developer',
    company: 'Department of Public Works',
    dates: 'Jan 2024 - Present',
    points: [
      'Designed, developed, and maintained scalable web applications using PHP, Java, and JavaScript.',
      'Built and optimized RESTful APIs supporting concurrent users with MySQL-backed data management.',
      'Implemented responsive front-end interfaces with HTML, CSS, and JavaScript.',
      'Designed and managed relational databases, including schema design, queries, and data integrity.',
      'Created wireframes, UI mockups, and visual assets to support application design.',
      'Applied layout, typography, and colour theory to produce polished web interfaces.',
    ],
  };

  education = {
    title: 'Software Development',
    school: 'Rosebank College',
    dates: 'Jan 2020 - Jan 2023',
    summary:
      'Studied programming, web development, databases, system analysis, and software engineering principles through application development, database management, front-end and back-end solutions, and agile teamwork.',
  };

  coursework = [
    'Web Development: Built websites and web apps using HTML, CSS, JavaScript, and PHP.',
    'Database Management: Studied data encryption, disaster recovery, and security.',
    'System Analysis: Applied methodologies to design and simulate system deployments.',
    'IT Project Management: Learned to coordinate and manage IT-based projects.',
  ];
}
