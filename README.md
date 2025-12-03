# Rick & Morty Explorer

A React + TypeScript application that allows users to explore characters from the **Rick and Morty API**.  
The project demonstrates API integration, state management using **Zustand**, server-state handling with **TanStack React Query**, and dynamic routing.

---

## 🚀 Features

- Browse all Rick & Morty characters with pagination
- Search characters by name
- View detailed character information
- Display all episodes for each character
- Client-side routing using React Router
- Global search state powered by Zustand
- Data caching & automatic refetching using TanStack Query

---

## 🧰 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React.js** | UI framework |
| **TypeScript** | Type safety |
| **TanStack React Query** | Server-state caching & data fetching |
| **Zustand** | Global state management |
| **Axios / fetch** | API requests |
| **Rick & Morty API** | Public API for characters & episodes |

---

## 📁 Project Structure

src/
├── api/
│ └── rmApi.ts # API functions for characters & episodes
├── components/
│ └── ... # UI components
├── hooks/
│ ├── useCharacters.ts # Fetch characters list
│ └── useCharacter.ts # Fetch single character + episodes
├── pages/
│ ├── CharactersPage.tsx
│ └── CharacterPage.tsx
├── store/
│ └── useSearchStore.ts # Zustand store for search input
├── types/
│ └── index.ts # TypeScript interfaces
└── App.tsx


---

## 🔧 Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Rawand-abu-shammala/GSG_Task.git
cd my-react-app

2️⃣ Install dependencies
npm install


or

yarn

▶️ Running the project
npm run dev


App will be available at:

http://localhost:5173/

🌐 API Reference

This project uses the official Rick and Morty API:

📌 https://rickandmortyapi.com/documentation/

🧪 Development Notes

React Query handles all data fetching and caching.

Character episodes are fetched after loading the character.

Zustand is only used for global search state (q).

TypeScript interfaces ensure strong typing throughout the project.

📤 Deployment (GitHub Pages)

Install gh-pages:

npm install gh-pages --save-dev

🤝 Contributing

Pull requests are welcome!
For major changes, please open an issue first.

