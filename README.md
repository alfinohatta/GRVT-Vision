# GRVT Vision - Interactive 3D Website

This is a Next.js project for GRVT Vision, an interactive 3D website for the GRVT Hybrid Exchange. The application is designed to be visually engaging, featuring complex and hyper-realistic 3D elements, vibrant aesthetics, and a modern user interface.

## Project Structure

The project follows a standard Next.js App Router structure:

- `src/app/`: Contains the core application logic, routing, and pages.
  - `layout.tsx`: The main layout component for the application.
  - `page.tsx`: The main page component that assembles the different sections of the website.
  - `globals.css`: Global styles and Tailwind CSS configuration.
- `src/components/`: Contains all the React components used in the application.
  - `ui/`: ShadCN UI components.
  - `layout/`: Components for the header and footer.
  - `sections/`: Components for the different content sections of the page (Hero, About, etc.).
  - `interactive-3d.tsx`: The component responsible for rendering the 3D graphics using `three.js`.
- `src/hooks/`: Custom React hooks.
- `src/lib/`: Utility functions.
- `public/`: Static assets (though this project avoids static images).
- `package.json`: Lists project dependencies and scripts.
- `tailwind.config.ts`: Configuration file for Tailwind CSS.
- `next.config.ts`: Configuration file for Next.js.
- `tsconfig.json`: TypeScript configuration.

## Tools and Frameworks

- **Next.js**: The core React framework for server-rendered applications.
- **React**: The JavaScript library for building user interfaces.
- **TypeScript**: For static typing and improved code quality.
- **Tailwind CSS**: A utility-first CSS framework for styling.
- **ShadCN UI**: A collection of reusable UI components built on Tailwind CSS.
- **Three.js**: A 3D graphics library to create and display animated 3D computer graphics in a web browser.
- **Framer Motion**: For animations and transitions.
- **Lucide React**: For icons.

## Getting Started

To get the project up and running on your local machine, follow these steps.

### Prerequisites

You need to have Node.js and npm (or a compatible package manager like yarn or pnpm) installed on your machine.

### Installation

1.  Clone the repository to your local machine.
2.  Navigate to the project directory and install the dependencies:

    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This will start the application in development mode. Open [http://localhost:9002](http://localhost:9002) to view it in your browser. The page will auto-update as you make changes to the code.

### Building for Production

To create a production-ready build of the application, run:

```bash
npm run build
```

This command bundles the application for production. You can then start the production server with:

```bash
npm run start
```
