# Trello Clone (React)

A simple Trello-like board application built with **React**, **Vite**, **Material UI**, and the **Trello REST API**.

---

## Features

- View all boards
- View board details with lists and cards
- Create boards, lists, and cards
- Manage checklists inside cards
- Mark checklist items as complete/incomplete

---

## Tech Stack

- React
- Vite
- React Router
- Axios
- Material UI (MUI)
- Trello REST API

---

## Project Structure

```text
src/
├── api/            # Trello API layer
├── components/     # Reusable UI components (boards, cards, lists, etc.)
├── layouts/        # Layout components (MainLayout)
├── pages/          # Route-level pages
├── App.jsx
└── main.jsx
```



## Env File

VITE_TRELLO_KEY=your_trello_key
VITE_TRELLO_TOKEN=your_trello_token
VITE_BASE_URL=your_base_url

## How to run

install all the dependencies using `npm install` 
and start the dev server using `npm run dev`




