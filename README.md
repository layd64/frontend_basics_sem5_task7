# Frontend Basics - Lab 7
# Burakov Stanislav IP-34

A React application showcasing personal information and interactive features, built as part of Frontend Basics coursework.

## Project Description

This is a multi-page React application that demonstrates various frontend development concepts including:

- **Personal Portfolio Page**: Displays personal information including name, birth date, education, hobbies, and favorite movies
- **Interactive Elements**: Clickable elements that change appearance when clicked
- **Product Catalog**: A second page featuring a grid of product cards with fruit images and prices
- **Routing**: Navigation between different pages using React Router

## Features

### Main Page (`/`)
- Personal information display
- Interactive "Favorite City" section with click effects
- Prague description with click interactions
- Image component with:
  - Size adjustment controls (increase/decrease)
  - Add/remove image copies
  - Dynamic image sizing

### Task 2 Page (`/task2`)
- Product gallery showcasing 8 different fruits
- Product cards with images, names, and prices in Ukrainian Hryvnia (UAH)

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Personal information component
│   ├── Content.js         # Main page content with interactive elements
│   ├── Task2.js          # Product gallery page
│   ├── GoodsCard.js      # Individual product card component
│   ├── Image.js          # Interactive image component
│   ├── Header.js         # Navigation and personal info
│   └── *.css             # Component-specific styles
├── App.js                # Main application component with routing
├── App.css              # Global application styles
└── index.js             # Application entry point
```

## How to Run Locally

### Prerequisites

Make sure you have the following installed on your system:
- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

### Installation Steps

1. **Clone or download the project**
   ```bash
   # If using git
   git clone <repository-url>
   cd Task7/my-app
   
   # Or navigate to the project directory
   cd D:\VyzProjects\FrontEndBasics\Task7\my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   This will install all required packages listed in `package.json`.

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - The application will automatically open in your default browser
   - If it doesn't open automatically, navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Usage

1. **Main Page**: View personal information and interact with clickable elements
2. **Navigation**: Use the "Завдання 2" button to navigate to the product gallery
3. **Image Controls**: 
   - Use "+" and "-" buttons to adjust image size
   - Click "Add Image" to create copies
   - Click "Remove Image" to remove the last copy
4. **Product Gallery**: Browse through the fruit product cards

## Development Notes

- The application uses class components for state management in the Content component
- Images are stored in the `public/GoodsCardIMG/` directory
- The application is fully responsive and works on different screen sizes

## Browser Support

This application works in all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

If you encounter any issues:

1. **Port already in use**: If port 3000 is busy, the app will ask to use a different port
2. **Dependencies issues**: Try deleting `node_modules` and `package-lock.json`, then run `npm install` again
3. **Build issues**: Make sure you're using Node.js version 14 or higher