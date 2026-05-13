import { Injectable } from '@angular/core';

export interface Registrant {
  firstName: string;
  lastName: string;
  phone: string;
  idNumber: string;
  lesson: string;
  price: number;
  paid: boolean;
}

interface Class {
  name: string;
  teacher: string;
  meetings: number;
  startDate: string;
  price: number;
  day: string;
  time: string;
}

@Injectable({
  providedIn: 'root',
})
export class GymData {
  teachers: string[] = ['מורה1', 'מורה2']; // רשימת מורות
  secretary: string[] = ['מזכירה1', 'מזכירה2']; // רשימת מזכירות

  classes: Class[] = [
    {
      name: 'יוגה',
      teacher: 'מורה1',
      meetings: 10,
      startDate: '2024-01-01',
      price: 500,
      day: 'ראשון',
      time: '10:00',
    },
    {
      name: 'פילאטיס',
      teacher: 'מורה2',
      meetings: 8,
      startDate: '2024-01-15',
      price: 400,
      day: 'שלישי',
      time: '14:00',
    },
  ];

  registrants: Registrant[] = [
    {
      firstName: 'יעל',
      lastName: 'כהן',
      phone: '050-1234567',
      idNumber: '123456789',
      lesson: 'יוגה',
      price: 500,
      paid: true,
    },
    {
      firstName: 'אבי',
      lastName: 'לוי',
      phone: '052-7654321',
      idNumber: '987654321',
      lesson: 'פילאטיס',
      price: 400,
      paid: false,
    },
    {
      firstName: 'מיכל',
      lastName: 'שמש',
      phone: '054-5555555',
      idNumber: '321456987',
      lesson: 'יוגה',
      price: 500,
      paid: false,
    },
  ];
}
