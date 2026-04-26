import { Component, signal, computed, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly menuOpen = signal(false);
  protected readonly currentYear = computed(() => new Date().getFullYear());
  protected readonly activeSection = signal('top');

  constructor() {
    afterNextRender(() => {
      const sections = ['top', 'about', 'skills', 'education', 'experience', 'projects', 'contact'];
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id') || 'top';
              this.activeSection.set(id);
              entry.target.classList.add('is-visible');
            }
          });
        },
        { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
      );
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    });
  }
}
