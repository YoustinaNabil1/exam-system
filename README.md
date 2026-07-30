# 📝 Exam Application

A modern, interactive web-based exam app built with React, TypeScript, and Tailwind CSS. The application allows students to take exams with real-time timers, automatic background saving, graded results, and question review capabilities.

---

## 🚀 How to Run the Project

Follow these simple steps to run the project locally on your machine:

### Prerequisites
- Make sure you have **Node.js** (v18 or higher) installed.

### Installation & Setup

1. **Clone the repository**:
   
   git clone [https://github.com/YoustinaNabil1/exam-system.git]
   cd exam-system

   1- Install dependencies:

      npm install

   2- set Environment Variables:

     Create a .env file in the root folder and add your API URL

   3- Start the app:

     npm run dev



## 🛠️ Tech Stack & Architectural Choices (What & Why)

- React + TypeScript: Type safety for API data models and scalable component state.

- Tailwind CSS: Rapid styling for dark mode, custom glows, and clean UI components.

- React Context API (ExamContext): Global state management for screens, timer, and optimistic autosave.

- Mobile-First App Shell (Container Design): Container layout providing a consistent mobile-app experience across all screens.


## 🔮 What I'd Do Next (With More Time)
If given more time to extend this project, I would implement:

- PDF Report Export & Social Share:

Allow students to download a detailed summary of their performance as a PDF report or share their score card.


- Offline Mode (PWA & LocalStorage Caching):

Cache exam data locally so students can continue answering questions even if they briefly lose their internet connection.

- Enhanced Analytics & Charts:

Integrate visual statistics (e.g., performance per topic or time spent per question) on the Result Screen using Chart.js or Recharts.

- Comprehensive Testing:

Add unit tests with Vitest / React Testing Library for the ExamContext logic.