# Course Management Dashboard (Next.js + Tailwind)

A modern course management dashboard built using **Next.js (App Router)** and **Tailwind CSS** with Dark Mode support.

---

## Features

### Login Page
- Email & password input
- No real authentication (mock flow)
- Redirects to Dashboard

### Dashboard
- Sidebar + Navbar layout
- Dark / Light mode toggle
- List of courses from mock JSON
- Search bar for filtering courses
- Course cards with progress bars

### Course Detail Page
- Dynamic route: `/course/:id`
- Course title display
- Dummy lesson list
- Toggle lesson completion
- Real-time progress bar update

### UI Enhancements
- Dark mode with Tailwind v4 custom variant
- Loading skeletons for Dashboard & Course Detail
- Responsive layout
- Smooth transitions & animations

---

## 🛠 Tech Stack

- **Next.js 14+ (App Router)**
- **React**
- **Tailwind CSS v4**
- TypeScript
- Client & Server Components

---

## Folder Structure
src/
├── app/
│ ├── page.tsx (Login)
│ ├── dashboard/
│ ├── course/[id]/
│
├── components/
│ ├── Navbar.tsx
│ ├── Sidebar.tsx
│ ├── CourseCard.tsx
│ ├── ThemeToggle.tsx
│
├── data/
│ └── courses.ts


---

#  How AI Tools Were Used

AI tools (like ChatGPT) were used for:

- Designing the project structure
- Understanding Next.js App Router concepts
- Implementing dynamic routing
- Creating reusable components
- Debugging Tailwind v4 configuration issues
- Optimizing state logic for progress calculation
- Improving UI/UX structure
- Generating skeleton loading components

AI assistance helped:
- Speed up development
- Resolve configuration issues
- Improve code quality and structure
- Learn best practices in Next.js architecture

All logic was understood and implemented manually, not blindly copied.

---

# ⚠ Challenges Faced

### 1️⃣ Tailwind v4 Configuration
- `tailwind.config.js` was not auto-generated
- `npx tailwindcss init` did not work
- Required understanding of new Tailwind v4 CSS-based configuration

### 2️⃣ Dark Mode Setup
- Needed manual `@custom-variant` configuration
- Ensuring global dark class worked across routes

### 3️⃣ Dynamic Routing
- Handling `useParams()` correctly
- Converting route param to number
- Handling “Course not found” safely

### 4️⃣ Linking Course Cards
- Initially forgot to destructure `id` in props
- Caused undefined routing error

### 5️⃣ Real-Time Progress Calculation
- Needed derived state logic
- Implemented with `useMemo` for optimization

---

# Improvements Possible With More Time

If more time was available, the following improvements would be implemented:

### Real Authentication
- JWT-based login
- Protected routes
- Role-based access

### Persistent State
- Save lesson completion in localStorage or database
- Sync dashboard progress with course detail progress

### Backend Integration
- Replace mock JSON with real API
- Fetch courses dynamically

### Analytics Section
- Course statistics
- Completion graphs

### UI Improvements
- Framer Motion animations
- Glassmorphism theme
- Reusable skeleton components
- Better mobile sidebar

### Global State Management
- Zustand or Redux for auth & progress
- Context-based theme management

### Testing
- Unit testing with Jest
- Integration testing

---

# 🏁 How to Run

```bash
npm install
npm run dev