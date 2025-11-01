
import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzCollapsePanelComponent, NzCollapseComponent } from "ng-zorro-antd/collapse";
import { NzDatePickerComponent, NzDatePickerModule } from "ng-zorro-antd/date-picker";
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzTypographyModule } from 'ng-zorro-antd/typography';

interface AccountItem {
  id: number;
  code: string;
  full_code: string;
  full_code_slug: string;
  name: string;
  company: string;
  amount: number;
  type: 'ACTIVO' | 'PASIVO' | 'PATRIMONIO';
  level: number;
  expand?: boolean;
  children?: AccountItem[];
}

interface CategoryData {
  id: number;
  code: string;
  full_code: string;
  full_code_slug: string;
  name: string;
  type: string;
  total: number;
  level: number;
  expand?: boolean;
  children?: AccountItem[];
}

@Component({
  selector: 'app-menu',
  standalone: true,
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  imports: [CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NzCardModule,
    NzTableModule,
    NzButtonModule,
    NzIconModule,
    NzCheckboxModule,
    NzDatePickerModule,
    NzTagModule,
    NzModalModule,
    NzFormModule,
    NzInputModule,
    NzSpinModule,
    NzTypographyModule,]
})

export class MenuComponent {
  selectedDate: Date = new Date('2025-01-01');

  // Filtros de empresa
  companyFilters = {
    empresa1: true,
    empresa2: true,
    empresa3: true
  };

  // Control de expansión
  isAllExpanded = false;

  // Loading states
  isLoading = false;
  isModalLoading = false;

  // Modal
  openEditModal = false;
  currentItem: AccountItem | null = null;
  formGroup: FormGroup;
  availableCode = true;

  // Tamaño de item virtual
  itemSize = 54;

  // Header fijo
  header: CategoryData[] = [];

  // Lista de datos mapeados para la tabla virtual
  listOfMapData: (CategoryData | AccountItem)[] = [];

  // Datos originales
  categories: CategoryData[] = [
    {
      id: 1,
      code: '1',
      full_code: '1',
      full_code_slug: 'ativo-1',
      name: 'ATIVO 1',
      type: 'ACTIVO',
      total: 8000000.00,
      level: 0,
      expand: false,
      children: [
        {
          id: 2,
          code: '1.1',
          full_code: '1.1',
          full_code_slug: 'disponibilidade-imediata',
          name: 'DISPONIBILIDADE IMEDIATA',
          company: '',
          amount: 4500000.00,
          type: 'ACTIVO',
          level: 1,
          expand: false,
          children: [
            {
              id: 3,
              code: '1.1.1',
              full_code: '1.1.1',
              full_code_slug: 'banco-continental-usd-emp1',
              name: 'BANCO CONTINENTAL - USD',
              company: 'EMPRESA 1',
              amount: 1500000.00,
              type: 'ACTIVO',
              level: 2
            },
            {
              id: 4,
              code: '1.1.2',
              full_code: '1.1.2',
              full_code_slug: 'banco-continental-usd-emp2',
              name: 'BANCO CONTINENTAL - USD',
              company: 'EMPRESA 2',
              amount: 1500000.00,
              type: 'ACTIVO',
              level: 2
            },
            {
              id: 5,
              code: '1.1.3',
              full_code: '1.1.3',
              full_code_slug: 'banco-continental-usd-emp3',
              name: 'BANCO CONTINENTAL - USD',
              company: 'EMPRESA 3',
              amount: 1500000.00,
              type: 'ACTIVO',
              level: 2
            }
          ]
        },
        {
          id: 6,
          code: '1.2',
          full_code: '1.2',
          full_code_slug: 'tesouraria',
          name: 'TESOURARIA',
          company: '',
          amount: 1500000.00,
          type: 'ACTIVO',
          level: 1,
          expand: false,
          children: [
            {
              id: 7,
              code: '1.2.1',
              full_code: '1.2.1',
              full_code_slug: 'caixa-123',
              name: 'CAIXA 123',
              company: 'EMPRESA 2',
              amount: 1500000.00,
              type: 'ACTIVO',
              level: 2
            }
          ]
        }
      ]
    }
  ];

  constructor(private fb: FormBuilder) {
    this.formGroup = this.fb.group({
      id: [null],
      code: ['', Validators.required],
      name: ['', Validators.required],
      hidden: [false],
      expanded: [false]
    });
  }

  ngOnInit(): void {
    this.initializeData();
  }

  initializeData(): void {
    this.header = this.categories;
    this.listOfMapData = this.flattenData(this.categories);
  }

  flattenData(items: (CategoryData | AccountItem)[], expanded = false): (CategoryData | AccountItem)[] {
    const result: (CategoryData | AccountItem)[] = [];

    items.forEach(item => {
      result.push(item);
      if (item.expand && item.children && item.children.length > 0) {
        result.push(...this.flattenData(item.children, item.expand));
      }
    });

    return result;
  }

  toggleExpand(item: CategoryData | AccountItem): void {
    item.expand = !item.expand;
    this.listOfMapData = this.flattenData(this.categories);
  }

  toggleExpandCollapseAll(): void {
    this.isAllExpanded = !this.isAllExpanded;
    this.expandCollapseAll(this.categories, this.isAllExpanded);
    this.listOfMapData = this.flattenData(this.categories);
  }

  expandCollapseAll(items: (CategoryData | AccountItem)[], expand: boolean): void {
    items.forEach(item => {
      if (item.children && item.children.length > 0) {
        item.expand = expand;
        this.expandCollapseAll(item.children, expand);
      }
    });
  }

  getItemClass(item: CategoryData | AccountItem): string {
    const classes = [];

    if ('level' in item) {
      classes.push(`level-${item.level}`);
    }

    if (item.children && item.children.length > 0) {
      classes.push('has-children');
    }

    return classes.join(' ');
  }

  getTagColor(type: string): string {
    const colorMap: { [key: string]: string } = {
      'ACTIVO': '#1890ff',
      'PASIVO': '#f5222d',
      'PATRIMONIO': '#52c41a'
    };
    return colorMap[type] || '#d9d9d9';
  }

  getTagTextColor(type: string): string {
    return '#ffffff';
  }

  edit(item: AccountItem | CategoryData): void {
    this.currentItem = item as AccountItem;
    this.formGroup.patchValue({
      id: item.id,
      code: item.code,
      name: item.name,
      hidden: false,
      expanded: item.expand || false
    });
    this.openEditModal = true;
  }

  handleCancelNode(): void {
    this.openEditModal = false;
    this.currentItem = null;
    this.formGroup.reset();
  }

  checkAvailable(): void {
    const code = this.formGroup.get('code')?.value;
    // Simular verificación de disponibilidad
    this.availableCode = code && code.length > 0;
  }

  save(): void {
    if (this.formGroup.valid && this.availableCode) {
      this.isModalLoading = true;

      // Simular guardado
      setTimeout(() => {
        console.log('Guardando:', this.formGroup.value);
        this.isModalLoading = false;
        this.handleCancelNode();
      }, 1000);
    }
  }

  onSearch(): void {
    this.isLoading = true;
    console.log('Buscando con fecha:', this.selectedDate);
    console.log('Filtros:', this.companyFilters);

    // Simular búsqueda
    setTimeout(() => {
      this.isLoading = false;
    }, 500);
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(value);
  }
}
