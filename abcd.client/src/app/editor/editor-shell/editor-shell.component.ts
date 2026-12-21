import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID, ViewEncapsulation } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

const BULMA_LINK_ID = 'editor-bulma-stylesheet';
const BULMA_HREF = '/assets/bulma/bulma-no-dark-mode.min.css';

@Component({
  selector: 'app-editor-shell',
  standalone: false,
  styleUrl: './editor-shell.component.scss',
  // Editor styles must reach child components; Angular removes them when the shell is destroyed.
  encapsulation: ViewEncapsulation.None,
  template: `
    @if (stylesReady) {
      <router-outlet></router-outlet>
    }
  `
})
export class EditorShellComponent implements OnInit, OnDestroy {
  stylesReady = false;
  private link: HTMLLinkElement | null = null;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    this.attachBulma();
  }

  ngOnDestroy(): void {
    this.link?.remove();
    this.link = null;
  }

  private attachBulma(): void {
    const existing = this.document.getElementById(BULMA_LINK_ID) as HTMLLinkElement | null;
    if (existing) {
      this.link = existing;
      this.stylesReady = true;
      return;
    }

    const link = this.document.createElement('link');
    link.id = BULMA_LINK_ID;
    link.rel = 'stylesheet';
    link.href = BULMA_HREF;
    this.link = link;

    if (isPlatformBrowser(this.platformId)) {
      // Render the editor only after Bulma has loaded (or failed) to avoid an unstyled flash.
      link.onload = () => (this.stylesReady = true);
      link.onerror = () => (this.stylesReady = true);
    } else {
      this.stylesReady = true;
    }

    // Insert ahead of the app's global stylesheet so global rules keep precedence over Bulma.
    const head = this.document.head;
    head.insertBefore(link, head.querySelector('link[rel="stylesheet"]'));
  }
}
