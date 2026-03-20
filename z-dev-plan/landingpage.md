# 📄 PRD — Landing Page (Salon Booking MVP)

## 🧠 Goal

* Menarik perhatian user dalam 3 detik pertama
* Menunjukkan hasil (visual salon)
* Mengarahkan user ke booking secepat mungkin

---

# 🧩 Struktur Landing Page

## 1. Navbar

### Tujuan

* Navigasi cepat
* Akses booking langsung

### Isi

* Logo (kiri)
* Menu:

  * Home
  * Services
  * Therapist
  * Contact
* CTA (kanan): **Book Now**

### UX Rules

* Sticky navbar
* Background transparan → solid saat scroll
* CTA harus standout (primary color)

---

## 2. Hero Banner (Full Screen)

### Tujuan

* First impression kuat
* Show result (bukan tempat)

### Konten

* Background: image/video hasil salon (before/after / model)
* Overlay gradient biar readable

### Text

* Headline:

  > “Feel Confident With Your Best Look”
* Subtext:

  > Hair, beauty, and relaxation in one place

### CTA

* Primary: **Book Now**
* Secondary: **Explore Services**

---

## 3. Our Service

### Tujuan

* Quick overview layanan

### Layout

Grid 3–4 card

### Card isi:

* Icon / image kecil
* Nama category
* Short desc

### Contoh:

* Hair Treatment
* Nail Care
* Facial
* Spa & Relaxation

### UX

* Hover effect
* Click → ke service page

---

## 4. Paket Service (Bundles)

### Tujuan

* Upsell
* Bikin user gak mikir terlalu banyak

### Layout

Card horizontal / carousel

### Card isi:

* Nama paket (e.g. “Full Makeover”)
* List service:

  * Hair Cut
  * Hair Coloring
  * Treatment
* Duration total
* Price bundle (lebih murah dari satuan)
* CTA: Book Now

---

## 5. Therapist & Outlet

### Tujuan

* Trust + transparansi

---

### 🔹 Therapist Section

#### Layout

Card grid / slider

#### Isi:

* Foto
* Nama
* Specialization
* Experience

---

### 🔹 Outlet Section

#### Layout

List / card

#### Isi:

* Nama outlet
* Alamat
* Jam buka
* (optional) map preview

---

## 6. Footer

### Tujuan

* Informasi lengkap + navigation

### Struktur:

#### 🔹 Brand

* Logo
* tagline

#### 🔹 Navigation

* Home
* Services
* Therapist
* Booking

#### 🔹 Contact

* Phone
* WhatsApp
* Address

#### 🔹 Social (optional)

* Instagram
* TikTok

---

## 7. FAB (Floating Action Button)

### Posisi

* kanan bawah

---

### Fungsi

Pilih salah satu:

1. **WhatsApp chat**
2. **Quick Book**
3. **Scroll to booking**

---

### UX Rules

* Selalu visible
* Icon jelas (WA / calendar)
* Ada hover animation

---

# 🎨 Design Rules

## Style

* Clean
* Elegant
* Soft shadow
* Rounded (2xl)

---

## Spacing

* Section padding: 80–120px
* Container max-width: 1200px

---

## Typography

* Heading: bold
* Body: medium / regular

---

# 🎯 Conversion Strategy

## 🔥 Above the fold:

* Hero harus langsung:

  * nunjukin hasil
  * ada CTA

---

## 🔥 Mid page:

* Service + Paket
  ➡️ bantu user decide

---

## 🔥 Bottom:

* Therapist + Outlet
  ➡️ build trust

---

## 🔥 Sticky CTA:

* Navbar + FAB

---

# 📦 Mock Content

## Hero

* Image: model rambut after styling
* CTA: “Book Now”

---

## Service

```json
[
  "Hair Treatment",
  "Facial",
  "Nail Care",
  "Spa"
]
```

---

## Paket

```json
[
  {
    "name": "Full Makeover",
    "price": 500000
  },
  {
    "name": "Relax Package",
    "price": 300000
  }
]
```

---

## Therapist

```json
[
  {
    "name": "Siti",
    "specialization": "Hair Styling"
  },
  {
    "name": "Dewi",
    "specialization": "Facial & Spa"
  }
]
```

---

## Outlet

```json
[
  {
    "name": "Semarang Outlet",
    "address": "Jl. Pandanaran No. 10"
  }
]
```

---

# 🧠 Summary

Landing page ini harus:

* Visual kuat (hero)
* Informasi cukup (service & paket)
* Trust (therapist & outlet)
* CTA jelas (booking + FAB)

Flow:

```text
Hero → Service → Paket → Therapist → Outlet → CTA → Footer
```

Jika dieksekusi dengan baik:
➡️ user bisa langsung booking tanpa mikir panjang
