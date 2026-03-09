import { Pipe, PipeTransform } from '@angular/core';
import { MenuItem } from '../models/menu-item.model';

@Pipe({ name: 'filterCategory', standalone: true })
export class FilterPipe implements PipeTransform {
  transform(items: MenuItem[] | null, category: string): MenuItem[] {
    if (!items) return [];
    if (!category || category === 'All') return items;
    return items.filter(item => item.category === category);
  }
}