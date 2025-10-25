import { Component, input, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-dachboard-item',
  standalone: true,
  imports: [],
  templateUrl: './dachboard-item.component.html',
  styleUrl: './dachboard-item.component.css',
})
export class DachboardItemComponent {
  @Input({ required: true }) image!: { src: string; alt: string };
  @Input({required: true}) title!: string;

  // image = input.required<{src: string; alt: string}>()
  // title = input.required<string>()
}
