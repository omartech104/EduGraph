# 🎓 EduGraph | University Management API

EduGraph is a powerful **NestJS** backend designed to manage an academic ecosystem. It handles students, courses, and tags with a focus on complex database relationships and high-performance data retrieval.

## Project Structure
```text
src/
├── 👨‍🎓 students/   # Student profiles & enrollment
├── 📚 courses/    # Course logic & prerequisites
├── 🏷️ tags/       # Categorization & metadata
├── ⚙️ common/     # Zod validation & global pipes
└── 🌱 seeding/    # Database population & factories
```

## 🛠️ Tech Stack
* **Framework:** [NestJS](https://nestjs.com/)
* **ORM:** [TypeORM](https://typeorm.io/)
* **Database:** PostgreSQL
* **Validation:** [Zod](https://zod.dev/)
* **Mock Data:** [Faker.js](https://fakerjs.dev/)

## Key Features
* **Many-to-Many Relationships:** Students ↔️ Courses and Courses ↔️ Tags.
* **Self-Referencing Logic:** Course prerequisites (Courses pointing to other Courses) 🔄.
* **Automated Seeding:** Quickly populate your DB with 50+ interconnected records.
* **Robust Validation:** Zero-config type safety using Zod and NestJS Pipes.

## Getting Started

### 1️⃣ Installation
```bash
npm install
```

### 2️⃣ Database Configuration
Update your credentials in `src/dbConfig.ts`.

### 3️⃣ Initialize & Seed
Wipe the database and start fresh with sample data:
```bash
npm run seed
```

### 4️⃣ Run the App
```bash
npm run start:dev
```

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| 🟢 `GET` | `/students` | Fetch all students + course history |
| 🟢 `GET` | `/courses` | List all courses + tags + prereqs |
| 🟡 `POST` | `/courses` | Create a new course with relations |
| 🟢 `GET` | `/tags` | View all academic categories |

## 🛠️ Troubleshooting
* **❌ 404 Error:** Ensure the specific module is imported in `app.module.ts`.
* **❌ Null Constraint:** Run `npm run seed` to reset the schema if you added new columns.
* **❌ Type Error:** Ensure `@JoinTable()` is only on the owner side (Course entity).