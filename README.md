## 1. Goal

The primary goal of this application is to provide an **interactive visualization of sorting algorithms**. Sorting is a fundamental topic in computer science, but understanding how elements move during the process can be abstract and difficult through text alone.

This project aims to:

* Help learners **understand sorting algorithms visually**.
* Show how different algorithms behave on the same dataset.
* Allow users to **control speed and size** of the dataset.
* Display **real-time algorithm status, chosen technique, and time/space complexity**.
* Provide **interactive controls** to generate new arrays, reset sorting, and compare techniques.
* Enhance comprehension by maintaining **distinct colors for each bar** throughout sorting.

In short, this app is both an **educational tool** and a **playground for experimentation**.

---

## 2. Approach

The application is structured around three core ideas:

1. **Visualization of Data**:

   * Represent an array of numbers as vertical bars, where each bar’s height corresponds to its value.
   * Each bar is assigned a **unique color** at creation and keeps that color until the sorting finishes, making it easier to track elements.

2. **Interactive User Controls**:

   * **Generate Array**: Create a new random dataset.
   * **Adjust Size**: Slider to increase or decrease the number of bars.
   * **Adjust Speed**: Slider to control animation delay (faster/slower sorting).
   * **Reset Button**: Stop sorting and regenerate a new array.
   * **Algorithm Buttons**: Select which sorting technique to run.

3. **Educational Features**:

   * Display the **current algorithm** being run.
   * Show the **time and space complexity** for each algorithm.
   * Provide a **step-by-step functional display** (status messages explaining comparisons, swaps, pivots, etc.).

---

## 3. Implementation

### 3.1. Core Components

#### HTML (`index.html`)

* Contains the **UI structure**:

  * Controls (buttons, sliders).
  * Status panel (algorithm display, complexity info, functional status).
  * Visualization container (bars).

Example:

```html
<div class="controls">
  <button onclick="generateArray()">Generate New Array</button>
  <button onclick="reset()">Reset</button>
  <button onclick="startSorting('bubbleSort')">Bubble Sort</button>
  <button onclick="startSorting('selectionSort')">Selection Sort</button>
  <button onclick="startSorting('quickSort')">Quick Sort</button>
  <label>Speed: <input id="speed" type="range" min="10" max="200" value="50" onchange="updateSpeed()"></label>
  <label>Size: <input id="size" type="range" min="10" max="100" value="50" onchange="updateArraySize()"></label>
</div>
<div id="algorithm-display"></div>
<div id="complexity-display"></div>
<div id="status-display"></div>
<div id="array-container"></div>
```

---

#### CSS (`styles.css`)

* Handles **bar styling, spacing, colors, and transitions**.
* Bars are styled with flexbox to sit side-by-side.

```css
#array-container {
  display: flex;
  align-items: flex-end;
  height: 400px;
  border: 1px solid #ccc;
}
.array-bar {
  flex: 1;
  margin: 1px;
  transition: height 0.2s ease;
}
```

---

#### JavaScript (`scripts.js`)

The **brain** of the application.

1. **Array Generation**

   ```javascript
   let array = [];
   let colors = [];
   function generateArray() {
       array = [];
       colors = [];
       for (let i = 0; i < arraySize; i++) {
           array.push(Math.floor(Math.random() * 300) + 50);
           colors.push(getRandomColor()); // Assign a unique color
       }
       renderArray();
   }
   ```

   * Generates random numbers.
   * Assigns each a **unique persistent color**.

2. **Rendering Bars**

   ```javascript
   function renderArray() {
       const container = document.getElementById('array-container');
       container.innerHTML = '';
       array.forEach((value, i) => {
           const bar = document.createElement('div');
           bar.style.height = `${value}px`;
           bar.style.backgroundColor = colors[i]; // Keep original color
           bar.classList.add('array-bar');
           container.appendChild(bar);
       });
   }
   ```

3. **Sorting Algorithms**
   Each algorithm is implemented asynchronously using `await` and delays, so the visualization updates step-by-step.

   Example: **Bubble Sort**

   ```javascript
   async function bubbleSort() {
       isSorting = true;
       const bars = document.getElementsByClassName('array-bar');

       for (let i = 0; i < array.length - 1 && !stopSorting; i++) {
           for (let j = 0; j < array.length - i - 1 && !stopSorting; j++) {
               bars[j].style.backgroundColor = 'red';   // Compare
               bars[j+1].style.backgroundColor = 'red';
               await new Promise(res => setTimeout(res, speed));

               if (array[j] > array[j+1]) {
                   await swap(j, j+1);
               }

               bars[j].style.backgroundColor = colors[j];   // Restore color
               bars[j+1].style.backgroundColor = colors[j+1];
           }
       }

       isSorting = false;
       updateStatus("Bubble Sort completed.");
   }
   ```

   Example: **Quick Sort Partition Visualization**

   ```javascript
   async function partition(low, high) {
       const pivot = array[high];
       updateStatus(`Pivot chosen: index ${high}`);
       let i = low - 1;

       for (let j = low; j < high; j++) {
           if (array[j] < pivot) {
               i++;
               await swap(i, j);
           }
           await new Promise(res => setTimeout(res, speed));
       }

       await swap(i + 1, high);
       return i + 1;
   }
   ```

4. **Swap Function (Preserves Colors)**

   ```javascript
   async function swap(i, j) {
       await new Promise(res => setTimeout(res, speed));
       [array[i], array[j]] = [array[j], array[i]];
       [colors[i], colors[j]] = [colors[j], colors[i]]; // Keep colors with elements
       renderArray();
   }
   ```

---

### 3.2. Complexities

We maintain a reference object for each algorithm:

```javascript
const complexities = {
  bubbleSort: { time: "O(n²)", space: "O(1)" },
  selectionSort: { time: "O(n²)", space: "O(1)" },
  quickSort: { time: "O(n log n) avg, O(n²) worst", space: "O(log n)" }
};
```

Displayed dynamically when an algorithm starts.

---

### 3.3. Functional Display

A **status panel** provides step-by-step feedback:

* "Comparing element at index X with pivot."
* "Swapping elements at index i and j."
* "Bubble Sort completed."

---

