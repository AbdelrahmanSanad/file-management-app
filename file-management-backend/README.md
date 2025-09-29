# 📂 File Management Backend (NestJS + Prisma + PostgreSQL)

## 🚀 Tech Stack

- [NestJS](https://nestjs.com/) (backend framework)
- [Prisma](https://www.prisma.io/) (ORM)
- [PostgreSQL](https://www.postgresql.org/) (database)
- [JWT](https://jwt.io/) (authentication)
- [Docker](https://www.docker.com/) (database container)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the project

```bash
git clone https://github.com/your-repo/file-management-app.git
cd file-management-app/backend

### 1️⃣ Clone the project
install dependencies

npm i


docker run --name file_management_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=file_management \
  -p 5432:5432 \
  -d postgres


 DTABASE_URL="postgresql://postgres:postgres@localhost:5432/file_management?schema=public"

JWT_ACCESS_SECRET=youraccesstokensecret
JWT_ACCESS_EXPIRES=1h

JWT_REFRESH_SECRET=yourrefreshtokensecret
JWT_REFRESH_EXPIRES=7d
```

npx prisma migrate dev --name init
npx prisma generate

npm run start:dev
