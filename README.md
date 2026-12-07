# 🌿 FloraDesk - Nursery Inventory & Weather Management System

## 📖 Project Overview
**FloraDesk** is a comprehensive web application designed to digitize the daily inventory management of a specialized nursery cultivating ornamental, aromatic, and fruit plants. 

Built entirely with **100% Vanilla JavaScript** (no frameworks), this application replaces error-prone paper tracking with a dynamic, responsive, and intuitive digital dashboard. It enables the team to manage plant stock, monitor critical inventory levels, calculate financial KPIs, and check real-time weather conditions to optimize plant care and watering schedules.

---

## ✨ Key Features

### 📊 Dashboard & Dynamic KPIs
Real-time display of key business indicators calculated dynamically using `reduce` and `filter`:
- Total number of plant references (species in stock).
- Total quantity of units in stock.
- Total financial value of the inventory (in DH).

### 🌦️ Weather Widget (Open-Meteo API)
- Search or select a city (e.g., Rabat, Casablanca, Marrakech, Agadir, Safi, etc.) to fetch real-time weather.
- Displays current temperature, wind speed, and precipitation.
- Provides automated maintenance advice (e.g., *"Risk of rain: reduce outdoor watering"* or *"High heat: monitor hydration"*).
- Robust state management with loading indicators (loader) and clear error messages for network failures.

### 📦 Inventory Management (Full CRUD)
- **Data Source:** Initial load from a local `plants.json` file, followed by in-memory manipulation.
- **Visual Grid:** Responsive card layout displaying plants without page reloads.
- **Critical Stock Alert:** Automatic visual "Critical Stock" badge for plants with `quantity <= 5`.
- **Add/Edit/Delete:** Fully accessible forms with strict Regex validation (Name, Category, Exhibition, Quantity, Unit Price, Image URL).
- **Confirmation:** Prompts user confirmation before deleting a plant.

### 🔍 Search, Filtering & Sorting
- **Dynamic Search:** Text search by common or scientific name.
- **Category Filter:** Filter by Houseplant, Aromatic, Fruit tree, Succulent, etc.
- **Multi-criteria Sorting:** Sort by name (A-Z / Z-A), price (ascending/descending), or quantity in stock.
- **Empty States:** Clean UI feedback when the inventory is empty or no results match the criteria.

### 💾 Bonus Features
- **Local Storage Persistence:** Automatically saves inventory changes and the last selected weather city across page reloads.
- **Fully Responsive:** Optimized for Mobile, Tablet, and Desktop devices with a focus on accessibility.

---

## 🛠️ Technologies Used

- **Frontend:** HTML5, CSS3 (Tailwind CSS)
- **Logic:** 100% Vanilla JavaScript (ES6+), DOM Manipulation, Async/Await
- **APIs:** Open-Meteo API (Weather data, no API key required)
- **Data:** Local JSON (`plants.json`), LocalStorage
- **Tools:** Git, GitHub, GitHub Projects (Agile workflow)

---

## 🚀 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/floradesk.git
   cd floradesk
