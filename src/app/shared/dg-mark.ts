import { booleanAttribute, Component, input } from '@angular/core';

/**
 * Símbolo da DG Computer em vetor. Com `animated`, o traço do g se desenha
 * e a cápsula laranja "liga", como um LED de energia.
 */
@Component({
  selector: 'app-dg-mark',
  host: { class: 'inline-block', 'aria-hidden': 'true' },
  template: `
    <svg viewBox="28 0 68 116" fill="none" class="h-full w-auto">
      <rect
        x="76.5"
        y="4"
        width="11"
        height="29"
        rx="5.5"
        fill="var(--dg-orange)"
        [class]="animated() ? '[animation:led-boot_900ms_ease-out_1.2s_both]' : ''"
      />
      <circle
        cx="62"
        cy="58"
        r="22.5"
        stroke="currentColor"
        stroke-width="11"
        transform="rotate(-90 62 58)"
        style="--len: 142"
        [attr.stroke-dasharray]="animated() ? 142 : null"
        [class]="animated() ? '[animation:draw-stroke_900ms_cubic-bezier(.65,0,.35,1)_both]' : ''"
      />
      <path
        d="M39.99 90.68 A22.5 22.5 0 0 0 84.01 90.68"
        stroke="currentColor"
        stroke-width="11"
        stroke-linecap="round"
        style="--len: 62"
        [attr.stroke-dasharray]="animated() ? 62 : null"
        [class]="animated() ? '[animation:draw-stroke_600ms_cubic-bezier(.65,0,.35,1)_700ms_both]' : ''"
      />
    </svg>
  `,
})
export class DgMark {
  readonly animated = input(false, { transform: booleanAttribute });
}

@Component({
  selector: 'app-dg-logo',
  imports: [DgMark],
  host: { class: 'inline-flex items-center gap-2' },
  template: `
    <app-dg-mark class="h-8" />
    <span class="font-display text-[1.05rem] leading-none font-medium tracking-tight">dg computer</span>
  `,
})
export class DgLogo {}
