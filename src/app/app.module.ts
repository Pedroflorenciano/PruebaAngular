import { NzTableModule } from 'ng-zorro-antd/table';
import { NzCollapseModule } from 'ng-zorro-antd/collapse';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NgModule } from '@angular/core';
import { NgFor } from '@angular/common';
import { MenuComponent } from './menu/menu.component';

@NgModule({
  imports: [
    NzTableModule,
    NzCollapseModule,
    NzCheckboxModule,
    NzButtonModule,
    NzDatePickerModule,
    NzDividerModule,
    NgFor,
    MenuComponent
  ],
})
export class AppModule { }
