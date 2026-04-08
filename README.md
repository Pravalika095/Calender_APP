# 📅 My Calendar App

An interactive and visually rich wall calendar web application built using modern frontend technologies. This project replicates a real-world physical calendar experience while integrating powerful digital features like reminders, analytics, and dynamic navigation.

---

## 🚀 Overview

The Calendar App is a responsive and animated web application that allows users to view, manage, and interact with dates in an intuitive way. It combines aesthetic UI design with functional components such as reminders, mini calendars, analytics, and smooth transitions.

The application is designed to feel like a **real wall calendar**, enhanced with digital capabilities.

---

## ✨ Key Features

- 📆 **Dynamic Calendar Grid**
  - Displays month-wise dates with proper alignment
  - Highlights current day and selected dates

- 🔔 **Reminder System**
  - Add and manage reminders for specific dates
  - Popup interface for quick interaction

- 📊 **Analytics Widget**
  - Tracks number of notes/reminders
  - Shows monthly statistics like active days and usage

- 📅 **Mini Calendar Navigation**
  - Quick navigation between months and dates

- 🎨 **Beautiful UI & Animations**
  - Smooth animations using Framer Motion
  - Realistic binding rings and wall calendar design

- 🧭 **Navbar Integration**
  - Easy navigation and structured layout

- 🏖️ **Holiday Legend**
  - Visual indicators for holidays and special days

- 📝 **Notes System**
  - Add notes associated with dates

- ⚡ **Real-time State Management**
  - Managed using custom React context (`CalendarProvider`)

---

## 🛠️ Tech Stack

**Frontend:**
- Next.js (React Framework)
- TypeScript
- Tailwind CSS

**Libraries & Tools:**
- Framer Motion (animations)
- date-fns (date handling)
- Lucide React (icons)
- Radix UI (UI components)

---

## 🧩 Architecture

- `CalendarProvider` → Global state management for calendar data  
- `WallCalendar` → Main calendar UI  
- `DayCell` → Individual date component  
- `MiniCalendar` → Compact navigation calendar  
- `ReminderPopup` → Handles reminders UI  
- `AnalyticsWidget` → Displays usage insights  
- `Navbar` → Top navigation  

---

## 📂 Project Structure
