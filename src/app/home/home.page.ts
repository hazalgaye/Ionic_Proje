import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonItem,
  IonButton,
  IonList,
  IonLabel,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonToast,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonSelect,
  IonSelectOption,
  IonNote,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonToast,
    IonItemOption,
    IonItemOptions,
    IonItemSliding,
    IonLabel,
    IonList,
    IonButton,
    IonItem,
    IonInput,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonSelect,
    IonSelectOption,
    IonNote,
  ],
})
export class HomePage implements OnInit {
  expenseName: string = '';
  expenseAmount: number | null = null;
  expenseCategory: string = '';

  expenses: any[] = [];
  isOpen: boolean = false;
  isDeleteOpen: boolean = false;

  categories: string[] = ['Market', 'Fatura', 'Eğitim', 'Kişisel', 'Diğer'];
  totalAmount: number = 0;

  constructor() {}
  ngOnInit(): void {
    const data = localStorage.getItem('expenses');
    if (data) {
      this.expenses = JSON.parse(data);
      this.hesapla();
    }
  }
  addNewExpense() {
    if (
      this.expenseName.trim() == '' ||
      this.expenseAmount === null ||
      this.expenseCategory == ''
    ) {
      return;
    }

    this.expenses.push({
      name: this.expenseName,
      amount: this.expenseAmount,
      category: this.expenseCategory,
      date: new Date().toLocaleDateString('tr-TR'),
    });
    localStorage.setItem('expenses', JSON.stringify(this.expenses));
    this.hesapla();
    this.expenseName = '';
    this.expenseAmount = null;
    this.expenseCategory = '';
    this.isOpen = true;

    setTimeout(() => {
      this.isOpen = false;
    }, 3000);
  }
  deleteExpense(index: number) {
    this.expenses.splice(index, 1);
    localStorage.setItem('expenses', JSON.stringify(this.expenses));
    this.hesapla();

    this.isDeleteOpen = true;
    setTimeout(() => {
      this.isDeleteOpen = false;
    }, 3000);
  }
  hesapla() {
    this.totalAmount = 0;
    for (let i = 0; i < this.expenses.length; i++) {
      this.totalAmount = this.totalAmount + this.expenses[i].amount;
    }
  }
}
