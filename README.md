# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

 User Management Dashboard

A simple and powerful User Management Dashboard built with React + TypeScript, Formik, Yup, and JSON Server.  
This app allows you to add, edit, delete, sort, and search users** with full form validation and pagination support.

---

Features

 Add new users with complete details  
 Edit existing users with prefilled data  
 Delete users  
 Search users by name or email  
 Sort users (by Name or Email)  
 Pagination with `json-server`  
 Form validation using Formik + Yup 
 Dynamic fields (Skills, Available Slots)  
 Responsive and user-friendly UI built with Tailwind CSS
 Global State Management using Redux Toolkit

Setup instructions (including how to start json-server ):

clone the project from github using this github link 
https://github.com/suryakiran27/lifemine-users-task

to start react app go to the lifemine-users-task directory and start the server
using npm run dev command.

to start json-server got to the mock-server directory and start the server 
using nom run mock-server.

now client and json server both starts run.


API info

to get all users - http://localhost:4000/users , GET - passing query params for filtering & sorting 
to get  user by userId - http://localhost:4000/users/${id}, GET
to add the user into db.json - http://localhost:4000/users , POST
to update the specific user based on the userId - http://localhost:4000/users/${id}, PATCH
to delete the specific user using userId - http://localhost:4000/users/{id}. delete

Screenshots (optional)

Notes about your implementation (e.g., decisions, trade-offs)
Formik + Yup for Validation
 I chose Formik and Yup because they provide clean form handling with schema-based validation, making the form logic simple and reusable.

Axios for API Calls
 Axios provides better error handling and request/response interceptors compared to fetch.

JSON Server as Mock API
 Used json-server to simulate backend CRUD operations quickly without needing an actual database.

PATCH vs PUT for Updates
I used PATCH for updating users so that partial updates are possible. This avoids overwriting fields when only one field is changed.

Pagination, Sorting & Filtering
 Implemented client-side controls that pass query params like _page, _limit, _sort, _order, and name_like to JSON Server for server-side processing.

Dynamic Fields (Skills & Available Slots)
 Used FieldArray in Formik to manage arrays of input fields dynamically, allowing users to add or remove items easily.

Date Handling
 Converted stored ISO date strings (e.g., "2025-12-10T09:00:00Z") into datetime-local format for proper form prefilling and display.

UI Styling with Tailwind CSS
 Used Tailwind for quick, consistent, and responsive UI design.
 Added padding, shadows, and rounded corners for better aesthetics.

Error Handling & Notifications
 Used react-toastify to display success/error messages consistently throughout the app.

Code Reusability & Scalability
 Component structure and separation of validation logic (validateSchema.ts) make the code easy to maintain and extend.

db.json file with initial sample users
check on the mock-server - db.json 


