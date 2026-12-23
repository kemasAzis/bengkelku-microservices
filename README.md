# bengkelku-microservices
Bengkelku (servis kendaraan) pelanggan memesan slot servis dan memantau progres pengerjaan

# BengkelKu Microservices & API Gateway

Backend API berbasis arsitektur **Microservices** menggunakan **NestJS**, **Prisma ORM**, **MariaDB**, **Swagger (OpenAPI)**, **GraphQL**, dan **Docker Compose** untuk studi kasus pemesanan slot dan pemantauan progres servis kendaraan (**BengkelKu**).

## 🏗️ Arsitektur Layanan

| Layanan | Protokol / Port | Database | Deskripsi |
| :--- | :--- | :--- | :--- |
| `gateway` | HTTP `3000` | *In-memory* (Auth) | Pintu masuk tunggal, JWT/RBAC, Swagger, GraphQL, URI Versioning (`/v1`, `/v2`), Komposisi data |
| `service-kendaraan` | TCP `5001` | `bengkelku_db` | Manajemen data kendaraan pelanggan |
| `service-jadwal` | TCP `5002` | `bengkelku_jadwal_db` | Manajemen slot jadwal & kuota servis |
| `service-servis` | TCP `5003` | `bengkelku_servis_db` | Transaksi, status progres, dan biaya servis |

## 🚀 Teknologi yang Digunakan
- **Node.js v22** & **TypeScript**
- **NestJS** (`@nestjs/microservices`, `@nestjs/graphql`, `@nestjs/swagger`)
- **Prisma ORM v6** & **MariaDB 11**
- **Apollo Server** & `@as-integrations/express5`
- **Passport JWT**, `bcrypt`, & Role-Based Access Control (RBAC)
- **Jest** (ESM mode) untuk Unit Testing
- **Docker** & **Docker Compose**

## 🐳 Cara Menjalankan dengan Docker Compose

Pastikan **Docker Desktop** sudah berjalan, lalu jalankan perintah berikut dari folder root:

```bash
# Build seluruh image satu per satu (opsional, lebih stabil)
docker compose build gateway
docker compose build service-kendaraan
docker compose build service-jadwal
docker compose build service-servis

# Jalankan seluruh sistem di latar belakang
docker compose up -d

# Cek status container
docker compose ps