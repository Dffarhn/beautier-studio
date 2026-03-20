# 🧱 Tech Stack & Modular Architecture Guidelines

## 🧠 Overview

Dokumen ini menjelaskan:

* Tech stack yang digunakan
* Aturan penggunaan library
* Struktur modular (feature-based)
* Best practices agar code scalable dan maintainable

---

# 📦 Tech Stack

## 🔹 Core

* React (Vite)
* JavaScript
* Tailwind CSS
* Zustand

---

## 🔹 Routing

* react-router-dom

Digunakan untuk:

* Navigasi halaman (Landing, Services, Therapist, Booking)

---

## 🔹 API & Data Fetching

### Axios

* HTTP client untuk request API
* Menggunakan instance global

### TanStack Query (React Query)

Digunakan untuk:

* Fetch data dari server
* Caching
* Loading & error state

---

## 🔹 State Management

### Zustand

Digunakan untuk:

* State global (booking flow, selected services)

**Bukan untuk:**

* Server data (gunakan React Query)

---

## 🔹 Form Handling

### React Hook Form

Digunakan untuk:

* Form booking
* Input handling

### Zod

Digunakan untuk:

* Schema validation

### @hookform/resolvers

Digunakan untuk:

* Integrasi Zod dengan React Hook Form

---

## 🔹 Utilities

### clsx

* Conditional className

### tailwind-merge

* Merge class Tailwind agar tidak konflik

---

## 🔹 Date Handling

### dayjs

* Format dan manipulasi tanggal (booking date)

---

## 🔹 Icons

### lucide-react

* Icon UI

---

# 🧠 Arsitektur

## 🎯 Prinsip Utama

* Pisahkan berdasarkan **feature**, bukan hanya folder teknis
* UI, logic, dan data harus terpisah
* Mudah di-scale tanpa refactor besar

---

# 🗂️ Struktur Folder (Flexible)

> ⚠️ Nama folder tidak harus sama, yang penting konsepnya

```bash
src/
 ├── app/
 ├── shared/
 ├── features/
 ├── pages/
```

---

## 📁 app/

Berisi setup global:

* Router
* Provider (React Query, dll)

---

## 📁 shared/

Reusable global (dipakai lintas fitur)

```bash
shared/
 ├── ui/        # Button, Card, Input
 ├── hooks/     # custom hooks
 ├── lib/       # axios instance
 ├── utils/     # helper functions
 ├── types/     # global types
```

---

## 📁 features/

Berisi logic per domain

Contoh:

```bash
features/
 ├── service/
 ├── therapist/
 ├── booking/
```

---

### 🔹 Struktur dalam Feature

Contoh: service

```bash
service/
 ├── api/          # API calls
 ├── hooks/        # custom hooks (React Query)
 ├── components/   # UI spesifik feature
 ├── types.js
```

---

## 📁 pages/

Halaman utama (routing level)

```bash
pages/
 ├── home/
 ├── services/
 ├── therapists/
 ├── booking/
```

---

# 🔄 Data Flow

## 🔹 Server Data

* Gunakan React Query
* Jangan simpan di Zustand

---

## 🔹 UI State

* Gunakan Zustand

Contoh:

* selected services
* booking step

---

## 🔹 Form State

* Gunakan React Hook Form

---

# 🧩 Contoh Implementasi

## 🔹 Zustand Store (Booking)

```js
import { create } from 'zustand';

export const useBookingStore = create((set) => ({
  services: [],
  addService: (service) =>
    set((state) => ({
      services: [...state.services, service],
    })),
}));
```

---

## 🔹 React Query Hook

```js
import { useQuery } from '@tanstack/react-query';
import { getServices } from '../api/getServices';

export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: getServices,
  });
};
```

---

## 🔹 Axios Instance

```js
import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3000',
});
```

---

# ⚠️ Best Practices

## ✅ Lakukan

* Pisahkan UI, logic, dan API
* Gunakan React Query untuk fetch data
* Gunakan Zustand untuk state global ringan
* Buat reusable component di shared/ui

---

## ❌ Hindari

* Fetch API langsung di component
* Menyimpan server data di Zustand
* Folder campur aduk tanpa struktur
* Logic besar di dalam component

---

# 🚀 Scaling Strategy

Saat aplikasi berkembang:

Tambahkan:

```bash
features/
 ├── auth/
 ├── admin/
```

Tanpa perlu mengubah struktur besar

---

# 🧠 Summary

* Gunakan React Query untuk server state
* Gunakan Zustand untuk UI state
* Gunakan feature-based modular structure
* Fokus pada separation of concerns

Dengan aturan ini:
➡️ Codebase tetap rapi walaupun fitur bertambah
➡️ Mudah di-maintain dan di-scale
