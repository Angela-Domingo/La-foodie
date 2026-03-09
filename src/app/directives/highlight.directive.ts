import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective implements OnChanges {
  @Input('appHighlight') isRecommended = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges() {
    if (this.isRecommended) {
      // Only apply the border, do NOT add text or change innerHTML
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px');
      this.renderer.setStyle(this.el.nativeElement, 'border-radius', '12px');
    } else {
      this.renderer.removeStyle(this.el.nativeElement, 'border');
    }
  }
}