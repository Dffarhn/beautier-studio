# 🎨 UX & Visual PRD — Landing Page (Salon Booking MVP)

## 🧠 Design Philosophy

Landing page ini bukan sekadar informatif, tapi harus:

* Menarik secara visual dalam 3 detik pertama
* Membimbing user tanpa mikir terlalu banyak
* Mendorong user ke aksi: **booking**

---

# 🎨 1. Color Strategy (Bukan Sekadar Cantik)

## 🔥 Tujuan Penggunaan Warna

* Mengarahkan perhatian user
* Membedakan aksi utama vs sekunder
* Memberikan rasa “clean & premium”

---

## 🎯 Color Roles

### 1. Primary Color (Action Driver)

```css
#BE123C
```

**Digunakan untuk:**

* CTA button (Book Now)
* Highlight aktif (selected service)
* Link penting

**UX Insight:**
➡️ User harus langsung tahu: “ini tombol yang harus diklik”

---

### 2. Secondary Color (Support & Hover)

```css
#F9A8D4
```

**Digunakan untuk:**

* Hover state
* Badge / highlight ringan
* Background kecil (chip/filter)

**UX Insight:**
➡️ Memberi feedback tanpa mengganggu fokus utama

---

### 3. Background Color

```css
#FFF7F9
```

**Digunakan untuk:**

* Section background

**UX Insight:**
➡️ Soft pink → kesan clean, calming, dan beauty-related
➡️ Menghindari tampilan terlalu “keras” seperti putih polos

---

### 4. Surface (Card)

```css
#FFFFFF
```

**Digunakan untuk:**

* Card service
* Card therapist
* Paket

**UX Insight:**
➡️ Membuat konten “terangkat” dari background

---

### 5. Text Hierarchy

```css
Primary: #1F2937
Secondary: #6B7280
```

**UX Insight:**
➡️ User bisa scan cepat tanpa bingung

---

# 🧠 2. UX Behavior (Cara User Berpikir)

## 🔥 Prinsip Utama

> “Don’t make me think”

User harus:

* Scroll → paham
* Lihat → klik
* Pilih → booking

---

# 🧩 3. Section-by-Section UX Breakdown

---

## 🧭 Navbar

### UX Behavior

* User yang sudah siap → langsung klik **Book Now**
* User yang masih explore → pakai nav

### Rules

* Sticky
* CTA harus selalu terlihat
* Background berubah saat scroll (transparan → solid)

---

## 🖼️ Hero Section (Above The Fold)

### UX Goal

* Menarik perhatian
* Memberikan “hasil akhir” (bukan proses)

### UX Rules

* Gunakan foto hasil (after styling)
* Overlay gelap ringan untuk readability
* CTA harus kontras dengan background

---

### CTA Behavior

* Primary: warna **primary**
* Secondary: outline / ghost

---

## 💇 Our Service

### UX Goal

* Memberikan pilihan tanpa overwhelm

### UX Rules

* Maksimal 4 kategori
* Gunakan icon + label
* Card clickable (bukan cuma button)

---

### Interaction

* Hover → naik sedikit + shadow
* Click → masuk ke service page

---

## 📦 Paket Service

### UX Goal

* Mengurangi decision fatigue
* Meningkatkan AOV (average order value)

---

### UX Rules

* Highlight 1 paket (recommended)
* Tampilkan:

  * isi paket
  * total harga
  * saving (optional)

---

### Visual Hierarchy

* Paket utama:

  * border primary
  * badge “Best Choice”

---

## 🧑‍⚕️ Therapist

### UX Goal

* Membangun trust
* Memberikan rasa personal

---

### UX Rules

* Gunakan foto real (bukan stock)
* Max 4–6 therapist (jangan terlalu banyak)

---

### Interaction

* Hover → tampilkan specialization detail

---

## 📍 Outlet

### UX Goal

* Memberikan kejelasan lokasi

---

### UX Rules

* Tampilkan alamat singkat
* Optional: map preview
* Jangan terlalu panjang

---

## 📌 FAB (Floating Action Button)

### UX Goal

* Shortcut untuk action utama

---

### Rules

* Selalu visible
* Gunakan primary color
* Icon jelas (WA / calendar)

---

### Behavior

* Click:

  * scroll ke booking
  * atau open WhatsApp

---

## 📉 UX Anti-Pattern (Harus Dihindari)

❌ Terlalu banyak pilihan di awal
❌ CTA tidak terlihat
❌ Semua warna sama (tidak ada hierarchy)
❌ Text terlalu panjang
❌ Tidak ada feedback hover

---

# ⚡ 4. Interaction Design

## Hover State

* Scale: 1.02
* Shadow: meningkat
* Warna: sedikit lebih gelap

---

## Button States

### Default

* Primary color

### Hover

```css
#9D174D
```

### Disabled

* opacity 50%

---

# 🧠 5. Conversion Strategy

## Above The Fold

➡️ Visual + CTA

---

## Middle Section

➡️ Service + Paket
➡️ bantu user decide

---

## Bottom Section

➡️ Therapist + Outlet
➡️ build trust

---

## Sticky Elements

* Navbar CTA
* FAB

---

# 🚀 Final Insight

Landing page ini bukan sekadar tampilan, tapi:

* Warna → mengarahkan perhatian
* Layout → membimbing user
* CTA → mengunci conversion

Jika dieksekusi dengan benar:
➡️ user tidak perlu berpikir panjang untuk booking
