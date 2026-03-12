<img width="1323" height="634" alt="image" src="https://github.com/user-attachments/assets/c686b32e-17c3-485b-bfac-431299b91d69" />


**Swadlok  — Indian Street Food Safari**

A premium React + Vite project showcasing the state dishes of all 29 States and 9 UTs of India.

**Getting Started**

 Install dependencies
```bash
npm install
```

 Start dev server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

Build for production
```bash
npm run build
```

---

**Project Structure**

```
swadlok/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx               # Root component
│   ├── App.module.css        # App-level styles
│   ├── index.css             # Global styles + animations
│   ├── data.js               # All food data (32 states/UTs)
│   ├── hooks/
│   │   └── useCart.js        # Cart state hook
│   └── components/
│       ├── Navbar.jsx / .module.css
│       ├── Hero.jsx / .module.css
│       ├── FoodCard.jsx / .module.css
│       ├── CartModal.jsx / .module.css
│       ├── Toast.jsx / .module.css
│       └── SectionHeader.jsx / .module.css
```

 **Features**
- React 18 + Vite
- CSS Modules (scoped styles per component)
- Custom `useCart` hook
- Region filter (North / South / East / West / Northeast / Central / UT)
- Smooth scroll navigation
- Cart with add/remove + checkout
- Toast notifications
- Scroll-reactive sticky navbar
- Hover animations on all cards
- Warm saffron + spice color theme
