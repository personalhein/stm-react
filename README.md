# 📝 Smart Task Manager (React)

Smart Task Manager ဟာ **React** ကိုအသုံးပြုပြီး တည်ဆောက်ထားတဲ့  
**lightweight task management application** တစ်ခုဖြစ်ပါတယ်။  

---

## 🎯 Project ရဲ့ ရည်ရွယ်ချက်

- Core JavaScript concepts
- React ရဲ့ component-based architecture
- State management, async operations, performance optimization

---

## ✨ Features

- ✅ Task အသစ်ထည့်နိုင်ခြင်း (Add)
- 🔄 Task ပြီး/မပြီး toggle လုပ်နိုင်ခြင်း
- ❌ Task ဖျက်နိုင်ခြင်း
- 🔍 Search (debounce ပါ)
- 🎯 Filter (All / Active / Completed)
- 💾 LocalStorage နဲ့ data သိမ်းထားနိုင်ခြင်း
- ⏳ Async API ကို simulation လုပ်ထားခြင်း

---

## 🧰 Tech Stack

- **React 19**
- **Vite**
- **JavaScript (ES6+)**
- **LocalStorage**

---

## 📁 Project Structure

```

src/
├── components/        # UI components
│    ├── TaskForm.jsx
│    ├── TaskList.jsx
│    └── TaskItem.jsx
├── hooks/             # Custom hooks
│    └── useLocalStorage.js
├── utils/             # Utility functions
│    ├── fakeApi.js
│    └── debounce.js
├── App.jsx            # Root component (state owner)
└── main.jsx           # Entry point

````

---

## 🛠️ နည်းပညာပိုင်းဆိုင်ရာ ရှင်းလင်းချက် (Technical Overview) 

### 🔹 Single Source of Truth
- Task data အားလုံးကို `App.jsx` မှာပဲ ထိန်းချုပ်ထားပါတယ်
- Child components တွေကို `props` နဲ့ပဲ data ပို့ပါတယ်

### 🔹 One-way Data Flow
- Parent → Child
- Child → Parent (callback functions)

### 🔹 Immutability
- State update လုပ်တဲ့အခါ object / array အသစ် return လုပ်ပါတယ်

---

## 🔧 Main Concepts အသုံးပြုထားတာများ

- `useState` – State management
- `useEffect` – Side effects (LocalStorage sync)
- Custom Hook (`useLocalStorage`)
- Async / Await + Promise
- Debounce + Closure
- Array methods (`map`, `filter`)
- React `key` prop (performance)

---

## 🔌 useLocalStorage Hook

LocalStorage ကို တိုက်ရိုက် component ထဲမရေးဘဲ  
**custom hook အနေနဲ့ ခွဲရေးထားပါတယ်**။

---

## ⏳ Async API Simulation

```js
await fakeApi(task);
````

* Backend API မရှိသေးတဲ့အချိန်
* `Promise + setTimeout` နဲ့ simulate လုပ်ထားပါတယ်

---

## 🚀 Run Instructions

```bash
npm install
npm run dev
```

Browser မှာ ကြည့်ရှုရန်
👉 `http://localhost:5173` (default)

---

## 📈 Future Improvements

* Real backend API ချိတ်ခြင်း
* Context API / Redux Toolkit
* Unit tests (Jest / Testing Library)
* Accessibility (a11y)
* UI design တိုးတက်စေခြင်း

---
*Created for educational purposes.*