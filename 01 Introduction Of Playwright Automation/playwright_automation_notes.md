# Playwright Automation: Basics & Features

## ✅ What is Playwright?
Playwright is an **open-source automation framework** developed by Microsoft for **end-to-end testing** of web applications. It supports **multiple browsers** and **cross-platform testing**.

---

## ✅ Key Features
- **Cross-Browser Support**  
  Works with Chromium, Firefox, and WebKit.

- **Multi-Language Support**  
  Supports **JavaScript**, **TypeScript**, **Python**, **Java**, and **.NET**.

- **Auto-Wait Mechanism**  
  Automatically waits for elements to be ready before performing actions.

- **Headless & Headed Modes**  
  Run tests in **headless** (no UI) or **headed** (with UI) mode.

- **Parallel Execution**  
  Run tests concurrently for faster execution.

- **Network Interception**  
  Mock or modify network requests and responses.

- **Cross-Platform**  
  Works on **Windows**, **Linux**, and **macOS**.

- **Mobile Emulation**  
  Simulate mobile devices and screen sizes.

- **Built-in Test Runner**  
  Playwright Test provides advanced features like **fixtures**, **parallelism**, and **reporting**.

---

## ✅ Installation
```bash
# For Node.js
npm init playwright@latest
```

---

## ✅ Basic Script Example
```javascript
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://example.com');
  await page.screenshot({ path: 'example.png' });
  await browser.close();
})();
```

---

## ✅ Advantages
- Faster and more reliable than Selenium.
- Handles modern web apps with dynamic content.
- Built-in support for **tracing**, **video recording**, and **screenshots**.
