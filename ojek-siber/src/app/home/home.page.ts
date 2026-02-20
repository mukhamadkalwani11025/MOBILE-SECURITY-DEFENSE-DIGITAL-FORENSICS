import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ToastController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    HttpClientModule
  ]
})
export class HomePage {

  username: string = '';
  password: string = '';
  isFakeGPS: boolean = false; // Simulasi tombol tuyul

  constructor(
    private http: HttpClient,
    private toast: ToastController
  ) {}

  // DEMO SQL INJECTION (VULNERABLE)
  loginVulnerable() {
    const data = {
      username: this.username,
      password: this.password
    };

    this.http.post<any>('http://localhost:3000/api/login-vulnerable', data)
      .subscribe({
        next: (res) => this.showToast(res.message, 'warning'),
        error: () => this.showToast('Login Gagal', 'danger')
      });
  }

  // DEMO LOGIN AMAN
  loginSecure() {
    const data = {
      username: this.username,
      password: this.password
    };

    this.http.post<any>('http://localhost:3000/api/login-secure', data)
      .subscribe({
        next: (res) => this.showToast(res.message, 'success'),
        error: () => this.showToast('Login Gagal', 'danger')
      });
  }

  // DEMO FAKE GPS LOGGING
  kirimLokasi() {
    const payload = {
      lat: -6.732023,
      lng: 108.552319,
      isMock: this.isFakeGPS
    };

    this.http.post<any>('http://localhost:3000/api/absen-lokasi', payload)
      .subscribe({
        next: (res) => this.showToast(res.message, 'primary'),
        error: (err) => this.showToast(err.error?.message || 'Gagal kirim lokasi', 'danger')
      });
  }

  async showToast(message: string, color: string) {
    const toast = await this.toast.create({
      message: message,
      duration: 2000,
      color: color,
      position: 'top'
    });
    await toast.present();
  }
}
