# Accord HRM - Human Resource Management System

A comprehensive full-stack web application for Human Resource Management, featuring a payroll calculator with Bangladesh income tax computation, user authentication, and contact management.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Components](#components)
- [Views/Pages](#viewspages)
- [Routing & Authentication](#routing--authentication)
- [Configuration](#configuration)
- [Scripts](#scripts)

---

## Overview

Accord HRM is a modern Human Resource Management application built with Vue.js and Express.js. The application provides essential HR tools including:

- **Payroll Calculator**: Comprehensive Bangladesh income tax calculation with progressive tax slabs
- **User Authentication**: Secure registration and login system
- **Contact Management**: Contact form for user inquiries and message storage
- **Company Information**: Mission, vision, and about pages

---

## Features

### Payroll Calculator

The main feature of the application - a comprehensive tax calculator for Bangladesh income tax:

- **Input Parameters**:
  - Monthly gross salary (BDT currency)
  - Fiscal year selection (2025-2026, 2024-2025)
  - Location (Dhaka, Chittagong, Other)
  - Gender (Male, Female - affects tax brackets)
  - Annual investment amount
  - Advance tax already paid

- **Tax Calculation Logic**:
  - Progressive tax slabs based on income ranges
  - Gender-based tax bracket adjustments
  - Exemption rules (lower of 1/3 annual income or 500,000 BDT)
  - Minimum tax thresholds by location
  - Investment rebate calculations

- **Tax Slabs (Male)**:
  | Income Range (BDT) | Tax Rate |
  |-------------------|----------|
  | First 375,000     | 0%       |
  | Next 100,000      | 5%       |
  | Next 400,000      | 10%      |
  | Next 500,000      | 15%      |
  | Next 500,000      | 20%      |
  | Next 2,000,000    | 25%      |
  | Balance           | 30%      |

- **Output Display**:
  - Monthly tax and take-home salary summary
  - Interactive accordion with detailed breakdowns
  - Doughnut chart visualization
  - Income details table
  - Tax liability slab breakdown
  - Investment credit calculations

### Authentication System

- User registration with email validation
- Login with email/password credentials
- Password confirmation validation
- Session management using localStorage
- Route guards for protected pages
- Dynamic navbar based on auth status

### Contact Form

- Name, email, subject, and message fields
- Form validation
- API submission with success/error notifications
- Automatic form reset on submission

### Informational Pages

- **Home**: Hero carousel with feature cards
- **About**: Company story and team information
- **Mission**: Company mission with core values
- **Vision**: Future-focused vision statement

---

## Technology Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| Vue.js | 2.6.14 | Progressive JavaScript framework |
| Bootstrap Vue | 2.23.1 | Bootstrap 4 components for Vue |
| Bootstrap | 4.6.2 | CSS framework |
| Vue Router | 3.5.4 | Client-side routing |
| Axios | 1.13.2 | HTTP client for API requests |
| Chart.js | 2.9.4 | Data visualization |
| Vue-ChartJS | 3.5.1 | Vue wrapper for Chart.js |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Express.js | 5.2.1 | Web framework |
| Lowdb | 1.0.0 | Lightweight JSON database |
| CORS | 2.8.5 | Cross-origin resource sharing |
| Body-parser | 2.2.2 | Request body parsing |

### Build & Development

| Technology | Purpose |
|------------|---------|
| Vue CLI 5.0.0 | Build tooling |
| Babel 7.12.16 | JavaScript transpiler |
| ESLint 7.32.0 | Code quality |
| Node.js | Runtime environment |

---

## Project Structure

```
bootstrap-vue-app/
├── public/                         # Static assets
│   ├── index.html                  # Main HTML entry point
│   ├── favicon.ico                 # Site favicon
│   └── favicon.png                 # Site favicon (PNG)
│
├── src/
│   ├── main.js                     # Application entry point
│   ├── App.vue                     # Root component
│   │
│   ├── router/
│   │   └── index.js                # Route definitions & auth guards
│   │
│   ├── components/                 # Reusable components
│   │   ├── Navbar.vue              # Navigation bar (auth-aware)
│   │   ├── Footer.vue              # Site footer
│   │   ├── PayrollChart.vue        # Doughnut chart for payroll
│   │   └── HelloWorld.vue          # Default Vue component
│   │
│   ├── views/                      # Page-level components
│   │   ├── Home.vue                # Landing page with carousel
│   │   ├── About.vue               # Company information
│   │   ├── Mission.vue             # Company mission statement
│   │   ├── Vision.vue              # Company vision statement
│   │   ├── Login.vue               # User login form
│   │   ├── Signup.vue              # User registration form
│   │   ├── PayrollCalculator.vue   # Tax calculator (main feature)
│   │   ├── Dashboard.vue           # Protected dashboard
│   │   └── Contact.vue             # Contact form
│   │
│   └── assets/
│       └── logo.png                # Application logo
│
├── server.js                       # Express backend server
├── db.json                         # JSON database (users & messages)
├── package.json                    # Dependencies & scripts
├── vue.config.js                   # Vue CLI configuration
├── jsconfig.json                   # JavaScript compiler options
├── babel.config.js                 # Babel transpilation config
└── .gitignore                      # Git ignore rules
```

---

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm (v6 or higher)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd bootstrap-vue-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the backend server**:
   ```bash
   npm run api
   ```
   The API server will run on `http://localhost:3000`

4. **Start the frontend development server** (in a new terminal):
   ```bash
   npm run serve
   ```
   The Vue app will run on `http://localhost:8080`

5. **Open in browser**:
   Navigate to `http://localhost:8080`

### Production Build

```bash
npm run build
```

This creates a production-ready build in the `dist/` directory.

---

## API Documentation

### Base URL

```
http://localhost:3000
```

### Endpoints

#### Register User

```http
POST /register
```

**Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
```

**Response (201 Created)**:
```json
{
  "id": 1234567890,
  "name": "string",
  "email": "string",
  "password": "string"
}
```

**Errors**:
- `400`: Email already registered

---

#### Login User

```http
POST /login
```

**Request Body**:
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200 OK)**:
```json
{
  "id": 1234567890,
  "name": "string",
  "email": "string"
}
```
*Note: Password is excluded from response*

**Errors**:
- `400`: Email and password required
- `401`: Invalid credentials

---

#### Submit Contact Message

```http
POST /messages
```

**Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string"
}
```

**Response (201 Created)**:
```json
{
  "id": 1234567890,
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string"
}
```

---

## Database Schema

The application uses Lowdb with a JSON file (`db.json`) for data storage.

### Schema Structure

```json
{
  "users": [
    {
      "id": "<timestamp>",
      "name": "<string>",
      "email": "<string>",
      "password": "<string>"
    }
  ],
  "messages": [
    {
      "id": "<timestamp>",
      "name": "<string>",
      "email": "<string>",
      "subject": "<string>",
      "message": "<string>"
    }
  ]
}
```

---

## Components

### Navbar (`src/components/Navbar.vue`)

- Responsive navigation bar with Bootstrap styling
- Dynamic display based on authentication status
- Shows Login/Signup links when not authenticated
- Hides auth links when user is logged in
- Dark gradient background with green accent border
- Mobile-friendly hamburger menu

### Footer (`src/components/Footer.vue`)

- Site-wide footer component
- Contains copyright and company information
- Styled to match application theme

### PayrollChart (`src/components/PayrollChart.vue`)

- Doughnut chart component using Vue-ChartJS
- Displays tax vs. take-home salary breakdown
- Reactive updates when data changes
- Color-coded segments (red for tax, green for take-home)

---

## Views/Pages

### Home (`src/views/Home.vue`)

- Landing page with hero carousel (3 slides)
- Feature cards showcasing HR tools
- Call-to-action sections
- Responsive grid layout

### PayrollCalculator (`src/views/PayrollCalculator.vue`)

- Main feature - comprehensive tax calculator
- Form inputs for salary and tax parameters
- Real-time calculation on form submission
- Accordion-style detailed breakdowns
- Integrated doughnut chart visualization
- Tax slab tables and summaries

### Login (`src/views/Login.vue`)

- User authentication form
- Email and password fields
- Form validation
- Error handling with toast notifications
- Redirects to dashboard on success

### Signup (`src/views/Signup.vue`)

- User registration form
- Name, email, password, confirm password fields
- Password match validation
- Email uniqueness check
- Redirects to login on success

### Dashboard (`src/views/Dashboard.vue`)

- Protected page (requires authentication)
- User dashboard placeholder
- Route guard redirects unauthenticated users

### Contact (`src/views/Contact.vue`)

- Contact form with name, email, subject, message
- Form validation
- API submission to store messages
- Success/error toast notifications

### About, Mission, Vision

- Informational pages about the company
- Styled cards with icons and content
- Consistent design with application theme

---

## Routing & Authentication

### Route Definitions

| Path | Component | Auth Required |
|------|-----------|---------------|
| `/` | Home | No |
| `/about` | About | No |
| `/mission` | Mission | No |
| `/vision` | Vision | No |
| `/login` | Login | No |
| `/signup` | Signup | No |
| `/payroll` | PayrollCalculator | No |
| `/dashboard` | Dashboard | Yes |
| `/contact` | Contact | No |

### Authentication Flow

1. **Registration**: User submits signup form → API creates user → Redirects to login
2. **Login**: User submits credentials → API validates → User stored in localStorage → Redirects to dashboard
3. **Session Check**: Navigation guard checks localStorage for user data
4. **Protected Routes**: Routes with `requiresAuth: true` redirect to login if no session

### Route Guard Implementation

```javascript
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('user');
  if (to.matched.some(record => record.meta.requiresAuth) && !isAuthenticated) {
    next('/login');
  } else {
    next();
  }
});
```

---

## Configuration

### Vue Configuration (`vue.config.js`)

- Sets HTML page title to "Accord HRM"
- Configures webpack via chainWebpack
- Enables transpileDependencies

### JavaScript Configuration (`jsconfig.json`)

- Target: ES5
- Module: ESNext
- Path alias: `@/*` maps to `src/*`
- Includes ESNext, DOM, and script host libraries

### Babel Configuration (`babel.config.js`)

- Uses Vue CLI preset for Babel
- Handles ES6+ transpilation for browser compatibility

### ESLint Configuration (in `package.json`)

- Extends Vue essential rules
- Enables Vue/multi-word-component-names rule

---

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `serve` | `vue-cli-service serve` | Start Vue development server (port 8080) |
| `build` | `vue-cli-service build` | Build for production |
| `lint` | `vue-cli-service lint` | Run ESLint for code quality |
| `api` | `node server.js` | Start Express backend server (port 3000) |

### Usage

```bash
# Development
npm run serve    # Frontend dev server
npm run api      # Backend API server

# Production
npm run build    # Create production build
npm run lint     # Check code quality
```

---

## Design System

### Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#00d084` | Buttons, accents, links |
| Secondary | `#7bdcb5` | Hover states, gradients |
| Dark | `#343a40` | Navbar, text |
| Light | `#f8f9fa` | Backgrounds |

### Typography

- **Font Family**: Poppins (Google Fonts)
- **Headings**: Bold weights
- **Body**: Regular weight

### UI Patterns

- Cards with hover animations (translateY + shadow)
- Toast notifications for user feedback
- Accordion for collapsible content
- Loading spinners on buttons during API calls
- Responsive Bootstrap grid layout

---

## Security Considerations

### Current Implementation

- Password validation (confirm password in signup)
- CORS enabled for controlled cross-origin requests
- Route protection for authenticated pages

### Recommendations for Production

- Implement password hashing (bcrypt)
- Use HTTPS in production
- Add input sanitization
- Implement rate limiting on API endpoints
- Consider using HTTP-only cookies instead of localStorage
- Add CSRF protection
- Implement proper session management on the server

---

## License

This project is proprietary to Accord HRM.

---

## Support

For questions or issues, please use the Contact form in the application or reach out to the development team.
