Template Starter Monorepo: Angular + Spring Boot + MySQL

Ikhtisar
- Monorepo dengan dua proyek terpisah:
  - Frontend: Angular (Nx) di [`frontend/`](frontend/)
  - Backend: Spring Boot (Java 21) di [`backend/`](backend/)
- Tujuan: starter full‑stack yang bersih dengan REST API, CORS, proxy dev, manajemen environment, CI, dan dokumentasi jelas.

Struktur Repositori
- Tooling di root:
  - Target Make di [`Makefile`](Makefile) untuk install, dev, build, test
  - Workflow CI di [`.github/workflows/ci.yml`](.github/workflows/ci.yml)
  - Docker Compose MySQL di [`docker-compose.yml`](docker-compose.yml)
  - Konfigurasi workspace: [`pnpm-workspace.yaml`](pnpm-workspace.yaml), [`nx.json`](nx.json), [`tsconfig.base.json`](tsconfig.base.json)
  - Ignore Git: [`.gitignore`](.gitignore) sudah memasukkan backend/.env dan frontend/.env
- Backend (utama):
  - Aplikasi Spring Boot: [`backend/src/main/java/com/company/template/TemplateApplication.java`](backend/src/main/java/com/company/template/TemplateApplication.java)
  - REST controllers: [`backend/src/main/java/com/company/template/api/HelloController.java`](backend/src/main/java/com/company/template/api/HelloController.java), [`backend/src/main/java/com/company/template/api/UserController.java`](backend/src/main/java/com/company/template/api/UserController.java)
  - JPA entitas & repository: [`backend/src/main/java/com/company/template/user/User.java`](backend/src/main/java/com/company/template/user/User.java), [`backend/src/main/java/com/company/template/user/UserRepository.java`](backend/src/main/java/com/company/template/user/UserRepository.java), [`backend/src/main/java/com/company/template/post/Post.java`](backend/src/main/java/com/company/template/post/Post.java), [`backend/src/main/java/com/company/template/post/PostRepository.java`](backend/src/main/java/com/company/template/post/PostRepository.java)
  - Keamanan & CORS: [`backend/src/main/java/com/company/template/config/SecurityConfig.java`](backend/src/main/java/com/company/template/config/SecurityConfig.java), [`backend/src/main/java/com/company/template/config/SecurityBeansConfig.java`](backend/src/main/java/com/company/template/config/SecurityBeansConfig.java), [`backend/src/main/java/com/company/template/security/JwtAuthFilter.java`](backend/src/main/java/com/company/template/security/JwtAuthFilter.java), [`backend/src/main/java/com/company/template/security/JwtUtil.java`](backend/src/main/java/com/company/template/security/JwtUtil.java)
  - Konfigurasi & migrasi: [`backend/src/main/resources/application.properties`](backend/src/main/resources/application.properties), [`backend/src/main/resources/db/migration/V1__init.sql`](backend/src/main/resources/db/migration/V1__init.sql)
  - Contoh environment backend: [`backend/.env.example`](backend/.env.example)
- Frontend (utama):
  - Konfigurasi proyek Angular Nx: [`frontend/apps/app/project.json`](frontend/apps/app/project.json)
  - Proxy dev: [`frontend/proxy.conf.json`](frontend/proxy.conf.json)
  - Environment: [`frontend/apps/app/src/environments/environment.ts`](frontend/apps/app/src/environments/environment.ts), [`frontend/apps/app/src/environments/environment.prod.ts`](frontend/apps/app/src/environments/environment.prod.ts)
  - Contoh environment frontend: [`frontend/.env.example`](frontend/.env.example)
  - Generator env: [`frontend/scripts/env-to-ts.mjs`](frontend/scripts/env-to-ts.mjs)
  - Modul & komponen: [`frontend/apps/app/src/app/app.module.ts`](frontend/apps/app/src/app/app.module.ts), [`frontend/apps/app/src/app/components/users/users.component.ts`](frontend/apps/app/src/app/components/users/users.component.ts)
  - Layanan API: [`frontend/apps/app/src/app/services/api.service.ts`](frontend/apps/app/src/app/services/api.service.ts)
  - Unit test contoh: [`frontend/apps/app/src/app/app.component.spec.ts`](frontend/apps/app/src/app/app.component.spec.ts)

Prasyarat
- Node.js 18+ dan pnpm 9+
- Java 21 (Temurin/OpenJDK)
- MySQL (Docker atau lokal, mis. MAMP)
- Git

Langkah Setup

1. Instal Dependensi
- Di root repositori:
  - pnpm install
  - atau Make:
    - make install

2. Konfigurasi Backend (Spring Boot + MySQL)
- Konfigurasi melalui variabel lingkungan. Spring Boot membaca env yang diinjeksi shell/Makefile; tidak otomatis membaca backend/.env. Gunakan variabel berikut (lihat [`backend/.env.example`](backend/.env.example)):
  - DB_HOST, DB_PORT, DB_NAME, DB_USERNAME, DB_PASSWORD
  - SERVER_PORT (default 8081)
  - CORS_ORIGINS (default http://localhost:4300)
  - FLYWAY_ENABLED (true/false)
  - JPA_DDL_AUTO (none/update)
  - JWT_SECRET (HS256 >= 256 bit direkomendasikan)
- MySQL via Docker:
  - Mulai layanan MySQL:
    - make db-up
  - Jalankan backend (default 8081):
    - make backend-dev
  - Ekspektasi default: MySQL 127.0.0.1:3306, FLYWAY_ENABLED=true, JPA_DDL_AUTO=none.
- MySQL via MAMP (dev lokal):
  - Gunakan port 8889 dan aktifkan update skema JPA:
    - make backend-dev-mamp
  - Ini mematikan Flyway (FLYWAY_ENABLED=false) dan set JPA_DDL_AUTO=update untuk kemudahan dev.
- Referensi file konfigurasi:
  - [`backend/src/main/resources/application.properties`](backend/src/main/resources/application.properties)
- Migrasi (Flyway):
  - Baseline demo: [`backend/src/main/resources/db/migration/V1__init.sql`](backend/src/main/resources/db/migration/V1__init.sql)
  - Untuk Docker/MySQL 8 atau dev mirip produksi: gunakan FLYWAY_ENABLED=true dan JPA_DDL_AUTO=none.

3. Konfigurasi Frontend (Angular)
- Variabel lingkungan frontend:
  - Salin [`frontend/.env.example`](frontend/.env.example) menjadi frontend/.env untuk override:
    - API_BASE_URL=http://localhost:8081/api
    - FRONTEND_PORT=4300
- Generate environment.local.ts untuk dev dari frontend/.env:
  - make frontend-dev (generator berjalan otomatis)
  - atau make frontend-build (generator berjalan untuk build lokal)
  - Skrip: [`frontend/scripts/env-to-ts.mjs`](frontend/scripts/env-to-ts.mjs) menulis [`frontend/apps/app/src/environments/environment.local.ts`](frontend/apps/app/src/environments/environment.local.ts)
- Proxy dev ke backend:
  - [`frontend/proxy.conf.json`](frontend/proxy.conf.json) meneruskan /api ke http://localhost:8081
  - Aplikasi dev menggunakan environment.local.ts dengan API_BASE_URL '/api' agar proxy berfungsi.

4. Menjalankan Full Stack (Development)
- Opsi A: MAMP MySQL
  - Jalankan backend:
    - make backend-dev-mamp
  - Jalankan frontend:
    - make frontend-dev
  - Verifikasi via proxy:
    - curl -iS http://localhost:4300/api/hello
    - curl -iS http://localhost:4300/api/users
- Opsi B: Docker MySQL
  - Mulai DB:
    - make db-up
  - Jalankan backend:
    - make backend-dev
  - Jalankan frontend:
    - make frontend-dev
  - Verifikasi seperti di atas.

5. Build dan Test
- Frontend:
  - Build (konfigurasi lokal dari .env):
    - make frontend-build
  - Test:
    - make frontend-test
- Backend:
  - Build:
    - make backend-build
  - Test:
    - make backend-test
- Semua proyek:
  - Build: make build
  - Test: make test

Perintah Cepat

- Menjalankan backend dengan MAMP:
  - make backend-dev-mamp
  - Referensi: [`Makefile`](Makefile)

- Rangkaian build dan test penuh:
  - make frontend-build && make backend-build && make frontend-test && make backend-test

- Menjalankan Angular dev server langsung (tanpa Makefile):
  - pnpm nx serve app
  - Opsi:
    - pnpm nx serve app --port 4300 --proxy-config=frontend/proxy.conf.json
  - Referensi serve: [`frontend/apps/app/project.json`](frontend/apps/app/project.json)

Endpoint API
- Backend default berjalan di http://localhost:8081
- Endpoint tersedia:
  - GET /api/hello → string Hello
  - GET /api/users → array JSON users (awal kosong)
- Angular dev server:
  - Default di http://localhost:4300 (bisa diubah via FRONTEND_PORT)
  - Proxy meneruskan /api/* ke http://localhost:8081/*

Catatan Konfigurasi
- Port:
  - FRONTEND_PORT default 4300 (set di [`Makefile`](Makefile); override: FRONTEND_PORT=4301 make frontend-dev)
  - BACKEND_PORT default 8081 (override: BACKEND_PORT=8090 make backend-dev)
- CORS:
  - Origin diizinkan dikonfigurasi via CORS_ORIGINS (default http://localhost:4300). Lihat [`backend/src/main/java/com/company/template/config/SecurityConfig.java`](backend/src/main/java/com/company/template/config/SecurityConfig.java).
- JWT secret:
  - Gunakan HS256 key yang kuat via JWT_SECRET; ada fallback untuk secret lemah saat dev di [`backend/src/main/java/com/company/template/config/SecurityBeansConfig.java`](backend/src/main/java/com/company/template/config/SecurityBeansConfig.java).
- Environments:
  - Dev: environment.local.ts dihasilkan dari frontend/.env dan dipilih via konfigurasi "local" di [`frontend/apps/app/project.json`](frontend/apps/app/project.json).
  - Production: file replacements beralih ke environment.prod.ts saat build.

CI
- Workflow di [`.github/workflows/ci.yml`](.github/workflows/ci.yml):
  - Backend job: MySQL 8 service, set env, build & test Gradle.
  - Frontend job: Node + pnpm, build Angular (production), jalankan Jest tests.

Keamanan & Rahasia
- Jangan commit rahasia. Gunakan file .env lokal; contoh disediakan:
  - Backend: [`backend/.env.example`](backend/.env.example)
  - Frontend: [`frontend/.env.example`](frontend/.env.example)
- Diabaikan Git:
  - [`backend/.env`](backend/.env) dan [`frontend/.env`](frontend/.env) sudah ada di [`.gitignore`](.gitignore).

Ubah Repo Menjadi Template GitHub
- Commit dan push semua kode ke GitHub.
- Buka Settings repositori → General.
- Aktifkan “Template repository”.
- Pengguna dapat klik “Use this template” untuk memulai dari starter ini.

Troubleshooting
- Proxy 504 atau ECONNREFUSED:
  - Pastikan backend berjalan di port yang diharapkan (default 8081). Coba curl http://localhost:8081/api/hello.
- Kegagalan koneksi MySQL:
  - MAMP: cek port 8889 dan kredensial root/root.
  - Docker: pastikan make db-up sudah berjalan; cek log dengan make db-logs.
- Angular test “unknown element”:
  - Pastikan deklarasi komponen & NgModule di [`frontend/apps/app/src/app/app.module.ts`](frontend/apps/app/src/app/app.module.ts).
- Konflik port:
  - Override via variabel Make: FRONTEND_PORT=4301 make frontend-dev.

Catatan
- Template minimal namun condong produksi:
  - Angular 18 (Nx) dengan Jest siap ESM (jest-preset-angular).
  - Spring Boot 3.x dengan Web, JPA, Security, MySQL driver; CORS terkonfigurasi.
  - Flyway untuk skema DB saat sesuai; JPA DDL update untuk dev lokal sederhana.
- Kembangkan entitas, repository, controller, serta rute/komponen Angular sesuai kebutuhan domain aplikasi.