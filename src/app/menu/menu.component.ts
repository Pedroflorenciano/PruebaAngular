
import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzCollapsePanelComponent, NzCollapseComponent } from "ng-zorro-antd/collapse";
import { NzDatePickerComponent, NzDatePickerModule } from "ng-zorro-antd/date-picker";


@Component({
  selector: 'app-menu',
  standalone: true,
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  imports: [NzCollapsePanelComponent, NzCollapseComponent, NzDatePickerComponent, FormsModule,
    NzDatePickerModule, NgFor]
})

export class MenuComponent {
  selectedDate: Date | null = new Date('2025-01-01');

  disponibilidade = [
    { nombre: 'BANCO CONTINENTAL - USD', empresa: 'EMPRESA 1', valor: 1500000 },
    { nombre: 'BANCO CONTINENTAL - USD', empresa: 'EMPRESA 2', valor: 1500000 },
    { nombre: 'BANCO CONTINENTAL - USD', empresa: 'EMPRESA 3', valor: 1500000 }
  ];

  tesouraria = [
    { nombre: 'CAIXA 123', empresa: 'EMPRESA 2', valor: 1500000 }
  ];
}
