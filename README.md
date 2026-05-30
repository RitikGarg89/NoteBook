# 📓 NotesBook — Glassmorphic Personal Notebook

NotesBook is a sleek, modern, and high-performance digital scratchpad and notebook application. Designed with modern web aesthetics in mind, it features a fully glassmorphic translucent dark interface, interactive ambient lighting, responsive grid card layouts, and premium user experience patterns.

Built using the **MERN Stack** (MongoDB, Express, React 19, Node.js) with **Vite** as the frontend compiler, it provides lightning-fast performance, zero-refresh reactive state updates, and an elegant borderless editor for capturing your thoughts, task lists, meeting minutes, and daily plans.

---

## ✨ Features

*   **Premium Glassmorphic Design**: Curated HSL dark palette with dynamic translucent cards using CSS `backdrop-filter` and neon border highlights.
*   **Ambient Neon Backlight**: Sleek indigo and pink background glows that anchor the dashboard structure.
*   **Adaptive Grid Layout**: Responsive CSS Grid dashboard that automatically formats notes across mobile, tablet, and high-resolution desktop screens.
*   **Interactive Apple/Keep-Style Editor**: A borderless note-taking card with dynamic horizontal divider glows that ignite when focusing on input fields.
*   **Instant CRUD Operations**: Zero-refresh adding and deleting of notes using optimized state propagation.
*   **Production Built**: Compiled with Vite 8 and React 19, delivering exceptional load times and minimal bundle sizes.

---

## 🛠️ Tech Stack

*   **Frontend**: React 19, Vite 8, Vanilla CSS3 (Custom Design System)
*   **Backend** *(MERN ready)*: Node.js, Express, MongoDB
*   **Typography**: Google Fonts (Outfit)

---

## 🚀 Getting Started

### Prerequisites

*   [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
*   `npm` or `yarn`

### Installation & Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/NotesBook.git
   cd NotesBook
   ```

2. **Navigate to the frontend directory**
   ```bash
   cd frontend
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Launch the local development server**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173` to explore your elegant NotesBook!

---

## 🎨 Theme & Design Guidelines

This project utilizes a customized **Neon Dark Theme** designed to offer a premium, unified feel:
*   **App Card backing**: `rgba(255, 255, 255, 0.03)` with `backdrop-filter: blur(16px)`
*   **Gradients**: Light-metallic-white (`#ffffff`) to soft-indigo (`#c7d2fe`) for text headers, and vibrant indigo (`#6366f1` to `#4f46e5`) for active interactive states.
*   **Shadows**: Deep overlays (`box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3)`) to maintain depth in layered components.

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.
