# 🧪 Science Diagram Explainer (Full-Stack AI)

An intelligent, full-stack educational tool designed to help students decode complex science diagrams. Using **Google Gemini 2.0 Flash**, the app analyzes uploaded images (biology, chemistry, physics) and provides structured, easy-to-understand explanations.

## 🚀 Live Features
- **AI-Powered Analysis:** Identifies anatomical parts, chemical structures, and physical laws within images.
- **Modern UI/UX:** A sleek **Glassmorphism** interface built with React and Tailwind CSS.
- **Study Vault (History):** A permanent history of analyzed diagrams, powered by a **MySQL** database.
- **Cloud-Powered Imaging:** Secure image hosting and management via **Cloudinary**.
- **Real-time Feedback:** Integrated "Toast" notifications for a smooth user experience.

## 🛠️ Tech Stack

### Frontend
- **React.js**: Functional components and Hooks (useState, useEffect).
- **Tailwind CSS**: Modern utility-first styling for a professional "Glass" look.
- **Lucide-React**: For clean, professional iconography.
- **React-Hot-Toast**: For real-time status notifications.

### Backend & Database
- **Node.js & Express**: Handling the "Bank Teller" logic and API routing.
- **MySQL (XAMPP)**: Relational database for storing user analysis history.
- **Google Generative AI SDK**: Direct integration with the Gemini 2.0 model.
- **Cloudinary SDK**: Managing image uploads and generating secure URLs.

## ⚙️ How to Run Locally

### 1. Database Setup
- Start **Apache** and **MySQL** in XAMPP.
- Create a database named `science_explainer`.
- Create a table named `history` with columns: `id`, `image_url`, `explanation`, and `created_at`.

### 2. Backend Setup
```bash
cd science-backend
npm install
node server.js