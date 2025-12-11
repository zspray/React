import { useState, useEffect } from "react";
import "./styles.css";

const reactContent = [
  [
    "React is extremely popular",
    "It makes building complex, interactive UIs a breeze",
    "It's powerful & flexible",
    "It has a very active and versatile ecosystem"
  ],
  [
    "Components, JSX & Props",
    "State",
    "Hooks (e.g., useEffect())",
    "Dynamic rendering"
  ],
  [
    "Official web page (react.dev)",
    "Next.js (Fullstack framework)",
    "React Native (build native mobile apps with React)"
  ],
  [
    "Vanilla JavaScript requires imperative programming",
    "Imperative Programming: You define all the steps needed to achieve a result",
    "React on the other hand embraces declarative programming",
    "With React, you define the goal and React figures out how to get there"
  ]
];

const javascriptContent = [
  [
    "JavaScript is the most popular programming language",
    "It runs in browsers and on servers (Node.js)",
    "It's versatile and powerful",
    "It has a massive ecosystem and community"
  ],
  [
    "Variables & Data Types",
    "Functions & Scope",
    "DOM Manipulation",
    "Async/Await & Promises"
  ],
  [
    "MDN Web Docs (developer.mozilla.org)",
    "Node.js (Server-side JavaScript)",
    "Express.js (Web framework for Node.js)"
  ],
  [
    "JavaScript is a multi-paradigm language",
    "Supports imperative, declarative, and functional programming",
    "You have full control over how you write your code",
    "JavaScript is the foundation of modern web development"
  ]
];

export default function App() {
  const [activeContentIndex, setActiveContentIndex] = useState(0);
  const [isJavaScriptTheme, setIsJavaScriptTheme] = useState(false);

  const content = isJavaScriptTheme ? javascriptContent : reactContent;
  const themeClass = isJavaScriptTheme ? "javascript-theme" : "react-theme";
  const logo = isJavaScriptTheme ? "javascript-logo.svg" : "react-logo-xs.png";
  const title = isJavaScriptTheme ? "JavaScript" : "React.js";
  const subtitle = isJavaScriptTheme 
    ? "i.e., using JavaScript for web development" 
    : "i.e., using the React library for rendering the UI";

  useEffect(() => {
    document.body.className = themeClass;
    return () => {
      document.body.className = "";
    };
  }, [themeClass]);

  return (
    <div className={themeClass}>
      <header>
        <img src={logo} alt={`${title} logo`} />
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <button 
          className="theme-toggle"
          onClick={() => setIsJavaScriptTheme(!isJavaScriptTheme)}
        >
          {isJavaScriptTheme ? "Switch to React" : "Switch to JavaScript"}
        </button>
      </header>

      <div id="tabs">
        <menu>
          <button
            className={activeContentIndex === 0 ? "active" : ""}
            onClick={() => setActiveContentIndex(0)}
          >
            {isJavaScriptTheme ? "Why JavaScript?" : "Why React?"}
          </button>
          <button
            className={activeContentIndex === 1 ? "active" : ""}
            onClick={() => setActiveContentIndex(1)}
          >
            Core Features
          </button>
          <button
            className={activeContentIndex === 2 ? "active" : ""}
            onClick={() => setActiveContentIndex(2)}
          >
            Related Resources
          </button>
          <button
            className={activeContentIndex === 3 ? "active" : ""}
            onClick={() => setActiveContentIndex(3)}
          >
            {isJavaScriptTheme ? "JavaScript Overview" : "React Vs JavaScript"}
          </button>
        </menu>
        <div id="tab-content">
          <ul>
            {content[activeContentIndex].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
