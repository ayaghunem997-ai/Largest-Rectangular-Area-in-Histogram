# Largest Rectangle in Histogram Visualizer

An elegant, interactive web application that visualizes the classical algorithmic problem: Finding the Largest Rectangular Area in a Histogram. 

Built with TypeScript, HTML5, and CSS3, featuring a modern, royal-themed color palette (Burgundy, Blood Red, and Imperial Gold).

---

##  Features

- Dynamic Visualization: See the exact maximum bounding rectangle highlighted instantly when solved.
- Infinite Generation: Create endless random histogram combinations using a built-in randomized algorithm.
- Clean Architecture: Strict separation between pure mathematical logic and DOM manipulation functions.
- Responsive Layout: Perfectly centered canvas card designed for modern web browsers.

---

##  Tech Stack

- HTML5: Semantic structure and layout.
- CSS3: Custom styles leveraging an elegant Dark/Royal layout with smooth animation transitions.
- TypeScript: Strongly typed algorithmic logic and interactive DOM actions.

---

##  How the Logic Works

The application implements an intuitive Expansion Approach to solve the problem in a readable way:
1. It iterates through each bar in the histogram, treating its height as the maximum potential height of a rectangle.
2. It expands outwards to the left and right, keeping track of continuous bars that are at least as tall as the current bar.
3. It calculates the resulting area: Area = Height * (Right_Index - Left_Index + 1).
4. It dynamically stores and highlights the maximum area found.
