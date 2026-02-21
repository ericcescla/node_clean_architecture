project-root/
│
├── src/
│ ├── domain/
│ │ ├── entities/
│ │ │ └── User.js
│ │ └── repositories/
│ │ └── UserRepository.js
│ │
│ ├── application/
│ │ └── usecases/
│ │ ├── CreateUser.js
│ │ ├── GetUsers.js
│ │ ├── GetUserById.js
│ │ ├── UpdateUser.js
│ │ ├── DeleteUser.js
│ │ └── index.js
│ │
│ ├── infrastructure/
│ │ ├── database/
│ │ │ └── postgres.js
│ │ └── repositories/
│ │ └── UserRepositoryPostgres.js
│ │
│ ├── interfaces/
│ │ ├── controllers/
│ │ │ └── UserController.js
│ │ └── routes/
│ │ └── user.routes.js
│ │
│ ├── app.js
│ └── server.js
│
├── package.json
└── sql/
└── users.sql