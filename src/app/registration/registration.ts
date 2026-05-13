import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, CellClickedEvent } from 'ag-grid-community';
import { GymData, Registrant } from '../gym-data';

@Component({
  standalone: true,
  selector: 'app-registration',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AgGridModule,
  ],
  templateUrl: './registration.html',
  styleUrls: ['./registration.scss'],
})
export class Registration implements OnInit {
  selectedRegistrant: Registrant | null = null;
  showAddRegistrantModal = false;

  filterForm!: ReturnType<FormBuilder['group']>;
  registrationForm!: ReturnType<FormBuilder['group']>;

  columnDefs: ColDef[] = [
    { field: 'firstName', headerName: 'שם', minWidth: 120 },
    { field: 'lastName', headerName: 'משפחה', minWidth: 120 },
    { field: 'phone', headerName: 'טלפון', minWidth: 130 },
    { field: 'idNumber', headerName: 'ת.ז.', minWidth: 130 },
    { field: 'lesson', headerName: 'שיעור', minWidth: 140 },
    { field: 'price', headerName: 'מחיר', minWidth: 110, filter: 'agNumberColumnFilter' },
    {
      field: 'paid',
      headerName: 'שולם',
      minWidth: 100,
      valueFormatter: (params) => (params.value ? 'כן' : 'לא'),
    },
    {
      field: 'details',
      headerName: 'פרטים',
      minWidth: 130,
      cellRenderer: () => '<button class="details-button">פתח</button>',
      sortable: false,
      filter: false,
      resizable: false,
    },
  ];

  defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    resizable: true,
    flex: 1,
    minWidth: 100,
  };

  rowData: Registrant[] = [];

  constructor(private gymData: GymData, private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      name: [''],
      phone: [''],
      idNumber: [''],
      lesson: [''],
      paid: ['all'],
      minPrice: [null],
      maxPrice: [null],
    });

    this.registrationForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', Validators.required],
      idNumber: ['', Validators.required],
      lesson: ['', Validators.required],
      price: [null, [Validators.required, Validators.min(0)]],
      paid: [false],
    });
  }

  ngOnInit() {
    this.rowData = this.gymData.registrants;
    this.filterForm.valueChanges.subscribe(() => {
      this.rowData = this.filteredRegistrants;
    });
  }

  get lessons(): string[] {
    return this.gymData.classes.map((item) => item.name);
  }

  get filteredRegistrants(): Registrant[] {
    const values = this.filterForm.value;
    const name = (values.name ?? '').toString();
    const phone = (values.phone ?? '').toString();
    const idNumber = (values.idNumber ?? '').toString();
    const lesson = (values.lesson ?? '').toString();
    const paid = (values.paid ?? 'all').toString();
    const minPrice = values.minPrice;
    const maxPrice = values.maxPrice;

    return this.gymData.registrants.filter((registrant) => {
      const matchesName = [registrant.firstName, registrant.lastName]
        .join(' ')
        .toLowerCase()
        .includes(name.trim().toLowerCase());
      const matchesPhone = registrant.phone.toLowerCase().includes(phone.trim().toLowerCase());
      const matchesId = registrant.idNumber.toLowerCase().includes(idNumber.trim().toLowerCase());
      const matchesLesson = !lesson || registrant.lesson === lesson;
      const matchesPaid =
        paid === 'all' ||
        (paid === 'paid' && registrant.paid) ||
        (paid === 'notPaid' && !registrant.paid);
      const matchesMinPrice = minPrice == null || registrant.price >= minPrice;
      const matchesMaxPrice = maxPrice == null || registrant.price <= maxPrice;

      return (
        matchesName &&
        matchesPhone &&
        matchesId &&
        matchesLesson &&
        matchesPaid &&
        matchesMinPrice &&
        matchesMaxPrice
      );
    });
  }

  addRegistrant() {
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }

    const formValue = this.registrationForm.value;
    const newRegistrant: Registrant = {
      firstName: (formValue.firstName ?? '').toString(),
      lastName: (formValue.lastName ?? '').toString(),
      phone: (formValue.phone ?? '').toString(),
      idNumber: (formValue.idNumber ?? '').toString(),
      lesson: (formValue.lesson ?? '').toString(),
      price: Number(formValue.price ?? 0),
      paid: Boolean(formValue.paid),
    };

    this.gymData.registrants.push(newRegistrant);
    this.rowData = this.filteredRegistrants;
    this.closeAddRegistrantModal();
  }

  openAddRegistrantModal() {
    this.showAddRegistrantModal = true;
  }

  closeAddRegistrantModal() {
    this.showAddRegistrantModal = false;
    this.registrationForm.reset({ paid: false });
  }

  openDetails(registrant: Registrant) {
    this.selectedRegistrant = registrant;
  }

  closeDetails() {
    this.selectedRegistrant = null;
  }

  onCellClicked(event: CellClickedEvent) {
    if (event.colDef.field === 'details' && event.data) {
      this.openDetails(event.data as Registrant);
    }
  }
}
