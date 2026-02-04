import { Directive, Input } from '@angular/core';

@Directive({
  selector: '[appTrackId]',
  standalone: true
})
export class TrackIdDirective {
  @Input() appTrackId: (index: number, item: any) => any = (index, item) => {
    return item.id ? item.id : index;
  };

  constructor() { }
}
