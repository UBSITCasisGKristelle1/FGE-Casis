# FGE - Frontend Global Experience Application

## Project Description

FGE (Frontend Global Experience) is a modern, responsive Angular application designed to provide users with a comprehensive platform for registration, profile management, and seamless navigation. The application demonstrates best practices in Angular development, including standalone components, reactive forms, routing, and type-safe TypeScript implementations.

### Key Features

- **Home Page**: Landing page with application title, description, and key information displayed using text interpolation
- **User Profile**: Display detailed user information using custom TypeScript interfaces and object properties
- **User Registration**: Comprehensive registration form with reactive forms, validation, and error handling
- **Navigation Bar**: Sticky, responsive navigation with active route highlighting and mobile hamburger menu
- **Responsive Design**: Fully responsive layout that works seamlessly across desktop, tablet, and mobile devices

---

## Technologies Used

### Frontend Framework & Libraries
- **Angular 18+** - Modern framework for building dynamic web applications
- **TypeScript** - Type-safe programming language for robust code
- **RxJS** - Reactive programming library for handling asynchronous operations

### Angular Features
- **Standalone Components** - Simplified component architecture without NgModules
- **Reactive Forms** - Form handling with FormBuilder and validation
- **Angular Router** - Client-side routing and navigation
- **FormsModule & ReactiveFormsModule** - Form handling and data binding

### Styling & Layout
- **CSS 3** - Custom responsive styling with media queries
- **Bootstrap 5** - Grid system and utility classes (optional)
- **Flexbox & CSS Grid** - Modern layout techniques

### Build Tools
- **Angular CLI** - Command-line tool for Angular development
- **Node.js & npm** - Package management and runtime

### Development Tools
- **Visual Studio Code** - Code editor
- **TypeScript Compiler** - Static type checking

---

## Project Structure

```
FGE/
├── src/
│   ├── app/
│   │   ├── component/
│   │   │   ├── home/
│   │   │   │   ├── home.component.ts
│   │   │   │   ├── home.component.html
│   │   │   │   └── home.component.css
│   │   │   ├── profile/
│   │   │   │   ├── profile.component.ts
│   │   │   │   ├── profile.component.html
│   │   │   │   └── profile.component.css
│   │   │   ├── registration/
│   │   │   │   ├── registration.component.ts
│   │   │   │   ├── registration.component.html
│   │   │   │   └── registration.component.css
│   │   │   └── navi/
│   │   │       ├── navi.component.ts
│   │   │       ├── navi.component.html
│   │   │       └── navi.component.css
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.routes.ts
│   │   └── app.config.ts
│   ├── main.ts
│   ├── index.html
│   └── styles.css
├── package.json
├── angular.json
└── README.md
```

---

## Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher) - [Download Node.js](https://nodejs.org/)
- **npm** (v9 or higher) - Comes with Node.js
- **Angular CLI** - Install globally with `npm install -g @angular/cli`

### Step-by-Step Instructions

#### 1. Clone or Extract the Project
```bash
cd FGE
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Start the Development Server
```bash
npm start
```

The application will automatically open in your default browser at `http://localhost:4200`

#### 4. Navigate Through the Application

- **Home Page**: `http://localhost:4200/` or `http://localhost:4200/home`
- **User Profile**: `http://localhost:4200/profile`
- **Registration Form**: `http://localhost:4200/registration`

### Build for Production

To create an optimized production build:

```bash
npm run build
```

The compiled files will be in the `dist/` directory.

### Run Unit Tests

```bash
npm test
```

---

## Available Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | HomeComponent | Landing page with application overview |
| `/home` | HomeComponent | Alternative home route |
| `/profile` | ProfileComponent | User profile display with object properties |
| `/registration` | RegistrationComponent | User registration form with validation |

---

## Component Features

### Home Component
- Displays application title and description
- Shows TypeScript primitive variables (string, number, boolean)
- Uses text interpolation for data binding
- Responsive card-based layout

### Profile Component
- Custom TypeScript interface for user data
- Displays 8+ user attributes with proper formatting
- Avatar with user initials
- Organized information sections
- Professional styling with gradients

### Registration Component
- Reactive form with FormBuilder
- 11 form fields with comprehensive validation
- Real-time error message display
- Form submission handling
- Disabled submit button until form is valid
- Mobile-responsive design

### Navigation Component
- Sticky navbar with gradient background
- Active route highlighting
- Mobile hamburger menu with animations
- Smooth transitions and hover effects
- Responsive design for all screen sizes

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Development Tips

1. **Hot Reload**: The development server automatically reloads when you save files
2. **Type Safety**: Leverage TypeScript for catching errors during development
3. **Responsive Testing**: Use browser DevTools to test different screen sizes
4. **Angular DevTools**: Install Angular DevTools browser extension for debugging

---

## Troubleshooting

### Port Already in Use
If port 4200 is already in use:
```bash
ng serve --port 4300
```

### Dependencies Installation Issues
Clear npm cache and reinstall:
```bash
npm cache clean --force
npm install
```

### Node Modules Issues
Delete node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## Author & License

**Project**: FGE (Frontend Global Experience)  
**Created**: 2026  
**License**: MIT


