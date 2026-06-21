import { Component, OnInit, OnDestroy, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent implements OnInit, AfterViewInit, OnDestroy {
  isDarkMode = true;
  private observer!: IntersectionObserver;
  private isBrowser: boolean;

  // Particle system
  particles: { left: string; size: string; delay: string; duration: string; color: string }[] = [];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.isDarkMode = document.documentElement.classList.contains('dark');
      this.generateParticles();
    }
  }

  ngAfterViewInit() {
    if (!this.isBrowser) return;

    // Intersection Observer for scroll-reveal
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Once revealed, stop observing for performance
            this.observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
      }
    );

    // Observe all reveal elements
    setTimeout(() => {
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children').forEach(el => {
        this.observer.observe(el);
      });
    }, 100);
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  toggleTheme() {
    const htmlElement = document.documentElement;
    htmlElement.classList.toggle('dark');
    this.isDarkMode = htmlElement.classList.contains('dark');
    const themeLink = document.getElementById('theme-css') as HTMLLinkElement;
    themeLink.href = this.isDarkMode
      ? 'assets/themes/aura-dark-slate/theme.css'
      : 'assets/themes/aura-light-slate/theme.css';
  }

  private generateParticles() {
    const colors = [
      'rgba(99,102,241,0.3)',   // indigo
      'rgba(16,185,129,0.25)',  // emerald
      'rgba(139,92,246,0.2)',   // violet
      'rgba(244,63,94,0.15)',   // rose
    ];
    this.particles = Array.from({ length: 18 }, () => ({
      left: Math.random() * 100 + '%',
      size: (Math.random() * 4 + 2) + 'px',
      delay: (Math.random() * 15) + 's',
      duration: (Math.random() * 15 + 15) + 's',
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }
}
