# Rick & Morty Character Explorer

A Next.js application that allows users to seamlessly explore, search, and view detailed profiles of characters from the popular animated series *Rick and Morty*. Built using the official [Rick and Morty API](https://rickandmortyapi.com/).

## Requirements

Before you begin, ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (Version 18.x or above recommended)
* npm (comes with Node.js)

## Getting Started

Follow these steps to get the project running locally:

### 1. Clone the repository
Extract or clone the project source files into your chosen local directory.

### 2. Install dependencies
Navigate to the root directory of the application via your terminal and run the standard installation command:

```bash
npm install
```

### 3. Run the development server
Once the dependencies have finished installing, start the local development server:

```bash
npm run dev
```

### 4. View the App
Open [http://localhost:3000](http://localhost:3000) in your web browser to interact with the application.

## Features

* **Server-Side API Integration**: Connects to the Rick and Morty REST API endpoints seamlessly.
* **Pagination**: Easily click forward and backward through thousands of characters without loading the entire set at once.
* **Dynamic Search with Debounce**: Start typing a character's name to see instant results. A 500ms debounce ensures that the application doesn't overload the network with unnecessary search requests while you are typing.
* **Dynamic Profile Views**: Click on any character's name in the table to navigate to `/profile/[id]` and view extended details (such as current location, origin, episodes count, gender, etc).
* **Responsive Design**: Styled rapidly and cleanly with Tailwind CSS. Included support for dark mode.

## Technical Stack

* **Framework**: [Next.js](https://nextjs.org/) (using the App Router)
* **Library**: [React](https://react.dev/)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **Styling**: [Tailwind CSS](https://tailwindcss.com/)

## Project Structure Overview

* `app/page.tsx`: The main landing page. Contains the paginated character grid and search functionality logic.
* `app/profile/[id]/page.tsx`: A dynamic server route that uses an ID parameter to fetch detailed stats for a single character.
* `app/layout.tsx`: Contains the global HTML wrapper and foundational configuration for fonts and titles.
* `HOW_IT_WORKS.md`: Read this document to learn more about the specific decisions and logic used within the codebase.