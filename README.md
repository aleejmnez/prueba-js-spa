
**Workspace Reservation System SPA**

## Overview

This project consists of developing a Single Page Application (SPA) using JavaScript, Vite, TailwindCSS, and JSON Server.

The application simulates a workspace reservation system where users can authenticate, navigate through protected routes, and manage information consumed from a simulated API.

The main objective is to evaluate knowledge related to:

- SPA Architecture
- Authentication
- Role management
- Route protection
- Session persistence
- API consumption
- DOM manipulation
- Code modularization
- Development best practices

---

## Problem Context

A company has different shared workspaces available:

- Meeting rooms
- Private offices
- Coworking spaces
- Auditoriums

To prevent scheduling conflicts and improve internal organization, a platform is required to manage reservations for these spaces.

The application must accommodate two roles:

### Administrator (admin)

Can:

- View all reservations
- Create reservations
- Edit reservations
- Delete reservations
- Approve or reject reservations
- Manage workspaces
- Access administrative modules

### User (user)

Can:

- Check available spaces
- Create reservations
- View only their own reservations
- Modify pending reservations
- Cancel their own reservations

---

## Technologies Used

- JavaScript ES6+
- Vite
- TailwindCSS
- JSON Server
- Concurrently
- HTML5
- CSS3

---

## Base Structure Provided

```txt
src
├── assets
├── components
│   └── Sidebar.js
├── controllers
│   └── login.controller.js
├── router
│   └── router.js
├── views
│   ├── loginView.js
│   ├── homeView.js
│   └── notFound.js
├── utils.js
├── main.js
└── style.css
```

---

## Architecture Explanation

### Components

Contains reusable interface components.

Example:

```txt
components/
└── Sidebar.js
```

The Sidebar can be reused across different views and centralizes the main navigation of the system.

### Controllers

Contain the business logic and application events.

Example:

```txt
controllers/
└── login.controller.js
```

Responsibilities:

- Capture form events
- Validate credentials
- Consume the API
- Manage user login
- Redirect users

### Views

Represent the application screens.

Currently:

- Login
- Home
- Not Found (404)

Each view returns an HTML template that is dynamically rendered inside the main container.

### Router

Manages the internal navigation of the SPA.

Responsibilities:

- Render views
- Manage routes
- Protect private views
- Redirect users
- Display 404 pages

### Utils

Contains reusable helper functions.

Currently:

- Save session
- Get session
- Delete session
- Validate authentication

---

## Simulated API

The application uses JSON Server to simulate a REST API.

Example of an administrator user:

```json
{
  "id": 1,
  "email": "admin@test.com",
  "password": "123456",
  "role": "admin"
}
```

Example of a standard user:

```json
{
  "id": 2,
  "email": "user@test.com",
  "password": "123456",
  "role": "user"
}
```

---

## Environment Setup

Install dependencies:

```bash
npm install
```

Run project:

```bash
npm run dev
```

This command simultaneously starts:

- Vite
- JSON Server

thanks to the use of Concurrently.

---

## Suggested Scripts

```json
{
  "scripts": {
    "client": "vite",
    "server": "json-server --watch db.json --port 3000",
    "dev": "concurrently \"npm run client\" \"npm run server\""
  }
}
```

---

## Test Credentials

Administrator:

```txt
admin@test.com
123456
```

User:

```txt
user@test.com
123456
```

---

## Base Features Included

- Functional login
- API consumption via JSON Server
- Session persistence with LocalStorage
- Logout
- SPA Router
- Basic route protection
- Reusable Sidebar
- Custom 404 page
- TailwindCSS configuration
- Vite configuration

---

## Pending Modules to Develop

Coders must implement:

- CRUD for reservations
- CRUD for spaces
- Role management
- Advanced guards
- Permission validations
- Administrative dashboard
- Statistics
- Filters and search
- Notifications
- Business rules

---


