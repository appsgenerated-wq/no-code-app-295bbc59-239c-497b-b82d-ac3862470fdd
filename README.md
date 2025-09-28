# FoodieApp - A Manifest-Powered Recipe Application

This is a complete full-stack application for sharing and discovering recipes, built with React and a Manifest backend.

## Features

- **User Authentication**: Secure user sign-up and login.
- **Recipe CRUD**: Create, Read, Update, and Delete recipes.
- **Image Uploads**: Add a photo to each recipe.
- **Secure by Default**: Strong access policies protect user data and actions.
- **Automatic Admin Panel**: A full-featured admin dashboard is available to manage all data.

## Backend (Manifest)

The backend is defined in `manifest.yml` and includes:

- **User Entity**: An `authenticable` entity for managing users.
- **Recipe Entity**: Stores recipe details, including title, description, instructions, photo, and cuisine type. It has a relationship to the `User` entity to track the author.
- **Policies**: 
  - Anyone can view recipes.
  - Only logged-in users can create recipes.
  - Users can only edit or delete their own recipes.

## Frontend (React)

The frontend is a single-page application built with React and Vite, using Tailwind CSS for styling.

- **Manifest SDK**: All communication with the backend is handled exclusively through the `@mnfst/sdk`.
- **No Custom Services**: The app uses the SDK directly, avoiding the need for custom `AuthContext` or API services.
- **Two Main Screens**: A landing page for new users and a dashboard for authenticated users to manage their recipes.
