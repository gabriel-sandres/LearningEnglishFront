import { Component, Input, ViewChild, OnDestroy, AfterViewInit, OnInit, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorIntl, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { CustomPaginatorIntl } from '../../utils/custom-paginator-intl';
import { MatExpansionModule } from '@angular/material/expansion';

export interface ColumnDef {
  key: string;
  label: string;
  visible: boolean;
};

@Component({
  selector: 'app-tabela-listagem',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatChipsModule,
    MatMenuModule,
    MatButtonModule,
    MatExpansionModule
  ],
  providers: [
    { provide: MatPaginatorIntl, useFactory: CustomPaginatorIntl }
  ],
  templateUrl: './tabela-listagem.component.html',
  styleUrls: ['./tabela-listagem.component.scss']
})
export class TabelaListagemComponent<T extends Record<string, any>> implements OnInit, AfterViewInit, OnDestroy {

  @Input() displayedColumns: ColumnDef[] = [];

  @Input({ required: true }) dataSourceInput$!: Observable<T[]>;

  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();

  dataSource = new MatTableDataSource<T>();
  autoColumns: ColumnDef[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.dataSourceInput$
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.dataSource.data = data ?? [];

        // deduz colunas se não forem passadas
        if (data && data.length > 0 && !this.displayedColumns) {
          this.autoColumns = Object.keys(data[0]).map(key => ({
            key,
            label: key, // default = nome cru,
            visible: true
          }));
        }
      });
  };

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  };

  get columnsToDisplay(): ColumnDef[] {
    return this.displayedColumns ?? this.autoColumns;
  };

  get visibleColumns(): ColumnDef[] {
    return this.displayedColumns.filter(c => c.visible);
  };

  get columnKeys(): string[] {
    return this.visibleColumns.map(c => c.key);
  };

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = filterValue;
  };

  toggleColumnVisibility(column: ColumnDef, selected: boolean) {
    column.visible = selected;
  };

  trackByFn(index: number, column: ColumnDef): string {
    return column.key || index.toString();
  };

  onEdit(row: any) {
    this.edit.emit(row);
  };

  onDelete(row: any) {
    this.delete.emit(row);
  };

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  };

};
