# 🚀 Toaster Generator - Dynamic Notification Popups

A lightweight, customizable toast-notification generator built with **HTML**, **CSS**, and **JavaScript**.
Click on any of the four directional buttons to spawn animated notifications in that corner of the screen.

---

## 📸 Preview

![Project Preview](./preview.png)

---

## 🎥 Demo Video

🎬 **Watch Demo:** [click to watch](https://youtu.be/TR7y7oQuz-s)

---

## 🌐 Live Demo

🔗 **Live Website:** [https://dileep-kumawat.github.io/Toaster-Generator-using-html-css-and-js/](https://dileep-kumawat.github.io/Toaster-Generator-using-html-css-and-js/)

---

## 📁 Project Structure

```
📦 Toaster Generator
├── index.html      # Main structure of the UI
├── style.css       # Styling and animations
└── script.js       # Notification logic and event handlers
```

---

## ✨ Features

✔ Four-direction notification system
✔ Smooth animations and auto-dismiss
✔ Gradient-powered UI elements
✔ Clean and responsive design
✔ Reusable toast generator function
✔ Simple click-to-trigger system

---

## 🛠️ How It Works

Your UI contains four directional "trigger zones" shaped with creative clip-path designs.
Clicking any of them fires a toast generator based on its position.

### 🔧 Toast Generator Logic


* Each click creates a `.noti` element.
* It appends to the correct corner container (`#tr`, `#tl`, `#br`, `#bl`).
* Each toast auto-removes after `duration` seconds.
* Toasts are counted and labeled (`"Xth notification"`).

---

## 🧩 Code Snippets

### *Creating a Toaster Function*

```js
function toasterCreater(criteria) {
    return function (msg) {
        let div = document.createElement("div");
        div.classList.add("noti");
        div.textContent = msg;

        if (criteria.positionY === "top") {
            if (criteria.positionX === "right") {
                document.querySelector("#tr").appendChild(div);
            } else {
                document.querySelector("#tl").appendChild(div);
            }
        } else {
            if (criteria.positionX === "right") {
                document.querySelector("#br").appendChild(div);
            } else {
                document.querySelector("#bl").appendChild(div);
            }
        }

        setTimeout(() => div.remove(), criteria.duration * 1000);
        notifications++;
    }
}
```

---

## 🎨 UI Highlights

* Gradient backgrounds
* Hexagon-like clickable directional shapes
* Hover animations
* Mobile responsiveness (media queries)


---

## 🚀 Getting Started

### **1. Clone the Repository**

```sh
git clone https://github.com/Dileep-kumawat/Toaster-Generator-using-html-css-and-js.git
```

### **2. Open the Project**

Simply open **index.html** in your browser - no build tools required.

---

## 🧠 Future Enhancements

Here are optional upgrades you can add later:

* Custom message input
* Sound notifications
* Customizable durations
* Different themes / color presets
* Queue system for controlled toast stacking

---

## 🧑‍💻 Author

**Dileep**
Made with 💖 & JavaScript.
- 📧 [dileepkumawat525@gmail.com](mailto:dileepkumawat525@gmail.com)
- 🔗 [LinkedIn](https://www.linkedin.com/in/dileep-kumawat/)

---

## 📜 License

This project is licensed under the **MIT License**.